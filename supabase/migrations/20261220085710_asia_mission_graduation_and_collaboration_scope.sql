-- Asia 2027: preserve assessment standards; adjust only the graduation thresholds and Mission schedule.
update public.canopy_programme_cohorts
set delivery_rules=coalesce(delivery_rules,'{}'::jsonb)||jsonb_build_object(
 'certificate_required_assignments',3,'certificate_required_live_attendance',3,
 'mission_regular_deadline','2027-04-13T00:00:00Z','mission_deadline','2027-04-14T00:00:00Z',
 'mission_grace_window',jsonb_build_object('starts_at','2027-04-13T00:00:00Z','ends_at','2027-04-14T00:00:00Z'))
where cohort_key='she-leads-asia-c1-2027';
update public.canopy_mission_groups set deadline_at='2027-04-14T00:00:00Z'::timestamptz where cohort_key='she-leads-asia-c1-2027' and status in ('active','submitted','forming','invited');

CREATE OR REPLACE FUNCTION public.canopy_27_mission_publish(p_cohort text, p_deadline timestamp with time zone)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin only'; end if;
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027')
 or p_deadline<=now()+interval '24 hours' then raise exception 'Select a 2027 cohort and a future deadline'; end if;
 if p_cohort='she-leads-asia-c1-2027' and p_deadline is distinct from '2027-04-14T00:00:00Z'::timestamptz then raise exception 'Asia Mission final deadline is 14 April 2027, 00:00 UTC'; end if;
 update public.canopy_programme_cohorts
 set delivery_rules=jsonb_set(coalesce(delivery_rules,'{}'::jsonb),'{mission_deadline}',to_jsonb(to_char(p_deadline at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"')),true)
 where cohort_key=p_cohort and cohort_year=2027;
 return found;
end $function$
;

CREATE OR REPLACE FUNCTION public.canopy_27_mission_submit_report(p_cohort text, p_summary text, p_proof text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare m public.canopy_mission_group_members%rowtype; deadline timestamptz;
begin
 if p_cohort='she-leads-asia-c1-2027' and now()>='2027-04-14T00:00:00Z'::timestamptz then raise exception 'Asia Mission final deadline passed'; end if;
 if auth.uid() is null or not coalesce(private.canopy_27_mission_member(p_cohort,auth.uid()),false) then raise exception 'Membership required'; end if;
 select x.* into m from public.canopy_mission_group_members x join public.canopy_mission_groups g on g.id=x.group_id
 where g.cohort_key=p_cohort and (g.status in ('active','submitted') or (p_cohort='she-leads-asia-c1-2027' and g.status='verified')) and x.user_id=auth.uid() and x.invitation_status='accepted' limit 1;
 if m.id is null then raise exception 'Accepted active Mission required'; end if;
 select deadline_at into deadline from public.canopy_mission_groups where id=m.group_id;
 if p_cohort='she-leads-asia-c1-2027' then
 if exists(select 1 from public.canopy_mission_groups where id=m.group_id and status in ('submitted','verified')) and not exists(select 1 from public.canopy_mission_contribution_reviews where group_id=m.group_id and user_id=auth.uid() and decision='revision_required') and exists(select 1 from public.canopy_mission_reports where group_id=m.group_id and user_id=auth.uid()) then raise exception 'Only requested revisions may change submitted evidence'; end if;
 end if;
 if now()>deadline and not (p_cohort='she-leads-asia-c1-2027' and exists(select 1 from public.canopy_mission_contribution_reviews where group_id=m.group_id and user_id=auth.uid() and decision='revision_required')) then raise exception 'Mission report deadline passed'; end if;
 if length(btrim(coalesce(p_summary,''))) not between 20 and 12000 then raise exception 'Report must be 20–12000 characters'; end if;
 if p_proof is null or btrim(p_proof) !~* '^https://(drive|docs)[.]google[.]com/[^[:space:]]+$' or length(p_proof)>1000 then raise exception 'Provide a secure Google Drive or Docs link'; end if;
 if exists(select 1 from public.canopy_mission_contribution_reviews v where v.group_id=m.group_id and v.user_id=auth.uid() and v.decision='approved')
 or exists(select 1 from public.canopy_mission_completions c where c.group_id=m.group_id and c.user_id=auth.uid() and c.status='completed') then raise exception 'Approved work cannot be changed'; end if;
 insert into public.canopy_mission_reports(group_id,user_id,mission_no,summary,proof_url)
 values(m.group_id,auth.uid(),m.mission_no,btrim(p_summary),btrim(p_proof))
 on conflict(group_id,user_id) do update set summary=excluded.summary,proof_url=excluded.proof_url,updated_at=now();
 return public.canopy_27_mission_view(p_cohort);
end $function$
;

CREATE OR REPLACE FUNCTION public.canopy_27_mission_submit_team(p_cohort text, p_folder text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare gid uuid; deadline timestamptz; accepted int; reports int;
begin
 if p_cohort='she-leads-asia-c1-2027' and now()>='2027-04-14T00:00:00Z'::timestamptz then raise exception 'Asia Mission final deadline passed'; end if;
 if auth.uid() is null or not coalesce(private.canopy_27_mission_member(p_cohort,auth.uid()),false) then raise exception 'Membership required'; end if;
 select g.id,g.deadline_at into gid,deadline from public.canopy_mission_groups g join public.canopy_mission_group_members m on m.group_id=g.id
 where g.cohort_key=p_cohort and g.status='active' and m.user_id=auth.uid() and m.invitation_status='accepted' limit 1 for update of g;
 if gid is null then raise exception 'Active Mission group required'; end if;
 if now()>deadline and not (p_cohort='she-leads-asia-c1-2027' and exists(select 1 from public.canopy_mission_groups where id=gid and submitted_at is not null and verified_by is not null and nullif(trim(verification_remark),'') is not null)) then raise exception 'Mission deadline passed'; end if;
 if p_folder is null or btrim(p_folder) !~* '^https://(drive|docs)[.]google[.]com/[^[:space:]]+$' or length(p_folder)>1000 then raise exception 'Google Drive or Docs evidence required'; end if;
 select count(*) into accepted from public.canopy_mission_group_members where group_id=gid and invitation_status='accepted';
 select count(*) into reports from public.canopy_mission_reports where group_id=gid;
 if p_cohort='she-leads-asia-c1-2027' then
 if accepted<>5 or reports<1 or not exists(select 1 from public.canopy_mission_reports where group_id=gid and user_id=auth.uid()) then raise exception 'Five accepted members and your own submitted contribution are required'; end if;
 else
 if accepted<>5 or reports<>5 then raise exception 'All five group members and their individual reports are required'; end if;
 end if;
 update public.canopy_mission_groups set status='submitted',evidence_folder_url=btrim(p_folder),submitted_at=now(),updated_at=now(),verification_remark=case when p_cohort='she-leads-asia-c1-2027' then null else verification_remark end where id=gid;
 return public.canopy_27_mission_view(p_cohort);
end $function$
;

-- Assign a collaboration to the recipient's cohort when the collaboration began.
create or replace function private.canopy_collaboration_cohort(p_recipient uuid,p_created timestamptz)
returns text language sql stable set search_path=public,pg_temp as $$
 select m.cohort_key from public.canopy_cohort_memberships m
 where m.user_id=p_recipient and m.joined_at<=p_created
 order by m.joined_at desc,m.cohort_key limit 1
$$;
revoke all on function private.canopy_collaboration_cohort(uuid,timestamptz) from public,anon,authenticated;

CREATE OR REPLACE FUNCTION public.canopy_admin_collaboration_overview(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare result jsonb;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin access required'; end if;
 if p_cohort is null or not exists(select 1 from public.canopy_programme_cohorts where cohort_key=p_cohort) then raise exception 'Valid cohort required'; end if;
 with records as (
 select 'public'::text channel,r.id request_id,r.recipient_id,p.full_name learner,r.requester_name requester,
 coalesce(r.requester_organization,'') organisation,r.status,r.created_at,r.last_activity_at,
 exists(select 1 from public.canopy_collaboration_requester_email_checks e where e.request_id=r.id) email_verified,
 coalesce((select v.status from public.canopy_collaboration_requester_reviews v where v.request_id=r.id),'not_submitted') organisation_review
 from public.canopy_public_collaboration_requests r join public.canopy_profiles p on p.user_id=r.recipient_id
 union all
 select 'member',r.id,r.recipient_id,p.full_name,q.full_name,'WOMATE member',r.status,r.created_at,coalesce(r.responded_at,r.created_at),false,'not_applicable'
 from public.canopy_collaboration_requests r join public.canopy_profiles p on p.user_id=r.recipient_id join public.canopy_profiles q on q.user_id=r.requester_id
 ), items as (
 select x.*,exists(select 1 from public.canopy_collaboration_safety_cases s where s.channel=x.channel and s.request_id=x.request_id and s.status in ('open','reviewing')) 
 or (x.channel='public' and exists(select 1 from public.canopy_external_collaboration_reports z where z.request_id=x.request_id and z.status in ('open','reviewing'))) flagged,
 coalesce((select d.milestone from public.canopy_collaboration_deal_outcomes d where d.channel=x.channel and d.request_id=x.request_id),'unreported') milestone
 from records x where private.canopy_collaboration_cohort(x.recipient_id,x.created_at)=p_cohort
 )
 select jsonb_build_object('total',count(*),'unique_learners',count(distinct recipient_id),'pending',count(*) filter(where status='pending'),'accepted',count(*) filter(where status='accepted'),'declined',count(*) filter(where status='declined'),'open_safety_cases',count(*) filter(where flagged),
 'rows',coalesce(jsonb_agg(jsonb_build_object('id',request_id,'channel',channel,'learner',learner,'requester',requester,'organisation',organisation,'status',status,'created_at',created_at,'last_activity_at',last_activity_at,'flagged',flagged,'milestone',milestone,'email_verified',email_verified,'organisation_review',organisation_review) order by created_at desc),'[]'::jsonb))
 into result from items;
 return result;
end $function$
;
revoke all on function public.canopy_admin_collaboration_overview(text) from public,anon;
grant execute on function public.canopy_admin_collaboration_overview(text) to authenticated;

CREATE OR REPLACE FUNCTION public.canopy_admin_collaboration_safety_queue(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin access required'; end if;
 if p_cohort is null or not exists(select 1 from public.canopy_programme_cohorts where cohort_key=p_cohort) then raise exception 'Valid cohort required'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'channel',s.channel,'request_id',s.request_id,'learner',p.full_name,'reason',s.reason,'description',s.description,'status',s.status,'created_at',s.created_at,'admin_note',s.admin_note,'reviewed_at',s.reviewed_at) order by s.created_at desc) from public.canopy_collaboration_safety_cases s join public.canopy_profiles p on p.user_id=s.reporter_id where (s.channel='public' and exists(select 1 from public.canopy_public_collaboration_requests r where r.id=s.request_id and private.canopy_collaboration_cohort(r.recipient_id,r.created_at)=p_cohort)) or (s.channel='member' and exists(select 1 from public.canopy_collaboration_requests r where r.id=s.request_id and private.canopy_collaboration_cohort(r.recipient_id,r.created_at)=p_cohort))),'[]'::jsonb);
end $function$
;
revoke all on function public.canopy_admin_collaboration_safety_queue(text) from public,anon;
grant execute on function public.canopy_admin_collaboration_safety_queue(text) to authenticated;

CREATE OR REPLACE FUNCTION public.canopy_admin_facilitation_agreements(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'WOMATE administrator required'; end if;
 if p_cohort is null or not exists(select 1 from public.canopy_programme_cohorts where cohort_key=p_cohort) then raise exception 'Valid cohort required'; end if;
 return coalesce((
 select jsonb_agg(jsonb_build_object('id',a.id,'request_id',a.request_id,'learner',p.full_name,
 'requester',r.requester_name,'organisation',r.requester_organization,'scope',a.scope,
 'deal_value',a.deal_value,'currency',a.currency,'fee_rate',a.fee_rate,'fee_payer',a.fee_payer,
 'status',a.status,'learner_accepted_at',a.learner_accepted_at,'requester_accepted_at',a.requester_accepted_at,'proposed_at',a.proposed_at)
 order by a.proposed_at desc)
 from public.canopy_collaboration_fee_agreements a join public.canopy_public_collaboration_requests r on r.id=a.request_id
 join public.canopy_profiles p on p.user_id=a.recipient_id where private.canopy_collaboration_cohort(r.recipient_id,r.created_at)=p_cohort),'[]'::jsonb);
end $function$
;
revoke all on function public.canopy_admin_facilitation_agreements(text) from public,anon;
grant execute on function public.canopy_admin_facilitation_agreements(text) to authenticated;

CREATE OR REPLACE FUNCTION public.canopy_admin_requester_verification_queue(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin access required'; end if;
 if p_cohort is null or not exists(select 1 from public.canopy_programme_cohorts where cohort_key=p_cohort) then raise exception 'Valid cohort required'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('request_id',v.request_id,'requester',r.requester_name,'organisation',r.requester_organization,
 'learner',p.full_name,'website',v.website,'proof_url',v.proof_url,'status',v.status,'review_note',v.review_note,'submitted_at',v.submitted_at) order by v.submitted_at desc)
 from public.canopy_collaboration_requester_reviews v join public.canopy_public_collaboration_requests r on r.id=v.request_id join public.canopy_profiles p on p.user_id=r.recipient_id where private.canopy_collaboration_cohort(r.recipient_id,r.created_at)=p_cohort),'[]'::jsonb);
end $function$
;
revoke all on function public.canopy_admin_requester_verification_queue(text) from public,anon;
grant execute on function public.canopy_admin_requester_verification_queue(text) to authenticated;

CREATE OR REPLACE FUNCTION public.canopy_admin_visitor_safety_queue(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin access required'; end if;
 if p_cohort is null or not exists(select 1 from public.canopy_programme_cohorts where cohort_key=p_cohort) then raise exception 'Valid cohort required'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'request_id',s.request_id,
 'learner',p.full_name,'requester',r.requester_name,'reason',s.reason,'description',s.description,
 'status',s.status,'admin_note',s.admin_note,'created_at',s.created_at) order by s.created_at desc)
 from public.canopy_external_collaboration_reports s join public.canopy_public_collaboration_requests r on r.id=s.request_id
 join public.canopy_profiles p on p.user_id=r.recipient_id where private.canopy_collaboration_cohort(r.recipient_id,r.created_at)=p_cohort),'[]'::jsonb);
end $function$
;
revoke all on function public.canopy_admin_visitor_safety_queue(text) from public,anon;
grant execute on function public.canopy_admin_visitor_safety_queue(text) to authenticated;

