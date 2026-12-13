CREATE OR REPLACE FUNCTION public.canopy_27_mission_submit_report(p_cohort text, p_summary text, p_proof text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare m public.canopy_mission_group_members%rowtype; deadline timestamptz;
begin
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
end $function$;
CREATE OR REPLACE FUNCTION public.canopy_27_mission_submit_team(p_cohort text, p_folder text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare gid uuid; deadline timestamptz; accepted int; reports int;
begin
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
end $function$;
