-- Release 08.9: restrict anonymous access to explicitly administrative RPCs.
-- Keep authenticated grants and existing role checks intact.
REVOKE EXECUTE ON FUNCTION public.canopy_admin_review_funding_support(uuid,text,text,text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.canopy_admin_review_womate_opportunity(uuid,text,text,text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.canopy_admin_set_opportunity_management(uuid,boolean) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.canopy_manager_issue_certificate(uuid,text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.canopy_manager_weekly_submissions() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.womate_admin_rollover_2027() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.womate_admin_update_rollover_2027(uuid,text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.canopy_admin_review_funding_support(uuid,text,text,text), public.canopy_admin_review_womate_opportunity(uuid,text,text,text), public.canopy_admin_set_opportunity_management(uuid,boolean), public.canopy_manager_issue_certificate(uuid,text), public.canopy_manager_weekly_submissions(), public.womate_admin_rollover_2027(), public.womate_admin_update_rollover_2027(uuid,text,text) TO authenticated;
