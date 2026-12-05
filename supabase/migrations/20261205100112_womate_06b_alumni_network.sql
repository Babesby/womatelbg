create table private.womate_alumni_directory (
user_id uuid primary key references auth.users(id) on delete cascade,
display_name text not null check (length(display_name) between 2 and 100),
country text not null check (length(country) between 2 and 100),
skills text not null check (length(skills)<=500),
interests text not null check (length(interests)<=500),
visible boolean not null default false,
mentor boolean not null default false,
updated_at timestamptz not null default now());
alter table private.womate_alumni_directory enable row level security;
revoke all on private.womate_alumni_directory from public,anon,authenticated;
create table private.womate_alumni_mentorship (
id uuid primary key default gen_random_uuid(),
requester uuid not null references auth.users(id) on delete cascade,
recipient uuid not null references auth.users(id) on delete cascade,
state text not null default 'pending' check(state in ('pending','accepted','declined','cancelled')),
created_at timestamptz not null default now(),
unique(requester,recipient), check(requester<>recipient));
alter table private.womate_alumni_mentorship enable row level security;
revoke all on private.womate_alumni_mentorship from public,anon,authenticated;
create or replace function public.womate_alumni_network(p_offset integer default 0)
returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare me uuid:=auth.uid();
begin
if me is null or not private.womate_is_verified_graduate(me) then raise exception 'Verified graduates only'; end if;
return jsonb_build_object('profile',coalesce((select to_jsonb(d)-'user_id' from private.womate_alumni_directory d where d.user_id=me),'{}'::jsonb),
'directory',coalesce((select jsonb_agg(to_jsonb(x)) from (select user_id,display_name,country,skills,interests,mentor from private.womate_alumni_directory where visible and user_id<>me and private.womate_is_verified_graduate(user_id) order by display_name,user_id limit 25 offset greatest(0,least(coalesce(p_offset,0),10000))) x),'[]'::jsonb),
'requests',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'incoming',r.recipient=me,'state',r.state,'name',coalesce(d.display_name,'Alumni member'))) from private.womate_alumni_mentorship r left join private.womate_alumni_directory d on d.user_id=case when r.requester=me then r.recipient else r.requester end and d.visible where r.requester=me or r.recipient=me),'[]'::jsonb));
end $$;
create or replace function public.womate_alumni_profile(p_name text,p_country text,p_skills text,p_interests text,p_visible boolean,p_mentor boolean)
returns boolean language plpgsql security definer set search_path to '' as $$
declare me uuid:=auth.uid();
begin
if me is null then raise exception 'Sign in required'; end if;
if p_visible is false then update private.womate_alumni_directory set visible=false,mentor=false,updated_at=now() where user_id=me; update private.womate_alumni_mentorship set state='cancelled' where (requester=me or recipient=me) and state in ('pending','accepted'); return true; end if;
if not private.womate_is_verified_graduate(me) or p_visible is distinct from true then raise exception 'Verified graduates and consent required'; end if;
insert into private.womate_alumni_directory(user_id,display_name,country,skills,interests,visible,mentor) values(me,btrim(p_name),btrim(p_country),btrim(coalesce(p_skills,'')),btrim(coalesce(p_interests,'')),true,coalesce(p_mentor,false))
on conflict(user_id) do update set display_name=excluded.display_name,country=excluded.country,skills=excluded.skills,interests=excluded.interests,visible=true,mentor=excluded.mentor,updated_at=now();
return true;
end $$;
create or replace function public.womate_alumni_request(p_recipient uuid)
returns boolean language plpgsql security definer set search_path to '' as $$
declare me uuid:=auth.uid();
begin
if me is null or not private.womate_is_verified_graduate(me) or not private.womate_is_verified_graduate(p_recipient) or me=p_recipient then raise exception 'Verified graduates only'; end if;
if not exists(select 1 from private.womate_alumni_directory where user_id=me and visible) or not exists(select 1 from private.womate_alumni_directory where user_id=p_recipient and visible and mentor) then raise exception 'Both members must opt in'; end if;
if (select count(*) from private.womate_alumni_mentorship where requester=me and state='pending')>=10 then raise exception 'Pending request limit reached'; end if;
insert into private.womate_alumni_mentorship(requester,recipient) values(me,p_recipient) on conflict do nothing;
return found;
end $$;
create or replace function public.womate_alumni_request_decide(p_id uuid,p_state text)
returns boolean language plpgsql security definer set search_path to '' as $$
declare me uuid:=auth.uid();
begin
if me is null or not private.womate_is_verified_graduate(me) then raise exception 'Verified graduates only'; end if;
update private.womate_alumni_mentorship r set state=p_state where id=p_id and ((recipient=me and state='pending' and p_state in ('accepted','declined') and private.womate_is_verified_graduate(requester) and exists(select 1 from private.womate_alumni_directory where user_id=requester and visible) and exists(select 1 from private.womate_alumni_directory where user_id=me and visible and mentor)) or ((requester=me or recipient=me) and state in ('pending','accepted') and p_state='cancelled'));
return found;
end $$;
revoke execute on function public.womate_alumni_network(integer),public.womate_alumni_profile(text,text,text,text,boolean,boolean),public.womate_alumni_request(uuid),public.womate_alumni_request_decide(uuid,text) from public,anon;
grant execute on function public.womate_alumni_network(integer),public.womate_alumni_profile(text,text,text,text,boolean,boolean),public.womate_alumni_request(uuid),public.womate_alumni_request_decide(uuid,text) to authenticated;
