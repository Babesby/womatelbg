CREATE OR REPLACE FUNCTION public.womate_admin_alumni_checkins()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  output jsonb;
begin
  if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then
    raise exception 'WOMATE admin access required';
  end if;

  with graduates as (
    select user_id from public.womate_c2_graduation_release
    union
    select user_id from public.canopy_certificates
      where course_slug='she-leads' and cohort_name='Cohort 2 · 2026'
    union
    select user_id from public.canopy_graduation_2026_approvals
      where graduated=true
    union
    select user_id from public.canopy_certificates where private.womate_is_verified_graduate(user_id)
  ),
  latest as (
    select distinct on (a.user_id)
      a.user_id,a.id,a.period,a.achievements,a.reflection,a.proof_url,a.share_story,
      a.submitted_at,a.updated_at
    from public.womate_alumni_checkins a
    order by a.user_id,a.submitted_at desc,a.updated_at desc
  ),
  rows as (
    select
      g.user_id,
      array(select distinct c.cohort_key from public.canopy_certificates c where c.user_id=g.user_id and c.cohort_key is not null) as cohorts,
      coalesce(p.full_name,'Graduate') as full_name,
      coalesce(p.country,'') as country,
      u.email,
      l.id as checkin_id,
      l.period,
      l.achievements,
      l.reflection,
      l.proof_url,
      l.share_story,
      l.submitted_at,
      l.updated_at,
      (l.id is not null) as checked_in
    from graduates g
    left join public.canopy_profiles p on p.user_id=g.user_id
    left join auth.users u on u.id=g.user_id
    left join latest l on l.user_id=g.user_id
  )
  select jsonb_build_object(
    'as_of',now(),
    'total_graduates',(select count(*) from graduates),
    'checked_in',(select count(*) from rows where checked_in),
    'not_checked_in',(select count(*) from rows where not checked_in),
    'story_opt_in',(select count(*) from rows where share_story=true),
    'periods',coalesce((
      select jsonb_agg(x.period order by x.period desc)
      from (select distinct period from public.womate_alumni_checkins where period is not null) x
    ),'[]'::jsonb),
    'rows',coalesce((
      select jsonb_agg(to_jsonb(r) order by r.checked_in desc,r.submitted_at desc nulls last,r.full_name)
      from rows r
    ),'[]'::jsonb)
  ) into output;

  return output;
end;
$function$;
CREATE OR REPLACE FUNCTION public.canopy_27_graduation_view(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare me uuid:=auth.uid(); approved boolean; cert_url text; released date; rules jsonb; credential jsonb; entered boolean;
begin
 if me is null or not public.canopy_27_member(p_cohort,me) then raise exception 'Cohort access required'; end if;
 select delivery_rules into rules from public.canopy_programme_cohorts where cohort_key=p_cohort and cohort_year=2027;
 if rules is null then raise exception 'Invalid 2027 cohort'; end if;
 released:=(rules->>'graduation_date')::date;
 select eligibility_approved into approved from public.canopy_2027_certificate_reviews
 where cohort_key=p_cohort and user_id=me;
 select c.drive_url into cert_url from public.canopy_certificates c where c.cohort_key=p_cohort and c.user_id=me order by issued_at desc limit 1;
 credential:=public.canopy_27_my_credential(p_cohort);
 entered:=coalesce(approved,false) and cert_url is not null and credential ? 'code' and (now() at time zone 'UTC')::date>=released;
 return jsonb_build_object(
 'graduation_date',released,'approved',coalesce(approved,false),
 'can_enter',coalesce(entered,false),'credential_code',credential->>'code','requirements',jsonb_build_object('lessons',coalesce((rules->>'certificate_required_lessons')::int,20),'assignments',coalesce((rules->>'certificate_required_assignments')::int,5),'attendance',coalesce((rules->>'certificate_required_live_attendance')::int,5)),
 'certificate_url',case when entered then cert_url end,
 'reflections',coalesce((select jsonb_agg(jsonb_build_object('display_name',display_name,'reflection',reflection,'created_at',created_at) order by created_at desc)
 from public.canopy_graduation_2027_reflections
 where cohort_key=p_cohort and moderation='approved' and publication_consent and entered),'[]'::jsonb)
 );
end $function$;
CREATE OR REPLACE FUNCTION public.womate_my_graduate_placement_opportunity()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare me uuid:=auth.uid(); existing public.womate_graduate_placement_interests%rowtype;
begin
 if me is null then raise exception 'Sign in to Canopy'; end if;
 if not private.womate_is_verified_graduate(me) then
   return jsonb_build_object('eligible',false,'applied',false);
 end if;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint)
 values(me,'graduate_opportunity','Graduate opportunities · Remote internships & volunteering',
 'WOMATE is building a graduate talent pool for partner-hosted remote projects. Placements depend on regional partner availability, host needs and selection.',
 '/canopy/graduate-opportunities','womate-graduate-opportunities-2026-v1:'||me::text)
 on conflict(fingerprint) do nothing;
 select * into existing from public.womate_graduate_placement_interests where user_id=me;
 return jsonb_build_object('eligible',true,'applied',found,
  'state',case when found then existing.state else null end,
  'last_updated',case when found then existing.updated_at else null end);
