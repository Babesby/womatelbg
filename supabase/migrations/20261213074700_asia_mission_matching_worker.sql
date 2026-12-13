CREATE OR REPLACE FUNCTION private.asia_mission_match()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'private', 'pg_temp'
AS $function$
declare k constant text:='she-leads-asia-c1-2027'; dl timestamptz; g uuid; s int; a record; dest uuid; donor record; n int; moved int:=0; invited int:=0;
begin
 perform pg_advisory_xact_lock(hashtextextended(k||':mission-formation',0));
 select nullif(delivery_rules->>'mission_deadline','')::timestamptz into dl from public.canopy_programme_cohorts where cohort_key=k;
 if dl is null or dl<=now() then return jsonb_build_object('state','deadline_not_open'); end if;
 for a in select m.* from public.canopy_mission_group_members m join public.canopy_mission_groups x on x.id=m.group_id where x.cohort_key=k and x.status='inviting' and m.invitation_status='invited' and m.invited_at<=now()-interval '24 hours' for update of m loop
 update public.canopy_mission_group_members set invitation_status='replaced',responded_at=now() where id=a.id;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) values(a.user_id,'mission_invite_expired','Mission invitation expired','Your seat was released after 24 hours. You may receive another invitation.','/canopy/opportunities','asia-expired:'||a.id) on conflict(fingerprint) do nothing;
 end loop;
 -- Consolidate only unstarted inviting teams; never displace an unanswered invitation still within its window.
 for dest in select x.id from public.canopy_mission_groups x where x.cohort_key=k and x.status='inviting' and exists(select 1 from public.canopy_mission_group_members m where m.group_id=x.id and m.invitation_status='accepted') and not exists(select 1 from public.canopy_mission_reports r where r.group_id=x.id) and not exists(select 1 from public.canopy_mission_messages r where r.group_id=x.id) order by (select count(*) from public.canopy_mission_group_members m where m.group_id=x.id and m.invitation_status='accepted') desc,x.created_at loop
 if not exists(select 1 from public.canopy_mission_groups x where x.id=dest and x.status='inviting') then continue; end if;
 for s in 1..5 loop
 if exists(select 1 from public.canopy_mission_group_members m where m.group_id=dest and m.seat_no=s and m.invitation_status in ('accepted','invited')) then continue; end if;
 select m.* into donor from public.canopy_mission_group_members m join public.canopy_mission_groups x on x.id=m.group_id where x.cohort_key=k and x.status='inviting' and x.id<>dest and m.invitation_status='accepted' and not exists(select 1 from public.canopy_mission_reports r where r.group_id=x.id) and not exists(select 1 from public.canopy_mission_messages r where r.group_id=x.id) and not exists(select 1 from public.canopy_mission_group_members z where z.group_id=dest and z.user_id=m.user_id) and (select count(*) from public.canopy_mission_group_members z where z.group_id=x.id and z.invitation_status='accepted') < (select count(*) from public.canopy_mission_group_members z where z.group_id=dest and z.invitation_status='accepted') order by (select count(*) from public.canopy_mission_group_members z where z.group_id=x.id and z.invitation_status='accepted'),exists(select 1 from public.canopy_mission_group_members z where z.group_id=dest and z.invitation_status='accepted' and lower(trim(z.country))=lower(trim(m.country))),m.responded_at limit 1 for update of m;
 if not found then continue; end if;
 delete from public.canopy_mission_group_members where group_id=dest and seat_no=s and invitation_status in ('replaced','declined');
 update public.canopy_mission_group_members set group_id=dest,seat_no=s,mission_no=s where id=donor.id;
 moved:=moved+1;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) values(donor.user_id,'mission_regrouped','Your Mission team has changed','Your acceptance remains valid. Open Missions for your new team and role.','/canopy/opportunities','asia-moved:'||donor.id||':'||dest) on conflict(fingerprint) do nothing;
 end loop;
 update public.canopy_mission_groups set status='active',updated_at=now() where id=dest and (select count(*) from public.canopy_mission_group_members where group_id=dest and invitation_status='accepted')=5;
 end loop;
 -- Invite eligible learners into existing empty seats, creating a pending group when necessary.
 for a in select distinct m.user_id,p.country from public.canopy_cohort_memberships m join public.canopy_profiles p on p.user_id=m.user_id where m.cohort_key=k and m.status='active' and private.canopy_27_mission_eligible(k,m.user_id) and nullif(trim(p.country),'') is not null and not exists(select 1 from public.canopy_mission_group_members z join public.canopy_mission_groups x on x.id=z.group_id where x.cohort_key=k and z.user_id=m.user_id and (z.invitation_status in ('invited','accepted','declined') or z.responded_at>now()-interval '24 hours')) loop
 select x.id into g from public.canopy_mission_groups x where x.cohort_key=k and x.status='inviting' and x.deadline_at>now()+interval '24 hours' and (select count(*) from public.canopy_mission_group_members z where z.group_id=x.id and z.invitation_status in ('accepted','invited'))<5 and not exists(select 1 from public.canopy_mission_group_members z where z.group_id=x.id and z.user_id=a.user_id) order by (select count(*) from public.canopy_mission_group_members z where z.group_id=x.id and z.invitation_status='accepted') desc, exists(select 1 from public.canopy_mission_group_members z where z.group_id=x.id and z.invitation_status in ('accepted','invited') and lower(trim(z.country))=lower(trim(a.country))),random() limit 1;
 if g is null then if dl<=now()+interval '24 hours' then continue; end if; insert into public.canopy_mission_groups(cohort_key,deadline_at,name,status) values(k,dl,'Cross-country climate mission','inviting') returning id into g; end if;
 select i into s from generate_series(1,5) i where not exists(select 1 from public.canopy_mission_group_members z where z.group_id=g and z.seat_no=i and z.invitation_status in ('accepted','invited')) order by i limit 1;
 if s is null then continue; end if;
 delete from public.canopy_mission_group_members where group_id=g and seat_no=s and invitation_status in ('replaced','declined');
 insert into public.canopy_mission_group_members(group_id,user_id,country,seat_no,mission_no,invitation_status) values(g,a.user_id,a.country,s,s,'invited');
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) values(a.user_id,'mission_invite','Your Asia Climate Mission invitation','Accept within 24 hours. Read the Mission brief before accepting.','/canopy/opportunities','asia-invite:'||g||':'||a.user_id) on conflict(fingerprint) do nothing;
 invited:=invited+1;
 end loop;
 return jsonb_build_object('invited',invited,'moved',moved);
end $function$;
revoke all on function private.asia_mission_match() from public,anon,authenticated;