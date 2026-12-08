create table private.womate_asia_team_applications (
 id uuid primary key default gen_random_uuid(), cohort_key text not null default 'she-leads-asia-c1-2027' check(cohort_key='she-leads-asia-c1-2027'),
 role_key text not null check(role_key in ('coordinators','speakers','fellows','partners')),
 full_name text not null check(length(full_name) between 2 and 120), email text not null check(length(email)<=254), country text not null check(length(country) between 2 and 100), organization text not null check(length(organization)<=180),
 expertise text not null check(length(expertise) between 30 and 3000), availability text not null check(length(availability) between 10 and 1000), profile_url text check(length(profile_url)<=500), module_id text check(module_id in ('01','02','03','04','05')),
 consent_at timestamptz not null default now(), created_at timestamptz not null default now(), status text not null default 'received' check(status in ('received','shortlisted','selected','rejected','accepted','appointed','closed')),
 review_note text not null default '' check(length(review_note)<=2000), reviewed_by uuid, updated_at timestamptz not null default now(), unique(cohort_key,role_key,email)
);
alter table private.womate_asia_team_applications enable row level security;
revoke all on private.womate_asia_team_applications from public,anon,authenticated;
create table private.womate_asia_team_recruitment_settings (role_key text primary key check(role_key in ('coordinators','speakers','fellows','partners')), enabled boolean not null default false, closes_at timestamptz);
alter table private.womate_asia_team_recruitment_settings enable row level security;
revoke all on private.womate_asia_team_recruitment_settings from public,anon,authenticated;
insert into private.womate_asia_team_recruitment_settings(role_key) values ('coordinators'),('speakers'),('fellows'),('partners');
create function public.womate_asia_team_recruitment_state(p_role text) returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce((select jsonb_build_object('open',enabled and (closes_at is null or closes_at>now()),'closes_at',closes_at) from private.womate_asia_team_recruitment_settings where role_key=p_role),'{"open":false}'::jsonb)
$$;
create function public.womate_asia_team_apply(p_role text,p_name text,p_email text,p_country text,p_organization text,p_expertise text,p_availability text,p_profile text,p_module text,p_consent boolean,p_website text) returns jsonb language plpgsql security definer set search_path='' as $$
begin
if auth.uid() is null or not exists(select 1 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null and lower(u.email)=lower(trim(p_email))) then raise exception 'Sign in with your verified application email'; end if;
if coalesce(p_website,'')<>'' or not coalesce(p_consent,false) then raise exception 'Complete the application and privacy consent'; end if;
if not exists(select 1 from private.womate_asia_team_recruitment_settings where role_key=p_role and enabled and (closes_at is null or closes_at>now())) then raise exception 'Recruitment is not currently open'; end if;
if p_email is null or length(p_email)>254 or p_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' or length(trim(coalesce(p_name,''))) not between 2 and 120 or length(trim(coalesce(p_country,''))) not between 2 and 100 or length(trim(coalesce(p_organization,''))) not between 2 and 180 or length(trim(coalesce(p_expertise,''))) not between 30 and 3000 or length(trim(coalesce(p_availability,''))) not between 10 and 1000 or (nullif(trim(coalesce(p_profile,'')),'') is not null and (length(p_profile)>500 or p_profile !~ '^https://[^[:space:]]+$')) then raise exception 'Check required fields and length limits'; end if;
if p_role='coordinators' and (p_module is null or p_module not in ('01','02','03','04','05')) then raise exception 'Choose a module'; end if;
insert into private.womate_asia_team_applications(role_key,full_name,email,country,organization,expertise,availability,profile_url,module_id) values(p_role,trim(p_name),lower(trim(p_email)),trim(p_country),trim(p_organization),trim(p_expertise),trim(p_availability),nullif(trim(coalesce(p_profile,'')),''),nullif(p_module,'')) on conflict(cohort_key,role_key,email) do nothing;
return jsonb_build_object('received',true,'message','Application received or already recorded. WOMATE will contact shortlisted applicants.');
end $$;
create function public.womate_asia_team_admin(p_role text,p_offset integer default 0) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
return jsonb_build_object('settings',(select to_jsonb(s) from private.womate_asia_team_recruitment_settings s where s.role_key=p_role),'applications',coalesce((select jsonb_agg(to_jsonb(q)) from (select * from private.womate_asia_team_applications where cohort_key='she-leads-asia-c1-2027' and role_key=p_role order by created_at desc,id limit 50 offset greatest(coalesce(p_offset,0),0)) q),'[]'::jsonb));
end $$;
create function public.womate_asia_team_settings(p_role text,p_enabled boolean,p_closes timestamptz) returns boolean language plpgsql security definer set search_path='' as $$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
update private.womate_asia_team_recruitment_settings set enabled=coalesce(p_enabled,false),closes_at=p_closes where role_key=p_role;
return found;
end $$;
create function public.womate_asia_team_decide(p_id uuid,p_status text,p_note text) returns boolean language plpgsql security definer set search_path='' as $$
declare old_status text;
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
select status into old_status from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' for update;
if old_status is null or p_status is null or not ((old_status='received' and p_status in ('shortlisted','rejected','closed')) or (old_status='shortlisted' and p_status in ('selected','rejected','closed')) or (old_status='selected' and p_status in ('accepted','closed')) or (old_status='accepted' and p_status in ('appointed','closed'))) then raise exception 'Invalid status transition'; end if;
update private.womate_asia_team_applications set status=p_status,review_note=coalesce(p_note,''),reviewed_by=auth.uid(),updated_at=now() where id=p_id;
return true;
end $$;
revoke execute on function public.womate_asia_team_recruitment_state(text),public.womate_asia_team_apply(text,text,text,text,text,text,text,text,text,boolean,text),public.womate_asia_team_admin(text,integer),public.womate_asia_team_settings(text,boolean,timestamptz),public.womate_asia_team_decide(uuid,text,text) from public,anon,authenticated;
grant execute on function public.womate_asia_team_recruitment_state(text) to anon,authenticated;
grant execute on function public.womate_asia_team_apply(text,text,text,text,text,text,text,text,text,boolean,text),public.womate_asia_team_admin(text,integer),public.womate_asia_team_settings(text,boolean,timestamptz),public.womate_asia_team_decide(uuid,text,text) to authenticated;
