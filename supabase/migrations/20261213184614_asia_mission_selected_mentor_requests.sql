CREATE OR REPLACE FUNCTION public.asia_mission_mentorship(p_action text DEFAULT 'view'::text, p_request uuid DEFAULT NULL::uuid, p_text text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'private', 'auth', 'pg_temp'
AS $function$
declare u uuid:=auth.uid(); eligible boolean; learner boolean; r private.asia_mission_mentor_requests%rowtype; admin boolean; new_request uuid;
begin
 if u is null then raise exception 'Sign in required'; end if;
 eligible:=private.asia_mentor_eligible(u);
 learner:=coalesce(private.canopy_27_mission_member('she-leads-asia-c1-2027',u),false) and exists(select 1 from public.canopy_mission_group_members m join public.canopy_mission_groups g on g.id=m.group_id where m.user_id=u and m.invitation_status='accepted' and g.cohort_key='she-leads-asia-c1-2027' and g.status='active');
 admin:=coalesce(public.canopy_is_womate_admin(u),false);
 perform pg_advisory_xact_lock(hashtextextended('asia-mission-mentors',0));
 if p_action='volunteer' then
 if not eligible then raise exception 'Verified 2026 Mission completion required'; end if;
 insert into private.asia_mission_mentors(user_id) values(u) on conflict(user_id) do update set available=true,consented_at=now();
 elsif p_action='pause' then
 update private.asia_mission_mentors set available=false where user_id=u;
 elsif p_action='request' then
 if not learner then raise exception 'Active Asia Mission membership required'; end if;
 if length(trim(coalesce(p_text,''))) not between 10 and 1000 then raise exception 'Describe your request in 10–1000 characters'; end if;
 if p_request is null or p_request=u or not exists(select 1 from private.asia_mission_mentors m where m.user_id=p_request and m.available and private.asia_mentor_eligible(m.user_id) and not exists(select 1 from private.asia_mission_mentor_requests x where x.mentor_id=m.user_id and x.status in ('invited','active'))) then raise exception 'This mentor is no longer available'; end if;
 insert into private.asia_mission_mentor_requests(learner_id,mentor_id,topic,status) values(u,p_request,trim(p_text),'invited') returning id into new_request;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) values(p_request,'mission_mentor','Asia Mission mentorship request','A learner has selected you for guidance. Accept or decline in Missions.','/canopy/opportunities','asia-mentor-invite:'||new_request) on conflict(fingerprint) do nothing;
 elsif p_action in ('accept','decline','message','close') then
 select * into r from private.asia_mission_mentor_requests where id=p_request for update;
 if r.id is null or (u<>r.learner_id and u is distinct from r.mentor_id and not (admin and p_action='close')) then raise exception 'Request access denied'; end if;
 if p_action in ('accept','decline') then
 if u is distinct from r.mentor_id or not eligible or r.status<>'invited' then raise exception 'Pending mentor invitation required'; end if;
 if p_action='accept' then
 update private.asia_mission_mentor_requests set status='active',updated_at=now() where id=r.id;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) values(r.learner_id,'mission_mentor','Your Mission mentor is ready','Your mentor accepted. Open Mission mentorship to ask for guidance.','/canopy/opportunities','asia-mentor-ready:'||r.id) on conflict(fingerprint) do nothing;
 else
 update private.asia_mission_mentor_requests set status='closed',updated_at=now() where id=r.id;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) values(r.learner_id,'mission_mentor','Mentorship request declined','You can choose another available mentor in Missions.','/canopy/opportunities','asia-mentor-declined:'||r.id) on conflict(fingerprint) do nothing;
 end if;
 elsif p_action='message' then
 if r.status<>'active' or length(trim(coalesce(p_text,''))) not between 1 and 2000 then raise exception 'Active mentorship and a valid message required'; end if;
 insert into private.asia_mission_mentor_messages(request_id,sender_id,body) values(r.id,u,trim(p_text));
 elsif p_action='close' then
 update private.asia_mission_mentor_requests set status='closed',updated_at=now() where id=r.id;
 end if;
 elsif p_action<>'view' then raise exception 'Unsupported action';
 end if;
 return jsonb_build_object('eligible',eligible,'learner',learner,'admin',admin,'mentors',case when learner then coalesce((select jsonb_agg(jsonb_build_object('id',m.user_id,'name',p.full_name,'country',p.country,'headline',t.headline) order by p.full_name) from private.asia_mission_mentors m join public.canopy_profiles p on p.user_id=m.user_id left join public.canopy_talent_settings t on t.user_id=m.user_id where m.available and m.user_id<>u and private.asia_mentor_eligible(m.user_id) and not exists(select 1 from private.asia_mission_mentor_requests x where x.mentor_id=m.user_id and x.status in ('invited','active'))),'[]'::jsonb) else '[]'::jsonb end,'available',coalesce((select available from private.asia_mission_mentors where user_id=u),false),'requests',coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'topic',x.topic,'partner',case when x.learner_id=u then (select p.full_name from public.canopy_profiles p where p.user_id=x.mentor_id) when x.mentor_id=u then (select p.full_name from public.canopy_profiles p where p.user_id=x.learner_id) else null end,'status',x.status,'role',case when x.learner_id=u then 'learner' when x.mentor_id=u then 'mentor' else 'admin' end,'created_at',x.created_at,'messages',case when x.learner_id=u or x.mentor_id=u then coalesce((select jsonb_agg(jsonb_build_object('id',m.id,'mine',m.sender_id=u,'body',m.body,'created_at',m.created_at) order by m.created_at) from private.asia_mission_mentor_messages m where m.request_id=x.id),'[]'::jsonb) else '[]'::jsonb end) order by x.created_at desc) from private.asia_mission_mentor_requests x where x.learner_id=u or x.mentor_id=u or admin),'[]'::jsonb));
end $function$;
update public.canopy_notifications set link='/canopy/opportunities' where type='mission_mentor' and link='/canopy/mission-mentorship';