end $function$;
CREATE OR REPLACE FUNCTION public.womate_apply_graduate_placement(p_name text, p_country text, p_skills text[], p_areas text[], p_types text[], p_experience text, p_motivation text, p_hours integer, p_availability text, p_portfolio text, p_cv text, p_remote boolean, p_consent boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare me uuid:=auth.uid(); addr text;
begin
 if me is null or not private.womate_is_verified_graduate(me) then raise exception 'Verified graduates only'; end if;
 select email into addr from auth.users where id=me;
 if length(btrim(coalesce(p_name,''))) not between 2 and 160
 or length(btrim(coalesce(p_country,''))) not between 2 and 100
 or length(btrim(coalesce(p_experience,''))) > 2500
 or length(btrim(coalesce(p_motivation,''))) not between 40 and 2500
 or p_hours is null or p_hours not between 1 and 40
 or length(btrim(coalesce(p_availability,''))) not between 3 and 120
 or cardinality(coalesce(p_skills,'{}'))>12 or cardinality(coalesce(p_areas,'{}')) not between 1 and 8
 or cardinality(coalesce(p_types,'{}')) not between 1 and 3 then
   raise exception 'Please complete all required placement fields';
 end if;
 if p_portfolio is not null and btrim(p_portfolio)<>'' and
    (length(p_portfolio)>600 or p_portfolio !~* '^https://[^[:space:]]+$') then raise exception 'Portfolio URL must be HTTPS'; end if;
 if p_cv is not null and btrim(p_cv)<>'' and
    (length(p_cv)>600 or p_cv !~* '^https://[^[:space:]]+$') then raise exception 'CV URL must be HTTPS'; end if;
 if p_consent is distinct from true then raise exception 'Consent required before WOMATE can share a curated profile'; end if;
 insert into public.womate_graduate_placement_interests
 (user_id,full_name,email,country,skills,work_areas,placement_types,experience,motivation,
  available_hours,availability,portfolio_url,cv_url,remote_only,consent_share)
 values(me,btrim(p_name),addr,btrim(p_country),coalesce(p_skills,'{}'),coalesce(p_areas,'{}'),
  coalesce(p_types,'{}'),btrim(coalesce(p_experience,'')),btrim(p_motivation),
  p_hours,btrim(p_availability),nullif(btrim(p_portfolio),''),
  nullif(btrim(p_cv),''),p_remote,p_consent)
 on conflict(user_id) do update set
 full_name=excluded.full_name,country=excluded.country,skills=excluded.skills,
 work_areas=excluded.work_areas,placement_types=excluded.placement_types,
 experience=excluded.experience,motivation=excluded.motivation,
 available_hours=excluded.available_hours,availability=excluded.availability,
 portfolio_url=excluded.portfolio_url,cv_url=excluded.cv_url,remote_only=excluded.remote_only,
 consent_share=excluded.consent_share,updated_at=now()
 where public.womate_graduate_placement_interests.state in ('submitted','shortlisted');
 if not found then raise exception 'Placement already in progress; contact WOMATE for changes'; end if;
 return jsonb_build_object('ok',true,'state','submitted');
end $function$;
create table private.womate_alumni_opportunities (
id uuid primary key default gen_random_uuid(),
title text not null check(length(title) between 3 and 160),
host text not null check(length(host) between 2 and 160),
region text not null check(region in ('asia','africa','global')),
description text not null check(length(description) between 10 and 2000),
active boolean not null default false,
created_at timestamptz not null default now());
alter table private.womate_alumni_opportunities enable row level security;
revoke all on private.womate_alumni_opportunities from public,anon,authenticated;
create or replace function public.womate_alumni_opportunities()
returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare me uuid:=auth.uid(); 
begin
if me is null or not private.womate_is_verified_graduate(me) then raise exception 'Verified graduates only'; end if;
return coalesce((select jsonb_agg(to_jsonb(o) order by o.created_at desc) from private.womate_alumni_opportunities o where o.active and (o.region='global' or (o.region='africa' and (private.womate_is_c2_graduate() or exists(select 1 from public.canopy_certificates c where c.user_id=me and c.cohort_key='she-leads-climate-c3-2027' and public.canopy_27_my_credential(c.cohort_key) ? 'code'))) or (o.region='asia' and exists(select 1 from public.canopy_certificates c where c.user_id=me and c.cohort_key='she-leads-asia-c1-2027' and public.canopy_27_my_credential(c.cohort_key) ? 'code')))),'[]'::jsonb);
end $$;
create or replace function public.womate_admin_alumni_operations()
returns jsonb language plpgsql stable security definer set search_path to '' as $$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin only'; end if;
return jsonb_build_object('opportunities',coalesce((select jsonb_agg(to_jsonb(o) order by created_at desc) from private.womate_alumni_opportunities o),'[]'::jsonb),
'mentorship',coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'requester',a.display_name,'recipient',b.display_name,'state',r.state,'created_at',r.created_at) order by r.created_at desc) from private.womate_alumni_mentorship r left join private.womate_alumni_directory a on a.user_id=r.requester left join private.womate_alumni_directory b on b.user_id=r.recipient),'[]'::jsonb),
'outcomes',coalesce((select jsonb_object_agg(achievement,total) from (select a.achievement,count(distinct c.user_id) total from public.womate_alumni_checkins c cross join lateral unnest(c.achievements) a(achievement) where private.womate_is_verified_graduate(c.user_id) group by a.achievement) x),'{}'::jsonb));
end $$;
create or replace function public.womate_admin_save_alumni_opportunity(p_id uuid,p_title text,p_host text,p_region text,p_description text,p_active boolean)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin only'; end if;
if p_id is null then insert into private.womate_alumni_opportunities(title,host,region,description,active) values(btrim(p_title),btrim(p_host),p_region,btrim(p_description),coalesce(p_active,false)); return true; end if;
update private.womate_alumni_opportunities set title=btrim(p_title),host=btrim(p_host),region=p_region,description=btrim(p_description),active=coalesce(p_active,false) where id=p_id;
return found;
end $$;
create or replace function public.womate_admin_cancel_mentorship(p_id uuid)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin only'; end if;
update private.womate_alumni_mentorship set state='cancelled' where id=p_id and state in ('pending','accepted'); return found;
end $$;
revoke execute on function public.womate_alumni_opportunities(),public.womate_admin_alumni_operations(),public.womate_admin_save_alumni_opportunity(uuid,text,text,text,text,boolean),public.womate_admin_cancel_mentorship(uuid) from public,anon;
grant execute on function public.womate_alumni_opportunities(),public.womate_admin_alumni_operations(),public.womate_admin_save_alumni_opportunity(uuid,text,text,text,text,boolean),public.womate_admin_cancel_mentorship(uuid) to authenticated;

