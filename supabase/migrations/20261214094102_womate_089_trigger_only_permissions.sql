-- Release 08.9: remove unnecessary client execution grants from trigger-only routines.
-- Existing triggers retain their bindings and execute as before.
DO $migration$
DECLARE f record;
BEGIN
 FOR f IN SELECT n.nspname,p.proname,pg_get_function_identity_arguments(p.oid) AS args
 FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
 WHERE n.nspname='public' AND p.prosecdef
 AND p.prorettype IN ('trigger'::regtype,'event_trigger'::regtype)
 AND p.proname IN ('canopy_autopair_after_module1_completed','canopy_block_resubmit_after_manual_completion','canopy_certificate_notify','canopy_enrollment_notify','canopy_guard_assignment_resubmission','canopy_manager_action_notification','canopy_mission_report_reset_review_on_update','canopy_notify_complaint_event','canopy_notify_spotlight_state','canopy_personalise_spotlight_notification','canopy_prepare_assignment_assessment','canopy_preserve_unrequested_revision_parts','canopy_protect_manual_assignment_completion','canopy_sync_tester_assignment_score_notification','canopy_talent_assign_public_slug','handle_canopy_new_user','handle_canopy_profile_role','rls_auto_enable','womate_c2_reserve_on_learning','womate_c2_reserve_on_selection','womate_register_issued_certificate')
 LOOP
 EXECUTE format('REVOKE EXECUTE ON FUNCTION %I.%I(%s) FROM PUBLIC, anon, authenticated',f.nspname,f.proname,f.args);
 END LOOP;
END $migration$;
