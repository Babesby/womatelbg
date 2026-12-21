CREATE OR REPLACE FUNCTION public.womate_2027_asia_coordinator_access_status()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO ''
AS $fn$
DECLARE u uuid:=auth.uid(); e text; a private.womate_asia_team_applications%ROWTYPE; active_access boolean;
BEGIN
 IF u IS NULL THEN RAISE EXCEPTION 'Sign in required' USING ERRCODE='42501'; END IF;
 SELECT lower(trim(email)) INTO e FROM auth.users WHERE id=u AND email_confirmed_at IS NOT NULL AND deleted_at IS NULL;
 IF e IS NULL THEN RETURN jsonb_build_object('eligible',false,'reason','verified_email_required'); END IF;
 SELECT * INTO a FROM private.womate_asia_team_applications WHERE cohort_key='she-leads-asia-c1-2027' AND role_key='coordinators' AND status='appointed' AND lower(trim(email))=e AND module_confirmed_at IS NOT NULL AND module_confirmed_by IS NOT NULL AND module_id IN ('01','02','03','04','05') AND private.womate_asia_staff_selection_authorized(id,module_id) ORDER BY updated_at DESC LIMIT 1;
 IF NOT FOUND THEN RETURN jsonb_build_object('eligible',false,'reason','no_confirmed_appointment'); END IF;
 SELECT EXISTS(SELECT 1 FROM public.canopy_cohort_staff_assignments WHERE user_id=u AND cohort_key=a.cohort_key AND staff_role='programme_coordinator' AND module_id='module-'||a.module_id AND status='active') INTO active_access;
 RETURN jsonb_build_object('eligible',true,'activated',active_access,'cohort_key',a.cohort_key,'module_id','module-'||a.module_id);
END;
$fn$;
REVOKE ALL ON FUNCTION public.womate_2027_asia_coordinator_access_status() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.womate_2027_asia_coordinator_access_status() TO authenticated;