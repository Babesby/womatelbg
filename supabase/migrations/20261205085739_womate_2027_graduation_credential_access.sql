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
 where cohort_key=p_cohort and moderation='approved' and entered),'[]'::jsonb)
 );
end $function$;
CREATE OR REPLACE FUNCTION public.canopy_27_my_workspace(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private'
AS $function$
declare
  v_user uuid:=auth.uid();
  v_open_date date;
  v_graduation_date date;
begin
 if v_user is null or not public.canopy_27_member(p_cohort,v_user) then raise exception 'You are not an active member of this cohort'; end if;

 select
   nullif(c.delivery_rules->>'programme_open_date','')::date,
   nullif(c.delivery_rules->>'graduation_date','')::date
 into v_open_date,v_graduation_date
 from public.canopy_programme_cohorts c
 where c.cohort_key=p_cohort;

 return jsonb_build_object(
 'programme_open',case when v_open_date is null then false else current_date>=v_open_date end,
 'schedule',coalesce((select jsonb_build_object(
   'programme_open_date',c.delivery_rules->>'programme_open_date',
   'module_release_dates',coalesce(c.delivery_rules->'module_release_dates','{}'::jsonb),
   'live_sessions',coalesce(c.delivery_rules->'live_sessions','{}'::jsonb),
   'assignment_grace_dates',coalesce(c.delivery_rules->'assignment_grace_dates','{}'::jsonb),
   'speaker_unlock_dates',coalesce(c.delivery_rules->'speaker_unlock_dates','{}'::jsonb),
   'assignment_due_dates',coalesce(c.delivery_rules->'assignment_due_dates','{}'::jsonb),
   'graduation_date',c.delivery_rules->>'graduation_date'
 ) from public.canopy_programme_cohorts c where c.cohort_key=p_cohort),'{}'::jsonb),
 'open_modules',coalesce((select jsonb_agg(x.module_id order by x.module_id)
   from (values('01'),('02'),('03'),('04'),('05')) x(module_id)
   where private.canopy_27_module_open(p_cohort,x.module_id)),'[]'::jsonb),
 'lessons',coalesce((select jsonb_agg(lesson_id order by lesson_id) from public.canopy_2027_lesson_progress where cohort_key=p_cohort and user_id=v_user),'[]'::jsonb),
 'submissions',coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'module_id',s.module_id,'attempt',s.attempt,'status',s.status,'score',s.score,'feedback',s.feedback,'response',s.response,'evidence_url',s.evidence_url,'speaker_url',s.speaker_url,'created_at',s.created_at) order by s.created_at desc)
 from public.canopy_2027_submissions s where s.cohort_key=p_cohort and s.user_id=v_user),'[]'::jsonb),
 'attendance',coalesce((select jsonb_agg(module_id order by module_id) from public.canopy_cohort_live_attendance where cohort_key=p_cohort and user_id=v_user and attended=true),'[]'::jsonb),
 'certificate_approved',coalesce((select eligibility_approved from public.canopy_2027_certificate_reviews where cohort_key=p_cohort and user_id=v_user),false),
 'certificate',coalesce((select jsonb_build_object('title',title,'drive_url',drive_url,'issued_at',issued_at,'credential_code',public.canopy_27_my_credential(p_cohort)->>'code') from public.canopy_certificates where cohort_key=p_cohort and user_id=v_user and public.canopy_27_my_credential(p_cohort) ? 'code' order by issued_at desc limit 1),'null'::jsonb));
end
$function$;
CREATE OR REPLACE FUNCTION public.canopy_27_admin_workspace(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin only'; end if;
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027') then raise exception 'Unsupported cohort'; end if;
 return jsonb_build_object(
 'graduation_requirements',(select jsonb_build_object(
 'lessons',coalesce((delivery_rules->>'certificate_required_lessons')::int,20),
 'approved_assignments',coalesce((delivery_rules->>'certificate_required_assignments')::int,5),
 'attendance',coalesce((delivery_rules->>'certificate_required_live_attendance')::int,5),
 'selection_code',true) from public.canopy_programme_cohorts where cohort_key=p_cohort),
 'members',coalesce((select jsonb_agg(jsonb_build_object('user_id',m.user_id,'status',m.status,'name',p.full_name,'country',p.country) order by p.full_name)
 from public.canopy_cohort_memberships m join public.canopy_profiles p on p.user_id=m.user_id where m.cohort_key=p_cohort),'[]'::jsonb),
 'submissions',coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'user_id',s.user_id,'name',p.full_name,'module_id',s.module_id,'response',s.response,'evidence_url',s.evidence_url,'speaker_url',s.speaker_url,'attempt',s.attempt,'status',s.status,'score',s.score,'feedback',s.feedback,'created_at',s.created_at) order by s.created_at desc)
 from public.canopy_2027_submissions s join public.canopy_profiles p on p.user_id=s.user_id where s.cohort_key=p_cohort),'[]'::jsonb),
 'progress',coalesce((select jsonb_agg(jsonb_build_object('user_id',m.user_id,'name',p.full_name,
 'lessons',(select count(*) from public.canopy_2027_lesson_progress l where l.cohort_key=m.cohort_key and l.user_id=m.user_id),
 'approved_assignments',(select count(distinct module_id) from public.canopy_2027_submissions s where s.cohort_key=m.cohort_key and s.user_id=m.user_id and s.status='approved'),
 'attendance',(select count(*) from public.canopy_cohort_live_attendance a where a.cohort_key=m.cohort_key and a.user_id=m.user_id and a.attended=true),
 'selection_code',private.canopy_27_has_selection_code(m.cohort_key,m.user_id),
 'approved_certificate',coalesce((select eligibility_approved from public.canopy_2027_certificate_reviews c where c.cohort_key=m.cohort_key and c.user_id=m.user_id),false),
 'credential_code',(select v.code from private.womate_2027_credentials v join public.canopy_certificates c on c.id=v.certificate_id where c.cohort_key=m.cohort_key and c.user_id=m.user_id limit 1),
 'certificate_url',(select drive_url from public.canopy_certificates c where c.cohort_key=m.cohort_key and c.user_id=m.user_id order by issued_at desc limit 1)) order by p.full_name)
 from public.canopy_cohort_memberships m join public.canopy_profiles p on p.user_id=m.user_id where m.cohort_key=p_cohort),'[]'::jsonb));
end
$function$;;
