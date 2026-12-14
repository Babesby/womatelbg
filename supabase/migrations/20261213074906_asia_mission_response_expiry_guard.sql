CREATE OR REPLACE FUNCTION public.canopy_27_mission_respond(p_cohort text, p_accept boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare m public.canopy_mission_group_members%rowtype; accepted int;
begin
 if not private.canopy_27_mission_member(p_cohort,auth.uid()) then raise exception 'Membership required'; end if;
 if p_cohort='she-leads-asia-c1-2027' then perform pg_advisory_xact_lock(hashtextextended(p_cohort||':mission-formation',0)); end if;
 select x.* into m from public.canopy_mission_group_members x join public.canopy_mission_groups g on g.id=x.group_id
 where g.cohort_key=p_cohort and x.user_id=auth.uid() and x.invitation_status='invited'
 order by x.invited_at desc limit 1 for update of x;
 if m.id is null then raise exception 'No pending invitation'; end if;
 if p_cohort='she-leads-asia-c1-2027' and (m.invited_at<=now()-interval '24 hours' or not private.canopy_27_mission_eligible(p_cohort,auth.uid())) then raise exception 'Invitation expired or eligibility changed. Refresh Missions.'; end if;
 update public.canopy_mission_group_members set invitation_status=case when p_accept then 'accepted' else 'declined' end,responded_at=now() where id=m.id;
 select count(*) into accepted from public.canopy_mission_group_members where group_id=m.group_id and invitation_status='accepted';
 if accepted=5 then update public.canopy_mission_groups set status='active',updated_at=now() where id=m.group_id and status='inviting';
 if p_cohort='she-leads-asia-c1-2027' then insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) select user_id,'mission_group_ready','Your Mission team is ready','All five members have accepted. Open Missions to begin.','/canopy/opportunities','asia-ready:'||m.group_id||':'||user_id from public.canopy_mission_group_members where group_id=m.group_id and invitation_status='accepted' on conflict(fingerprint) do nothing; end if; end if;
 return public.canopy_27_mission_view(p_cohort);
end $function$;
revoke all on function public.canopy_27_mission_respond(text,boolean) from public,anon;
grant execute on function public.canopy_27_mission_respond(text,boolean) to authenticated;
