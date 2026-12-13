create table if not exists private.asia_mission_mentors(user_id uuid primary key references auth.users(id),available boolean not null default true,consented_at timestamptz not null default now());
create table if not exists private.asia_mission_mentor_requests(id uuid primary key default gen_random_uuid(),learner_id uuid not null references auth.users(id),mentor_id uuid references auth.users(id),topic text not null,status text not null default 'waiting' check(status in ('waiting','invited','active','closed')),created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create unique index if not exists asia_mission_one_open_mentor_request on private.asia_mission_mentor_requests(learner_id) where status<>'closed';
create table if not exists private.asia_mission_mentor_messages(id uuid primary key default gen_random_uuid(),request_id uuid not null references private.asia_mission_mentor_requests(id),sender_id uuid not null references auth.users(id),body text not null,created_at timestamptz not null default now());
alter table private.asia_mission_mentors enable row level security;
alter table private.asia_mission_mentor_requests enable row level security;
alter table private.asia_mission_mentor_messages enable row level security;
revoke all on private.asia_mission_mentors,private.asia_mission_mentor_requests,private.asia_mission_mentor_messages from public,anon,authenticated;
create or replace function private.asia_mentor_eligible(u uuid) returns boolean language sql stable security definer set search_path=public,private,pg_temp as $$
select exists(select 1 from public.canopy_mission_completions c join public.canopy_mission_groups g on g.id=c.group_id where c.user_id=u and c.status='completed' and g.cohort_key='she-leads-climate-c2-2026') and exists(select 1 from public.canopy_cohort_memberships m where m.user_id=u and m.cohort_key='she-leads-climate-c2-2026' and m.status in ('active','completed'));
$$;
create or replace function private.asia_mentor_match() returns void language plpgsql security definer set search_path=public,private,pg_temp as $$
declare r record; mentor uuid;
begin
 perform pg_advisory_xact_lock(hashtextextended('asia-mission-mentors',0));
 for r in select * from private.asia_mission_mentor_requests where status='waiting' order by created_at loop
 select m.user_id into mentor from private.asia_mission_mentors m where m.available and m.user_id<>r.learner_id and private.asia_mentor_eligible(m.user_id) and not exists(select 1 from private.asia_mission_mentor_requests x where x.mentor_id=m.user_id and x.status in ('invited','active')) order by m.consented_at,random() limit 1;
 if mentor is null then exit; end if;
 update private.asia_mission_mentor_requests set mentor_id=mentor,status='invited',updated_at=now() where id=r.id;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) values(mentor,'mission_mentor','Asia Mission mentorship invitation','A learner has requested guidance. Open Mission mentorship to respond.','/canopy/mission-mentorship','asia-mentor-invite:'||r.id||':'||mentor) on conflict(fingerprint) do nothing;
 end loop;
end $$;
create or replace function public.asia_mission_mentorship(p_action text default 'view',p_request uuid default null,p_text text default null) returns jsonb language plpgsql security definer set search_path=public,private,auth,pg_temp as $$
declare u uuid:=auth.uid(); eligible boolean; learner boolean; r private.asia_mission_mentor_requests%rowtype; admin boolean;
begin
 if u is null then raise exception 'Sign in required'; end if;
 eligible:=private.asia_mentor_eligible(u);
 learner:=coalesce(private.canopy_27_mission_member('she-leads-asia-c1-2027',u),false) and exists(select 1 from public.canopy_mission_group_members m join public.canopy_mission_groups g on g.id=m.group_id where m.user_id=u and m.invitation_status='accepted' and g.cohort_key='she-leads-asia-c1-2027' and g.status='active');
 admin:=coalesce(public.canopy_is_womate_admin(u),false);
 perform pg_advisory_xact_lock(hashtextextended('asia-mission-mentors',0));
 if p_action='volunteer' then
 if not eligible then raise exception 'Verified 2026 Mission completion required'; end if;
 insert into private.asia_mission_mentors(user_id) values(u) on conflict(user_id) do update set available=true,consented_at=now();
 perform private.asia_mentor_match();
 elsif p_action='pause' then
 update private.asia_mission_mentors set available=false where user_id=u;
 elsif p_action='request' then
 if not learner then raise exception 'Active Asia Mission membership required'; end if;
 if length(trim(coalesce(p_text,''))) not between 10 and 1000 then raise exception 'Describe your request in 10–1000 characters'; end if;
 insert into private.asia_mission_mentor_requests(learner_id,topic) values(u,trim(p_text));
 perform private.asia_mentor_match();
 elsif p_action in ('accept','decline','message','close') then
 select * into r from private.asia_mission_mentor_requests where id=p_request for update;
 if r.id is null or (u<>r.learner_id and u is distinct from r.mentor_id and not (admin and p_action='close')) then raise exception 'Request access denied'; end if;
 if p_action in ('accept','decline') then
 if u is distinct from r.mentor_id or not eligible or r.status<>'invited' then raise exception 'Pending mentor invitation required'; end if;
 if p_action='accept' then
 update private.asia_mission_mentor_requests set status='active',updated_at=now() where id=r.id;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint) values(r.learner_id,'mission_mentor','Your Mission mentor is ready','Your mentor accepted. Open Mission mentorship to ask for guidance.','/canopy/mission-mentorship','asia-mentor-ready:'||r.id) on conflict(fingerprint) do nothing;
 else
 update private.asia_mission_mentors set available=false where user_id=u;
 update private.asia_mission_mentor_requests set status='waiting',mentor_id=null,updated_at=now() where id=r.id;
 perform private.asia_mentor_match();
 end if;
 elsif p_action='message' then
 if r.status<>'active' or length(trim(coalesce(p_text,''))) not between 1 and 2000 then raise exception 'Active mentorship and a valid message required'; end if;
 insert into private.asia_mission_mentor_messages(request_id,sender_id,body) values(r.id,u,trim(p_text));
 elsif p_action='close' then
 update private.asia_mission_mentor_requests set status='closed',updated_at=now() where id=r.id;
 perform private.asia_mentor_match();
 end if;
 elsif p_action<>'view' then raise exception 'Unsupported action';
 end if;
 return jsonb_build_object('eligible',eligible,'learner',learner,'admin',admin,'available',coalesce((select available from private.asia_mission_mentors where user_id=u),false),'requests',coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'topic',x.topic,'status',x.status,'role',case when x.learner_id=u then 'learner' when x.mentor_id=u then 'mentor' else 'admin' end,'created_at',x.created_at,'messages',case when x.learner_id=u or x.mentor_id=u then coalesce((select jsonb_agg(jsonb_build_object('id',m.id,'mine',m.sender_id=u,'body',m.body,'created_at',m.created_at) order by m.created_at) from private.asia_mission_mentor_messages m where m.request_id=x.id),'[]'::jsonb) else '[]'::jsonb end) order by x.created_at desc) from private.asia_mission_mentor_requests x where x.learner_id=u or x.mentor_id=u or admin),'[]'::jsonb));
end $$;
revoke all on function private.asia_mentor_eligible(uuid),private.asia_mentor_match() from public,anon,authenticated;
revoke all on function public.asia_mission_mentorship(text,uuid,text) from public,anon;
grant execute on function public.asia_mission_mentorship(text,uuid,text) to authenticated;
