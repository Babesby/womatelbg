create or replace function private.canopy_talent_region(p_user uuid) returns text language sql stable security definer set search_path='' as $$
select case when exists(select 1 from public.canopy_cohort_memberships m where m.user_id=p_user and m.cohort_key='she-leads-asia-c1-2027' and m.status in ('active','completed') and (exists(select 1 from public.canopy_mission_completions c join public.canopy_mission_groups g on g.id=c.group_id where c.user_id=p_user and c.status='completed' and g.cohort_key=m.cohort_key) or (select count(distinct s.module_id) from public.canopy_2027_submissions s where s.user_id=p_user and s.cohort_key=m.cohort_key and s.status='approved')>=5)) then 'asia' when exists(select 1 from public.canopy_cohort_memberships m where m.user_id=p_user and m.cohort_key in ('she-leads-climate-c2-2026','she-leads-climate-c3-2027') and m.status in ('active','completed')) then 'africa' when exists(select 1 from public.canopy_cohort_memberships m where m.user_id=p_user and m.cohort_key='she-leads-asia-c1-2027' and m.status in ('active','completed')) then 'asia' else null end;
$$;
revoke all on function private.canopy_talent_region(uuid) from public,anon,authenticated;
alter table public.canopy_public_collaboration_requests add column if not exists talent_region text;
update public.canopy_public_collaboration_requests set talent_region='africa' where talent_region is null;
alter table public.canopy_public_collaboration_requests alter column talent_region set not null;
alter table public.canopy_public_collaboration_requests add constraint canopy_public_collaboration_region_check check(talent_region in ('africa','asia'));
create or replace function private.canopy_stamp_collaboration_region() returns trigger language plpgsql security definer set search_path='' as $$
begin new.talent_region:=private.canopy_talent_region(new.recipient_id); if new.talent_region is null then raise exception 'A verified programme region is required'; end if; return new; end $$;
revoke all on function private.canopy_stamp_collaboration_region() from public,anon,authenticated;
create trigger canopy_stamp_collaboration_region before insert on public.canopy_public_collaboration_requests for each row execute function private.canopy_stamp_collaboration_region();
create index if not exists canopy_collaboration_recipient_region_idx on public.canopy_public_collaboration_requests(recipient_id,talent_region,last_activity_at desc);
CREATE OR REPLACE FUNCTION public.canopy_get_external_collaboration_requests()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
 if auth.uid() is null then raise exception 'Not signed in.'; end if;
 if not coalesce(public.canopy_talent_is_visible(auth.uid()),false) then raise exception 'A live Talent Discovery profile is required'; end if;
 return jsonb_build_object('requests',coalesce((select jsonb_agg(to_jsonb(q) order by q.sort_pending,q.last_activity_at desc) from(
  select r.id,r.talent_region,r.requester_name,r.requester_email,r.requester_organization,r.initial_message message,r.status,r.created_at,r.responded_at,r.last_activity_at,
    case when r.status='pending' then 0 else 1 end sort_pending,
    (select m.body from public.canopy_public_collaboration_messages m where m.request_id=r.id order by m.created_at desc limit 1) last_message
  from public.canopy_public_collaboration_requests r
  where r.recipient_id=auth.uid() and r.status in('pending','accepted')
  order by case when r.status='pending' then 0 else 1 end,r.last_activity_at desc limit 100
 )q),'[]'::jsonb));
