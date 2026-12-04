CREATE OR REPLACE FUNCTION public.womate_2027_staff_register(p_cohort text)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) OR p_cohort IS NULL OR p_cohort NOT IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 RETURN jsonb_build_object('codes',coalesce((SELECT jsonb_agg(jsonb_build_object('id',c.id,'email',c.intended_email,'staff_role',c.staff_role,'module_id',c.module_id,'expires_at',c.expires_at,'status',CASE WHEN c.revoked_at IS NOT NULL THEN 'revoked' WHEN c.redeemed_at IS NOT NULL THEN 'used' WHEN c.expires_at<=now() THEN 'expired' ELSE 'active' END) ORDER BY c.created_at DESC) FROM private.womate_2027_staff_codes c WHERE c.cohort_key=p_cohort),'[]'::jsonb),'members',coalesce((SELECT jsonb_agg(jsonb_build_object('id',s.id,'email',u.email,'staff_role',s.staff_role,'module_id',s.module_id,'status',s.status) ORDER BY s.created_at DESC) FROM public.canopy_cohort_staff_assignments s JOIN auth.users u ON u.id=s.user_id WHERE s.cohort_key=p_cohort),'[]'::jsonb));
END $$;
REVOKE ALL ON FUNCTION public.womate_2027_staff_register(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.womate_2027_staff_register(text) TO authenticated;
