-- Existing placement records were verified as 36 Africa Cohort 2 graduates. Assign the originating cohort, without altering eligibility, review states, or application contents.
alter table public.womate_graduate_placement_interests add column cohort_key text not null default 'she-leads-climate-c2-2026' check (cohort_key in ('she-leads-climate-c2-2026','she-leads-asia-c1-2027','she-leads-climate-c3-2027'));
create index womate_graduate_placement_cohort_idx on public.womate_graduate_placement_interests(cohort_key,created_at desc);
CREATE OR REPLACE FUNCTION public.womate_admin_graduate_placements_for_cohort(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'WOMATE admin only'; end if;
 if p_cohort is null or p_cohort not in ('she-leads-climate-c2-2026','she-leads-asia-c1-2027','she-leads-climate-c3-2027') then raise exception 'Unsupported cohort'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object(
 'user_id',user_id,'full_name',full_name,'email',email,'country',country,
 'skills',skills,'work_areas',work_areas,'placement_types',placement_types,
 'experience',experience,'motivation',motivation,'available_hours',available_hours,
 'availability',availability,'portfolio_url',portfolio_url,'cv_url',cv_url,
 'remote_only',remote_only,'consent_share',consent_share,'state',state,
 'internal_notes',internal_notes,'partner_name',partner_name,'created_at',created_at)
 order by created_at desc) from public.womate_graduate_placement_interests where cohort_key=p_cohort),'[]'::jsonb);
end $function$;

CREATE OR REPLACE FUNCTION public.womate_admin_review_graduate_placement_for_cohort(p_cohort text, p_user uuid, p_state text, p_notes text, p_partner text DEFAULT NULL::text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'WOMATE admin only'; end if;
 if p_cohort is null or p_cohort not in ('she-leads-climate-c2-2026','she-leads-asia-c1-2027','she-leads-climate-c3-2027') then raise exception 'Unsupported cohort'; end if;
 if p_state not in ('submitted','shortlisted','matched','placed','closed')
 or length(coalesce(p_notes,''))>2000 or length(coalesce(p_partner,''))>160 then
 raise exception 'Invalid review details'; end if;
 update public.womate_graduate_placement_interests
 set state=p_state,internal_notes=coalesce(p_notes,''),
 partner_name=nullif(btrim(p_partner),''),updated_at=now()
 where user_id=p_user and cohort_key=p_cohort;
 return found;
end $function$;

CREATE OR REPLACE FUNCTION public.womate_admin_graduate_placements()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'WOMATE admin only'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object(
 'user_id',user_id,'full_name',full_name,'email',email,'country',country,
 'skills',skills,'work_areas',work_areas,'placement_types',placement_types,
 'experience',experience,'motivation',motivation,'available_hours',available_hours,
 'availability',availability,'portfolio_url',portfolio_url,'cv_url',cv_url,
 'remote_only',remote_only,'consent_share',consent_share,'state',state,
 'internal_notes',internal_notes,'partner_name',partner_name,'created_at',created_at)
 order by created_at desc) from public.womate_graduate_placement_interests where cohort_key='she-leads-climate-c2-2026'),'[]'::jsonb);
end $function$;

