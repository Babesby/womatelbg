-- Profile-role changes call this helper too. Keep 2027 admissions and
-- marked test invitations out of the legacy 2026 automatic enrolment.
CREATE OR REPLACE FUNCTION public.canopy_ensure_learner_enrollment(p_user_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE v_cohort_id uuid;
BEGIN
 IF EXISTS (
   SELECT 1 FROM auth.users u JOIN public.womate_cohort_applications a ON lower(a.email)=lower(u.email)
   WHERE u.id=p_user_id AND a.cohort_key IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027')
   AND (a.status IN ('offer_accepted','account_linked','onboarding_complete') OR (a.status='selected' AND a.reviewer_note_private='WOMATE_EMAIL_FLOW_TEST'))
 ) THEN RETURN; END IF;
 SELECT id INTO v_cohort_id FROM public.canopy_cohorts
 WHERE course_slug='she-leads' AND name='Cohort 2 · 2026'
 ORDER BY created_at DESC LIMIT 1;
 INSERT INTO public.canopy_enrollments(user_id,cohort_id,course_slug,status)
 VALUES(p_user_id,v_cohort_id,'she-leads','pending')
 ON CONFLICT(user_id,course_slug) DO UPDATE SET cohort_id=coalesce(excluded.cohort_id,canopy_enrollments.cohort_id);
END $$;