end;$function$;
CREATE OR REPLACE FUNCTION public.canopy_get_external_collaboration_thread(p_request uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare r public.canopy_public_collaboration_requests%rowtype;
begin
 if auth.uid() is null then raise exception 'Not signed in.'; end if;
 if not coalesce(public.canopy_talent_is_visible(auth.uid()),false) then raise exception 'A live Talent Discovery profile is required'; end if;
 select * into r from public.canopy_public_collaboration_requests where id=p_request and recipient_id=auth.uid();
 if r.id is null then raise exception 'Collaboration thread unavailable.'; end if;
 return jsonb_build_object('id',r.id,'requester_name',r.requester_name,'requester_email',r.requester_email,'requester_organization',r.requester_organization,'status',r.status,
  'messages',coalesce((select jsonb_agg(jsonb_build_object('id',m.id,'sender_kind',m.sender_kind,'body',m.body,'created_at',m.created_at) order by m.created_at) from public.canopy_public_collaboration_messages m where m.request_id=r.id),'[]'::jsonb));
end;$function$;
CREATE OR REPLACE FUNCTION public.canopy_get_talent_network()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare own public.canopy_talent_settings%rowtype; result jsonb; completed integer:=0; alum boolean:=false;
begin
 if auth.uid() is null then raise exception 'Not signed in.'; end if;
 insert into public.canopy_talent_settings(user_id) values(auth.uid()) on conflict(user_id) do nothing;
 select * into own from public.canopy_talent_settings where user_id=auth.uid();
 completed:=public.canopy_talent_completed_modules(auth.uid()); alum:=completed>=5;
 select jsonb_build_object(
  'me',jsonb_build_object(
    'discoverable',own.discoverable,'approved_for_discovery',own.approved_for_discovery,
    'mentor_available',own.mentor_available and alum,'collaboration_open',own.collaboration_open,
    'headline',own.headline,'climate_interests',own.climate_interests,'avatar_path',own.avatar_path,
    'completed_modules',completed,'alumni',alum,'all_modules_completed',completed>=5,
    'mission_completed',public.canopy_talent_mission_completed(auth.uid()),
    'final_team_completed',public.canopy_talent_final_team_completed(auth.uid()),
    'eligible_for_discovery',public.canopy_talent_eligible(auth.uid()),
    'profile_ready',public.canopy_talent_profile_ready(auth.uid()),
    'region',private.canopy_talent_region(auth.uid()),'visible',public.canopy_talent_is_visible(auth.uid()),'public_slug',case when public.canopy_talent_is_visible(auth.uid()) then own.public_slug else null end
  ),
  'directory',coalesce((select jsonb_agg(to_jsonb(q) order by q.mission_completed desc,q.all_modules_completed desc,q.full_name) from(
    select p.user_id,p.full_name,p.country,private.canopy_talent_region(p.user_id) region,t.public_slug,t.headline,t.climate_interests,t.collaboration_open,t.avatar_path,
      (t.mentor_available and public.canopy_talent_completed_modules(p.user_id)>=5) mentor_available,
      public.canopy_talent_completed_modules(p.user_id) completed_modules,
      public.canopy_talent_completed_modules(p.user_id)>=5 alumni,
      public.canopy_talent_completed_modules(p.user_id)>=5 all_modules_completed,
      public.canopy_talent_mission_completed(p.user_id) mission_completed,
      public.canopy_talent_final_team_completed(p.user_id) final_team_completed,
      (select count(*)::integer from public.canopy_spotlight_nominations n join public.canopy_assignment_submissions s on s.id=n.submission_id where s.user_id=p.user_id and n.status='featured') spotlight_count
    from public.canopy_profiles p join public.canopy_talent_settings t on t.user_id=p.user_id
    where p.role='learner' and p.user_id<>auth.uid() and public.canopy_talent_is_visible(p.user_id)
  )q),'[]'::jsonb),
  'incoming',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'requester_id',r.requester_id,'requester_name',p.full_name,'requester_country',p.country,'message',r.message,'created_at',r.created_at) order by r.created_at desc) from public.canopy_collaboration_requests r join public.canopy_profiles p on p.user_id=r.requester_id where r.recipient_id=auth.uid() and r.status='pending'),'[]'::jsonb),
  'outgoing',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'recipient_id',r.recipient_id,'recipient_name',p.full_name,'status',r.status,'message',r.message,'created_at',r.created_at) order by r.created_at desc) from public.canopy_collaboration_requests r join public.canopy_profiles p on p.user_id=r.recipient_id where r.requester_id=auth.uid()),'[]'::jsonb)
 ) into result;
 return result;
end;$function$;
CREATE OR REPLACE FUNCTION public.canopy_my_close_external_collaboration(p_request uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
 if auth.uid() is null then raise exception 'Sign in'; end if;
 if not coalesce(public.canopy_talent_is_visible(auth.uid()),false) then raise exception 'A live Talent Discovery profile is required'; end if;
 update public.canopy_public_collaboration_requests
 set status='closed',access_token_hash=encode(gen_random_bytes(32),'hex'),last_activity_at=now()
 where id=p_request and recipient_id=auth.uid() and status in ('pending','accepted');
 if not found then raise exception 'Request unavailable or already closed'; end if;
 return true;
end $function$;
CREATE OR REPLACE FUNCTION public.canopy_respond_external_collaboration_request(p_request uuid, p_accept boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare r public.canopy_public_collaboration_requests%rowtype; next_status text;
begin
 if auth.uid() is null then raise exception 'Not signed in.'; end if;
 if not coalesce(public.canopy_talent_is_visible(auth.uid()),false) then raise exception 'A live Talent Discovery profile is required'; end if;
 select * into r from public.canopy_public_collaboration_requests where id=p_request and recipient_id=auth.uid() and status='pending';
 if r.id is null then raise exception 'Public collaboration request is no longer available.'; end if;
 next_status:=case when coalesce(p_accept,false) then 'accepted' else 'declined' end;
 update public.canopy_public_collaboration_requests set status=next_status,responded_at=now(),last_activity_at=now() where id=r.id;
 if next_status='accepted' then insert into public.canopy_public_collaboration_messages(request_id,sender_kind,sender_user_id,body) values(r.id,'system',auth.uid(),'Your collaboration request has been accepted. You can now continue the conversation here.'); end if;
end;$function$;
CREATE OR REPLACE FUNCTION public.canopy_send_external_collaboration_message(p_request uuid, p_message text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare r public.canopy_public_collaboration_requests%rowtype; clean text:=trim(coalesce(p_message,'')); mid uuid;
begin
 if auth.uid() is null then raise exception 'Not signed in.'; end if;
 if not coalesce(public.canopy_talent_is_visible(auth.uid()),false) then raise exception 'A live Talent Discovery profile is required'; end if;
 select * into r from public.canopy_public_collaboration_requests where id=p_request and recipient_id=auth.uid() and status='accepted';
 if r.id is null then raise exception 'Accepted collaboration thread not found.'; end if;
 if length(clean)<1 or length(clean)>1200 then raise exception 'Message must be between 1 and 1200 characters.'; end if;
 insert into public.canopy_public_collaboration_messages(request_id,sender_kind,sender_user_id,body) values(r.id,'participant',auth.uid(),clean) returning id into mid;
 update public.canopy_public_collaboration_requests set last_activity_at=now() where id=r.id;
 return mid;
end;$function$;