CREATE OR REPLACE FUNCTION public.womate_admin_review_graduate_placement(p_user uuid, p_state text, p_notes text, p_partner text DEFAULT NULL::text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'WOMATE admin only'; end if;
 if p_state not in ('submitted','shortlisted','matched','placed','closed')
 or length(coalesce(p_notes,''))>2000 or length(coalesce(p_partner,''))>160 then
 raise exception 'Invalid review details'; end if;
 update public.womate_graduate_placement_interests
 set state=p_state,internal_notes=coalesce(p_notes,''),
 partner_name=nullif(btrim(p_partner),''),updated_at=now()
 where user_id=p_user and cohort_key='she-leads-climate-c2-2026';
 return found;
end $function$;

CREATE OR REPLACE FUNCTION public.womate_apply_graduate_placement(p_name text, p_country text, p_skills text[], p_areas text[], p_types text[], p_experience text, p_motivation text, p_hours integer, p_availability text, p_portfolio text, p_cv text, p_remote boolean, p_consent boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare me uuid:=auth.uid(); addr text; source_cohort text;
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
 select cohort_key into source_cohort from public.womate_graduate_placement_interests where user_id=me;
 if source_cohort is null then
  select c.cohort_key into source_cohort from public.canopy_certificates c
   join private.womate_2027_credentials v on v.certificate_id=c.id
   join public.canopy_2027_certificate_reviews r on r.cohort_key=c.cohort_key and r.user_id=c.user_id
   join public.canopy_programme_cohorts pc on pc.cohort_key=c.cohort_key
   join public.canopy_cohort_memberships m on m.cohort_key=c.cohort_key and m.user_id=c.user_id
  where c.user_id=me and c.cohort_key in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027') and pc.cohort_year=2027
   and m.status='active' and r.eligibility_approved is true and v.revoked_at is null and (now() at time zone 'UTC')::date >= (pc.delivery_rules->>'graduation_date')::date
  order by c.issued_at desc,c.cohort_key limit 1;
  source_cohort:=coalesce(source_cohort,'she-leads-climate-c2-2026');
 end if;
 
 insert into public.womate_graduate_placement_interests
 (cohort_key,user_id,full_name,email,country,skills,work_areas,placement_types,experience,motivation,
  available_hours,availability,portfolio_url,cv_url,remote_only,consent_share)
 values(source_cohort,me,btrim(p_name),addr,btrim(p_country),coalesce(p_skills,'{}'),coalesce(p_areas,'{}'),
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

CREATE OR REPLACE FUNCTION public.canopy_admin_c2_simple_candidates()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
DECLARE v_data jsonb;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.canopy_profiles p WHERE p.user_id=auth.uid() AND p.role='admin')
  THEN RAISE EXCEPTION 'Admin access required'; END IF;

  SELECT COALESCE(jsonb_agg(jsonb_build_object('user_id',q.user_id,'full_name',q.full_name,'email',q.email,'country',q.country) ORDER BY q.full_name),'[]'::jsonb)
  INTO v_data
  FROM (
    SELECT DISTINCT e.user_id,p.full_name::text AS full_name,u.email::text AS email,p.country::text AS country
    FROM public.canopy_enrollments e
    JOIN public.canopy_profiles p ON p.user_id=e.user_id AND p.role='learner'
    JOIN auth.users u ON u.id=e.user_id
    WHERE e.status='active'
      AND e.course_slug='she-leads'
      AND NOT EXISTS (SELECT 1 FROM public.canopy_lesson_progress lp WHERE lp.user_id=e.user_id)
      AND NOT EXISTS (SELECT 1 FROM public.canopy_live_attendance la WHERE la.user_id=e.user_id AND la.attended=true)
      AND NOT EXISTS (SELECT 1 FROM public.canopy_assignment_submissions s WHERE s.user_id=e.user_id)
      AND NOT EXISTS (SELECT 1 FROM public.canopy_certificates c WHERE c.user_id=e.user_id)
      AND NOT EXISTS (SELECT 1 FROM public.canopy_graduation_2026_approvals g WHERE g.user_id=e.user_id AND g.graduated)
      -- Admin reminders, complaints and other action rows are not evidence of learner activity.
      -- They must not hide otherwise inactive learners from the administrator's review list.
      AND NOT EXISTS (SELECT 1 FROM public.canopy_mission_group_members m WHERE m.user_id=e.user_id)
      AND NOT EXISTS (SELECT 1 FROM public.canopy_cohort_memberships m WHERE m.user_id=e.user_id AND m.cohort_key<>'she-leads-climate-c2-2026')
      AND NOT EXISTS (SELECT 1 FROM public.canopy_cohort_staff_assignments a WHERE a.user_id=e.user_id)
      AND NOT EXISTS (SELECT 1 FROM public.canopy_c2_inactivity_cases x WHERE x.user_id=e.user_id AND x.status IN ('withdrawn','appealed','retained','purge_eligible'))
  ) q;

  RETURN v_data;
END;
$function$;

CREATE OR REPLACE FUNCTION public.canopy_admin_c2_status_index()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
DECLARE v_result jsonb;
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.canopy_profiles p WHERE p.user_id=auth.uid() AND p.role='admin')
 THEN RAISE EXCEPTION 'Admin required'; END IF;
 SELECT coalesce(jsonb_agg(row_to_json(t)),'[]'::jsonb) INTO v_result FROM (
  SELECT c.user_id,'unenrolled'::text AS status,p.full_name::text AS full_name,
         u.email::text AS email,c.purge_after AS action_at,p.country::text AS country
  FROM public.canopy_c2_inactivity_cases c
  JOIN auth.users u ON u.id=c.user_id
  LEFT JOIN public.canopy_profiles p ON p.user_id=c.user_id
  WHERE c.status='withdrawn'
  UNION ALL
  SELECT d.user_id,'deleted'::text,d.full_name,d.email,d.deleted_at,null::text AS country
  FROM public.canopy_c2_deleted_identities d
  WHERE NOT EXISTS(SELECT 1 FROM auth.users u WHERE u.id=d.user_id)
 ) t;
 RETURN v_result;
END $function$;
-- Role-specific internal review shortlist. No placement state, staff permission, appointment or email is changed.
create table private.womate_recruitment_shortlist (
 user_id uuid not null references public.womate_graduate_placement_interests(user_id) on delete cascade,
 source_cohort text not null check(source_cohort in ('she-leads-climate-c2-2026','she-leads-asia-c1-2027','she-leads-climate-c3-2027')),
 role_key text not null check(role_key in ('asia-coordinator','africa-coordinator','social-media','circle-community','channel-manager','linkedin-intern')),
 created_by uuid references auth.users(id) on delete set null,
 created_at timestamptz not null default now(),
 primary key(user_id,role_key)
);
alter table private.womate_recruitment_shortlist enable row level security;
revoke all on private.womate_recruitment_shortlist from public,anon,authenticated;
create or replace function public.womate_admin_recruitment_shortlist()
returns jsonb language plpgsql stable security definer set search_path to '' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'WOMATE admin only' using errcode='42501'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('user_id',s.user_id,'source_cohort',s.source_cohort,'role_key',s.role_key,'created_at',s.created_at) order by s.created_at desc) from private.womate_recruitment_shortlist s join public.womate_graduate_placement_interests p on p.user_id=s.user_id and p.cohort_key=s.source_cohort),'[]'::jsonb);
end $$;
create or replace function public.womate_admin_set_recruitment_shortlist(p_user uuid,p_source_cohort text,p_role text,p_selected boolean)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'WOMATE admin only' using errcode='42501'; end if;
 if p_source_cohort is null or p_source_cohort not in ('she-leads-climate-c2-2026','she-leads-asia-c1-2027','she-leads-climate-c3-2027') or p_role is null or p_role not in ('asia-coordinator','africa-coordinator','social-media','circle-community','channel-manager','linkedin-intern') or p_selected is null then raise exception 'Invalid shortlist'; end if;
 if p_selected then
  if not exists(select 1 from public.womate_graduate_placement_interests p where p.user_id=p_user and p.cohort_key=p_source_cohort and p.consent_share is true and p.state not in ('closed','placed')) then raise exception 'Applicant unavailable in the selected source cohort'; end if;
  insert into private.womate_recruitment_shortlist(user_id,source_cohort,role_key,created_by) values(p_user,p_source_cohort,p_role,auth.uid()) on conflict(user_id,role_key) do nothing;
 else
  delete from private.womate_recruitment_shortlist where user_id=p_user and source_cohort=p_source_cohort and role_key=p_role;
 end if;
 return true;
end $$;
revoke all on function public.womate_admin_graduate_placements_for_cohort(text),public.womate_admin_review_graduate_placement_for_cohort(text,uuid,text,text,text),public.womate_admin_recruitment_shortlist(),public.womate_admin_set_recruitment_shortlist(uuid,text,text,boolean) from public,anon,authenticated;
grant execute on function public.womate_admin_graduate_placements_for_cohort(text),public.womate_admin_review_graduate_placement_for_cohort(text,uuid,text,text,text),public.womate_admin_recruitment_shortlist(),public.womate_admin_set_recruitment_shortlist(uuid,text,text,boolean) to authenticated;

