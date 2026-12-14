alter table private.womate_asia_staff_offers add column if not exists declined_at timestamptz;
CREATE OR REPLACE FUNCTION public.canopy_send_collaboration_request(p_recipient uuid, p_message text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare rid uuid; clean text:=trim(coalesce(p_message,''));
begin
 if auth.uid() is null then raise exception 'Not signed in.'; end if;
 if not coalesce(public.canopy_talent_is_visible(auth.uid()),false) then raise exception 'A live Talent Discovery profile is required'; end if;
 if p_recipient=auth.uid() then raise exception 'You cannot request collaboration with yourself.'; end if;
 if length(clean)<5 then raise exception 'Add a short collaboration note.'; end if;
 if not public.canopy_talent_is_visible(p_recipient) or not exists(select 1 from public.canopy_talent_settings where user_id=p_recipient and collaboration_open=true) then raise exception 'This participant is not available for Talent Discovery collaboration.'; end if;
 if exists(select 1 from public.canopy_collaboration_requests where requester_id=auth.uid() and recipient_id=p_recipient and status='pending') then raise exception 'You already have a pending request with this participant.'; end if;
 insert into public.canopy_collaboration_requests(requester_id,recipient_id,message) values(auth.uid(),p_recipient,left(clean,600)) returning id into rid;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint)
 select p_recipient,'collaboration_request','New Canopy collaboration request',coalesce(p.full_name,'A Canopy participant')||' would like to collaborate with you.','/canopy/talent','talent-collab:'||rid::text from public.canopy_profiles p where p.user_id=auth.uid()
 on conflict(fingerprint) do nothing;
 return rid;
end;$function$;
CREATE OR REPLACE FUNCTION public.womate_asia_team_accept_offer(p_token text, p_agree boolean)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare aid uuid;
begin
 if p_agree is distinct from true or p_token is null or p_token !~ '^[0-9a-f]{64}$' then return false; end if;
 select a.id into aid from private.womate_asia_team_applications a join private.womate_asia_staff_offers o on o.application_id=a.id
 where o.token_hash=encode(sha256(convert_to(p_token,'UTF8')),'hex') and o.accepted_at is null and o.declined_at is null and o.expires_at>now()
 and a.cohort_key='she-leads-asia-c1-2027' and a.status='selected' and a.email_verified_at is not null for update of a;
 if not found then return false; end if;
 update private.womate_asia_staff_offers set accepted_at=now() where application_id=aid and accepted_at is null and expires_at>now();
 if not found then return false; end if;
 update private.womate_asia_team_applications set status='accepted',updated_at=now() where id=aid and status='selected';
 return found;
end $function$;
CREATE OR REPLACE FUNCTION public.womate_asia_team_admin(p_role text, p_offset integer DEFAULT 0)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 return jsonb_build_object('settings',(select to_jsonb(s) from private.womate_asia_team_recruitment_settings s where s.role_key=p_role),
 'mail_enabled',(select enabled from private.womate_asia_team_mail_config where singleton),
 'applications',coalesce((select jsonb_agg(to_jsonb(q)||jsonb_build_object('offer',(select jsonb_build_object('expires_at',o.expires_at,'accepted_at',o.accepted_at,'declined_at',o.declined_at,'issued_at',o.issued_at) from private.womate_asia_staff_offers o where o.application_id=q.id),'mail_events',coalesce((select jsonb_agg(jsonb_build_object('template',e.template_key,'status',e.status,'attempts',e.attempts,'sent_at',e.sent_at) order by e.created_at) from public.womate_admissions_email_queue e where e.recruitment_application_id=q.id),'[]'::jsonb))) from (select * from private.womate_asia_team_applications where cohort_key='she-leads-asia-c1-2027' and role_key=p_role order by created_at desc,id limit 50 offset greatest(coalesce(p_offset,0),0)) q),'[]'::jsonb));
