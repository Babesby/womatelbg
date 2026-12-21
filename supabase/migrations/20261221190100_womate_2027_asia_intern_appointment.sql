CREATE OR REPLACE FUNCTION public.womate_admin_2027_appoint_asia_intern(p_user uuid,p_module text,p_note text DEFAULT '')
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $fn$
DECLARE g public.womate_graduate_placement_interests%ROWTYPE; a private.womate_asia_team_applications%ROWTYPE; v_id uuid;
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator required' USING ERRCODE='42501'; END IF;
 IF p_module IS NULL OR p_module NOT IN ('01','02','03','04','05') THEN RAISE EXCEPTION 'Invalid module'; END IF;
 SELECT * INTO g FROM public.womate_graduate_placement_interests WHERE user_id=p_user AND cohort_key='she-leads-climate-c2-2026' AND 'Remote internship'=ANY(placement_types) AND state='submitted' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Eligible submitted graduate internship application required'; END IF;
 IF NOT EXISTS(SELECT 1 FROM auth.users u WHERE u.id=g.user_id AND u.email_confirmed_at IS NOT NULL AND u.deleted_at IS NULL AND lower(trim(u.email))=lower(trim(g.email))) THEN RAISE EXCEPTION 'Verified graduate account required'; END IF;
 SELECT * INTO a FROM private.womate_asia_team_applications WHERE cohort_key='she-leads-asia-c1-2027' AND role_key='coordinators' AND lower(trim(email))=lower(trim(g.email)) FOR UPDATE;
 IF FOUND THEN
  IF a.status='appointed' AND a.module_id=p_module AND EXISTS(SELECT 1 FROM private.womate_asia_staff_final_selections s WHERE s.application_id=a.id AND s.module_id=p_module) THEN RETURN a.id; END IF;
  RAISE EXCEPTION 'Existing coordinator record requires administrator review';
 END IF;
 INSERT INTO private.womate_asia_team_applications(cohort_key,role_key,full_name,email,country,organization,expertise,availability,module_id,status,review_note,reviewed_by,module_confirmed_at,module_confirmed_by,email_verified_at)
 VALUES('she-leads-asia-c1-2027','coordinators',g.full_name,lower(trim(g.email)),g.country,'WOMATE 2026 Graduate Internship Pool',left('Graduate internship application. '||coalesce(g.experience,'')||' '||coalesce(g.motivation,''),3000),left('Graduate application availability: '||coalesce(g.availability::text,''),1000),p_module,'shortlisted',left(coalesce(p_note,''),2000),auth.uid(),now(),auth.uid(),NULL)
 RETURNING id INTO v_id;
 IF NOT private.womate_asia_finalize_staff_selection(v_id,left(coalesce(p_note,''),2000)) THEN RAISE EXCEPTION 'Appointment failed'; END IF;
 RETURN v_id;
END;
$fn$;
REVOKE ALL ON FUNCTION public.womate_admin_2027_appoint_asia_intern(uuid,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.womate_admin_2027_appoint_asia_intern(uuid,text,text) TO authenticated;