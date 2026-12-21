CREATE OR REPLACE FUNCTION private.womate_asia_staff_selection_authorized(p_application uuid,p_module text)
RETURNS boolean LANGUAGE sql STABLE SET search_path TO ''
AS $fn$
 SELECT EXISTS(
 SELECT 1 FROM private.womate_asia_team_applications a
 WHERE a.id=p_application AND a.module_id=p_module AND (
 (a.role_key='coordinators' AND EXISTS(SELECT 1 FROM private.womate_asia_staff_final_selections s WHERE s.application_id=a.id AND s.module_id=p_module)
 AND EXISTS(SELECT 1 FROM public.womate_graduate_placement_interests g JOIN auth.users u ON u.id=g.user_id WHERE g.cohort_key='she-leads-climate-c2-2026' AND 'Remote internship'=ANY(g.placement_types) AND lower(trim(g.email))=lower(trim(a.email)) AND lower(trim(u.email))=lower(trim(a.email)) AND u.email_confirmed_at IS NOT NULL AND u.deleted_at IS NULL))
 OR (a.role_key<>'coordinators' AND (EXISTS(SELECT 1 FROM private.womate_asia_staff_final_selections s WHERE s.application_id=a.id AND s.module_id=p_module) OR EXISTS(SELECT 1 FROM private.womate_asia_staff_offers o WHERE o.application_id=a.id AND a.email_verified_at IS NOT NULL AND o.accepted_at IS NOT NULL AND o.declined_at IS NULL)))
 ))
$fn$;