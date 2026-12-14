-- Release 08.6: explicit, scoped digital staff offers. No historical backfill or mail enablement.
create table private.womate_asia_staff_offers(
 application_id uuid primary key references private.womate_asia_team_applications(id) on delete cascade,
 token_hash text not null unique, terms text not null check(length(terms) between 30 and 4000),
 expires_at timestamptz not null, issued_by uuid not null, issued_at timestamptz not null default now(),
 accepted_at timestamptz
);
alter table private.womate_asia_staff_offers enable row level security;
revoke all on private.womate_asia_staff_offers from public,anon,authenticated;
insert into public.womate_admissions_email_templates(template_key,subject_template,heading,body_template,cta_label,cta_path)
values('asia_team_offer','WOMATE She Leads Asia — review your proposed engagement','Review your proposed engagement',
'You have a proposed voluntary engagement with WOMATE. Review the agreed responsibilities and terms using your private link. Accept only if you agree. Acceptance does not itself grant Canopy access or constitute final appointment.','Review proposed engagement','{{offer_url}}')
on conflict(template_key) do nothing;

create function public.womate_asia_team_issue_offer(p_id uuid,p_terms text) returns boolean
language plpgsql security definer set search_path='' as $$
declare a private.womate_asia_team_applications%rowtype; t text; enabled boolean;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if length(trim(coalesce(p_terms,''))) not between 30 and 4000 then raise exception 'Provide the agreed responsibilities and terms'; end if;
 select * into a from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' and role_key in ('coordinators','hosts','speakers') and status='selected' and email_verified_at is not null for update;
 if not found then raise exception 'Verified selected staff application required'; end if;
 if exists(select 1 from private.womate_asia_staff_offers where application_id=a.id) then raise exception 'An offer already exists; contact administration for reconciliation'; end if;
 t:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
 insert into private.womate_asia_staff_offers(application_id,token_hash,terms,expires_at,issued_by)
 values(a.id,encode(sha256(convert_to(t,'UTF8')),'hex'),trim(p_terms),now()+interval '14 days',auth.uid());
 select c.enabled into enabled from private.womate_asia_team_mail_config c where singleton;
 insert into public.womate_admissions_email_queue(application_id,recruitment_application_id,cohort_key,recipient_email,recipient_name,template_key,subject,payload,event_key,next_attempt_at)
 select null,a.id,a.cohort_key,a.email,'WOMATE applicant',template_key,subject_template,
 jsonb_build_object('offer_url','https://www.womate.org/she-leads/asia/'||a.role_key||'#staff-offer='||t),
 'asia-team:'||a.id::text||':offer',case when enabled then now() else 'infinity'::timestamptz end
 from public.womate_admissions_email_templates where template_key='asia_team_offer' and active;
 if not found then raise exception 'Offer email template unavailable'; end if;
 return true;
end $$;
revoke all on function public.womate_asia_team_issue_offer(uuid,text) from public,anon,authenticated;
grant execute on function public.womate_asia_team_issue_offer(uuid,text) to authenticated;

create function public.womate_asia_team_view_offer(p_token text) returns jsonb
language plpgsql security definer set search_path='' as $$
begin
 if p_token is null or p_token !~ '^[0-9a-f]{64}$' then return null; end if;
 return (select jsonb_build_object('terms',o.terms,'role',a.role_key,'module',a.module_id,'expires_at',o.expires_at)
 from private.womate_asia_staff_offers o join private.womate_asia_team_applications a on a.id=o.application_id
 where o.token_hash=encode(sha256(convert_to(p_token,'UTF8')),'hex') and o.accepted_at is null and o.expires_at>now()
 and a.cohort_key='she-leads-asia-c1-2027' and a.status='selected' and a.email_verified_at is not null);
end $$;
revoke all on function public.womate_asia_team_view_offer(text) from public,anon,authenticated;
grant execute on function public.womate_asia_team_view_offer(text) to anon,authenticated;

create function public.womate_asia_team_accept_offer(p_token text,p_agree boolean) returns boolean
language plpgsql security definer set search_path='' as $$
declare aid uuid;
begin
 if p_agree is distinct from true or p_token is null or p_token !~ '^[0-9a-f]{64}$' then return false; end if;
 select a.id into aid from private.womate_asia_team_applications a join private.womate_asia_staff_offers o on o.application_id=a.id
 where o.token_hash=encode(sha256(convert_to(p_token,'UTF8')),'hex') and o.accepted_at is null and o.expires_at>now()
 and a.cohort_key='she-leads-asia-c1-2027' and a.status='selected' and a.email_verified_at is not null for update of a;
 if not found then return false; end if;
 update private.womate_asia_staff_offers set accepted_at=now() where application_id=aid and accepted_at is null and expires_at>now();
 if not found then return false; end if;
 update private.womate_asia_team_applications set status='accepted',updated_at=now() where id=aid and status='selected';
 return found;
end $$;
revoke all on function public.womate_asia_team_accept_offer(text,boolean) from public,anon,authenticated;
grant execute on function public.womate_asia_team_accept_offer(text,boolean) to anon,authenticated;
