CREATE OR REPLACE FUNCTION public.womate_admin_2027_internship_candidates()
RETURNS TABLE(user_id uuid,full_name text,email text,country text,application_state text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO ''
AS $fn$
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator required' USING ERRCODE='42501'; END IF;
 RETURN QUERY SELECT g.user_id,g.full_name,g.email,g.country,
 CASE WHEN EXISTS(SELECT 1 FROM private.womate_asia_team_applications a JOIN private.womate_asia_staff_final_selections s ON s.application_id=a.id AND s.module_id=a.module_id WHERE a.cohort_key='she-leads-asia-c1-2027' AND a.role_key='coordinators' AND a.status='appointed' AND lower(trim(a.email))=lower(trim(g.email))) THEN 'appointed'::text ELSE g.state::text END
 FROM public.womate_graduate_placement_interests g WHERE g.cohort_key='she-leads-climate-c2-2026' AND 'Remote internship'=ANY(g.placement_types) ORDER BY g.full_name,g.user_id;
END $fn$;
REVOKE ALL ON FUNCTION public.womate_admin_2027_internship_candidates() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.womate_admin_2027_internship_candidates() TO authenticated;