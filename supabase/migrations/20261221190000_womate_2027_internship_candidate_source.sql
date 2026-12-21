CREATE OR REPLACE FUNCTION public.womate_admin_2027_internship_candidates()
RETURNS TABLE(user_id uuid, full_name text, email text, country text, application_state text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO ''
AS $fn$
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator required' USING ERRCODE='42501'; END IF;
 RETURN QUERY SELECT g.user_id,g.full_name,g.email,g.country,g.state::text FROM public.womate_graduate_placement_interests g WHERE g.cohort_key='she-leads-climate-c2-2026' AND 'Remote internship'=ANY(g.placement_types) ORDER BY g.full_name,g.user_id;
END;
$fn$;
REVOKE ALL ON FUNCTION public.womate_admin_2027_internship_candidates() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.womate_admin_2027_internship_candidates() TO authenticated;