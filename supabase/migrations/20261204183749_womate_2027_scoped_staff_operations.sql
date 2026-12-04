CREATE OR REPLACE FUNCTION private.womate_27_staff_can(p_cohort text,p_module text,p_action text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT auth.uid() IS NOT NULL AND p_cohort IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') AND (public.canopy_is_womate_admin(auth.uid()) OR EXISTS (SELECT 1 FROM public.canopy_cohort_staff_assignments s WHERE s.user_id=auth.uid() AND s.cohort_key=p_cohort AND s.status='active' AND (s.staff_role IN ('programme_lead','programme_operations') OR (p_action='read' AND s.staff_role IN ('programme_coordinator','mentor_lead','speaker_manager') AND (s.staff_role='speaker_manager' OR regexp_replace(s.module_id,'^module-','') IN ('01','02','03','04','05')) AND (p_module IS NULL OR s.staff_role='speaker_manager' OR regexp_replace(s.module_id,'^module-','')=p_module)) OR (p_action='publish' AND s.staff_role='speaker_manager'))));
$$;
REVOKE ALL ON FUNCTION private.womate_27_staff_can(text,text,text) FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.canopy_27_admin_publish_module_schedule(p_cohort text, p_module text, p_live timestamp with time zone, p_speaker_unlock timestamp with time zone, p_due timestamp with time zone, p_speaker_name text, p_speaker_role text, p_live_url text, p_poster text DEFAULT NULL::text, p_grace timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare rules jsonb; release_at date; graduation date;
begin
 if not coalesce(private.womate_27_staff_can(p_cohort,p_module,'publish'),false) then raise exception 'Cohort schedule permission required'; end if;
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027')
 or p_module not in ('01','02','03','04','05') then raise exception 'Unsupported cohort or module'; end if;
 select delivery_rules into rules from public.canopy_programme_cohorts where cohort_key=p_cohort and cohort_year=2027 for update;
 if rules is null then raise exception 'Cohort not configured'; end if;
 release_at:=nullif(rules->'module_release_dates'->>p_module,'')::date;
 graduation:=nullif(rules->>'graduation_date','')::date;
 if release_at is null or graduation is null then raise exception 'Module schedule is not configured'; end if;
 if p_live is null or p_speaker_unlock is null or p_due is null
 or p_live::date<release_at or p_due<p_speaker_unlock or p_speaker_unlock<p_live
 or p_due::date>graduation+interval '7 days'
 or (p_grace is not null and (p_grace<p_due or p_grace::date>graduation+interval '14 days')) then
   raise exception 'Live session, speaker release, deadline or optional grace is inconsistent with published module dates'; end if;
 if length(btrim(coalesce(p_speaker_name,''))) not between 2 and 160 or
 length(btrim(coalesce(p_speaker_role,'')))>240 then raise exception 'Speaker name is required'; end if;
 if p_live_url is null or p_live_url !~* '^https://[^[:space:]]+$' or length(p_live_url)>1000 then raise exception 'Provide an HTTPS live-session URL'; end if;
 if nullif(p_poster,'') is not null and (p_poster !~* '^https://[^[:space:]]+$' or length(p_poster)>1000) then raise exception 'Speaker artwork must be an HTTPS image URL'; end if;
 rules:=jsonb_set(rules,array['live_sessions',p_module],
 jsonb_build_object('module_id',p_module,'starts_at',to_char(p_live at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"'),
 'speaker_name',btrim(p_speaker_name),'speaker_role',btrim(coalesce(p_speaker_role,'')),
 'url',btrim(p_live_url),'poster',nullif(btrim(coalesce(p_poster,'')),'')),true);
 rules:=jsonb_set(rules,array['speaker_unlock_dates',p_module],to_jsonb(to_char(p_speaker_unlock at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"')),true);
 rules:=jsonb_set(rules,array['assignment_due_dates',p_module],to_jsonb(to_char(p_due at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"')),true);
 if p_grace is not null then
   rules:=jsonb_set(rules,array['assignment_grace_dates',p_module],to_jsonb(to_char(p_grace at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"')),true);
 else
   rules:=rules #- array['assignment_grace_dates',p_module];
 end if;
 update public.canopy_programme_cohorts set delivery_rules=rules where cohort_key=p_cohort;
 return true;
end $function$
;
CREATE OR REPLACE FUNCTION public.canopy_27_module_schedule(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare rules jsonb;
begin
 if auth.uid() is null or
 (not public.canopy_is_womate_admin(auth.uid()) and not public.canopy_27_member(p_cohort,auth.uid()) and not coalesce(private.womate_27_staff_can(p_cohort,null,'read'),false)) then
 raise exception 'Cohort membership or WOMATE admin access required'; end if;
 select delivery_rules into rules from public.canopy_programme_cohorts where cohort_key=p_cohort and cohort_year=2027;
 if rules is null then raise exception 'Not a 2027 cohort'; end if;
 return jsonb_build_object('module_release_dates',coalesce(rules->'module_release_dates','{}'::jsonb),
 'live_sessions',coalesce(rules->'live_sessions','{}'::jsonb),
 'speaker_unlock_dates',coalesce(rules->'speaker_unlock_dates','{}'::jsonb),
 'assignment_due_dates',coalesce(rules->'assignment_due_dates','{}'::jsonb),
 'assignment_grace_dates',coalesce(rules->'assignment_grace_dates','{}'::jsonb));
end $function$
;
CREATE OR REPLACE FUNCTION public.womate_2027_staff_dashboard(p_cohort text) RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
DECLARE wide boolean; modules text[];
BEGIN
 IF NOT coalesce(private.womate_27_staff_can(p_cohort,null,'read'),false) THEN RAISE EXCEPTION 'Access denied'; END IF;
 wide:=public.canopy_is_womate_admin(auth.uid()) OR EXISTS (SELECT 1 FROM public.canopy_cohort_staff_assignments WHERE user_id=auth.uid() AND cohort_key=p_cohort AND status='active' AND staff_role IN ('programme_lead','programme_operations'));
 SELECT coalesce(array_agg(DISTINCT regexp_replace(module_id,'^module-','')),'{}'::text[]) INTO modules FROM public.canopy_cohort_staff_assignments WHERE user_id=auth.uid() AND cohort_key=p_cohort AND status='active' AND staff_role IN ('programme_coordinator','mentor_lead') AND regexp_replace(module_id,'^module-','') IN ('01','02','03','04','05');
 RETURN jsonb_build_object('cohort_key',p_cohort,'modules',CASE WHEN wide THEN to_jsonb(ARRAY['01','02','03','04','05']) ELSE to_jsonb(modules) END,
 'can_publish',coalesce(private.womate_27_staff_can(p_cohort,null,'publish'),false),
 'active_learners',CASE WHEN wide THEN (SELECT count(*) FROM public.canopy_cohort_memberships WHERE cohort_key=p_cohort AND status='active') ELSE NULL END,
 'submission_counts',coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT s.module_id,s.status,count(*) AS total FROM public.canopy_2027_submissions s JOIN public.canopy_cohort_memberships m ON m.user_id=s.user_id AND m.cohort_key=s.cohort_key AND m.status='active' WHERE s.cohort_key=p_cohort AND (wide OR s.module_id=ANY(modules)) GROUP BY s.module_id,s.status) t),'[]'::jsonb),
 'learners',coalesce((SELECT jsonb_agg(jsonb_build_object('name',p.full_name,'country',p.country,'module_id',l.module_id,'completed_lessons',l.total) ORDER BY p.full_name,l.module_id) FROM (SELECT user_id,split_part(lesson_id,'.',1) AS module_id,count(*) AS total FROM public.canopy_2027_lesson_progress WHERE cohort_key=p_cohort GROUP BY user_id,split_part(lesson_id,'.',1)) l JOIN public.canopy_profiles p ON p.user_id=l.user_id JOIN public.canopy_cohort_memberships m ON m.user_id=l.user_id AND m.cohort_key=p_cohort AND m.status='active' WHERE wide OR l.module_id=ANY(modules)),'[]'::jsonb));
END $$;
REVOKE EXECUTE ON FUNCTION public.womate_2027_staff_dashboard(text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.womate_2027_staff_dashboard(text) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.canopy_27_admin_publish_module_schedule(text,text,timestamptz,timestamptz,timestamptz,text,text,text,text,timestamptz) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.canopy_27_admin_publish_module_schedule(text,text,timestamptz,timestamptz,timestamptz,text,text,text,text,timestamptz) TO authenticated;