end $function$;
CREATE OR REPLACE FUNCTION public.womate_asia_team_decide(p_id uuid, p_status text, p_note text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare old_status text;
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
select status into old_status from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' for update;
if old_status is null or p_status is null or not ((old_status='received' and p_status in ('shortlisted','rejected','closed')) or (old_status='shortlisted' and p_status in ('selected','rejected','closed')) or (old_status='selected' and p_status in ('accepted','closed')) or (old_status='accepted' and p_status in ('appointed','closed'))) then raise exception 'Invalid status transition'; end if;
if p_status in ('accepted','appointed') and exists(select 1 from private.womate_asia_team_applications where id=p_id and role_key in ('coordinators','hosts','speakers')) and not exists(select 1 from private.womate_asia_staff_offers where application_id=p_id and accepted_at is not null and declined_at is null) then raise exception 'Digital offer acceptance required before appointment'; end if;
update private.womate_asia_team_applications set status=p_status,review_note=coalesce(p_note,''),reviewed_by=auth.uid(),updated_at=now() where id=p_id;
return true;
end $function$;
CREATE OR REPLACE FUNCTION public.womate_asia_team_issue_offer(p_id uuid, p_terms text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare a private.womate_asia_team_applications%rowtype; t text; enabled boolean;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if length(trim(coalesce(p_terms,''))) not between 30 and 4000 then raise exception 'Provide the agreed responsibilities and terms'; end if;
 select * into a from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' and role_key in ('coordinators','hosts','speakers') and status='selected' and email_verified_at is not null for update;
 if not found then raise exception 'Verified selected staff application required'; end if;
 if exists(select 1 from private.womate_asia_staff_offers where application_id=a.id and (accepted_at is not null or declined_at is not null or expires_at>now())) then raise exception 'An active or decided offer already exists'; end if;
 t:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
 insert into private.womate_asia_staff_offers(application_id,token_hash,terms,expires_at,issued_by)
 values(a.id,encode(sha256(convert_to(t,'UTF8')),'hex'),trim(p_terms),now()+interval '14 days',auth.uid()) on conflict(application_id) do update set token_hash=excluded.token_hash,terms=excluded.terms,expires_at=excluded.expires_at,issued_by=excluded.issued_by,issued_at=now(),accepted_at=null,declined_at=null;
 select c.enabled into enabled from private.womate_asia_team_mail_config c where singleton;
 insert into public.womate_admissions_email_queue(application_id,recruitment_application_id,cohort_key,recipient_email,recipient_name,template_key,subject,payload,event_key,next_attempt_at)
 select null,a.id,a.cohort_key,a.email,'WOMATE applicant',template_key,subject_template,
 jsonb_build_object('offer_url','https://www.womate.org/she-leads/asia/'||a.role_key||'#staff-offer='||t),
 'asia-team:'||a.id::text||':offer:'||left(encode(sha256(convert_to(t,'UTF8')),'hex'),16),case when enabled then now() else 'infinity'::timestamptz end
 from public.womate_admissions_email_templates where template_key='asia_team_offer' and active;
 if not found then raise exception 'Offer email template unavailable'; end if;
 return true;
end $function$;
CREATE OR REPLACE FUNCTION public.womate_asia_team_view_offer(p_token text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if p_token is null or p_token !~ '^[0-9a-f]{64}$' then return null; end if;
 return (select jsonb_build_object('terms',o.terms,'role',a.role_key,'module',a.module_id,'expires_at',o.expires_at)
 from private.womate_asia_staff_offers o join private.womate_asia_team_applications a on a.id=o.application_id
 where o.token_hash=encode(sha256(convert_to(p_token,'UTF8')),'hex') and o.accepted_at is null and o.declined_at is null and o.expires_at>now()
 and a.cohort_key='she-leads-asia-c1-2027' and a.status='selected' and a.email_verified_at is not null);
end $function$;
create or replace function public.womate_asia_team_decline_offer(p_token text) returns boolean language plpgsql security definer set search_path='' as $$
declare aid uuid;
begin
 if p_token is null or p_token !~ '^[0-9a-f]{64}$' then return false; end if;
 select a.id into aid from private.womate_asia_team_applications a join private.womate_asia_staff_offers o on o.application_id=a.id where o.token_hash=encode(sha256(convert_to(p_token,'UTF8')),'hex') and o.accepted_at is null and o.declined_at is null and o.expires_at>now() and a.status='selected' and a.cohort_key='she-leads-asia-c1-2027' and a.email_verified_at is not null for update of a;
 if not found then return false; end if;
 update private.womate_asia_staff_offers set declined_at=now() where application_id=aid and accepted_at is null and declined_at is null;
 if not found then return false; end if;
 update private.womate_asia_team_applications set status='closed',updated_at=now() where id=aid;
 return found;
end $$;
revoke all on function public.womate_asia_team_decline_offer(text) from public,anon,authenticated;
grant execute on function public.womate_asia_team_decline_offer(text) to anon,authenticated;
