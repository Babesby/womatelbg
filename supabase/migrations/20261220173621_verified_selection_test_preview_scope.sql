-- Scope a verified selection-test account to its own simulated Asia workspace.
CREATE FUNCTION public.womate_my_selection_preview_cohort()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT a.cohort_key
 FROM auth.users u
 JOIN public.womate_cohort_applications a ON lower(a.email)=lower(u.email)
 WHERE u.id=auth.uid() AND u.email_confirmed_at IS NOT NULL
 AND a.cohort_key='she-leads-asia-c1-2027' AND a.reviewer_note_private='WOMATE_EMAIL_FLOW_TEST'
 AND a.status='selected' AND a.offer_expires_at>now() AND a.user_id IS NULL AND a.membership_id IS NULL
 AND EXISTS (SELECT 1 FROM public.womate_admissions_email_queue q WHERE q.application_id=a.id AND q.template_key='selected' AND q.status='sent' AND q.payload->>'test_preview'='true')
 AND NOT EXISTS (SELECT 1 FROM public.canopy_cohort_memberships m WHERE m.user_id=u.id)
 AND NOT EXISTS (SELECT 1 FROM public.canopy_enrollments e WHERE e.user_id=u.id AND e.status='active')
 AND NOT EXISTS (SELECT 1 FROM public.canopy_profiles p WHERE p.user_id=u.id AND p.role<>'learner')
 LIMIT 1
$$;
REVOKE ALL ON FUNCTION public.womate_my_selection_preview_cohort() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.womate_my_selection_preview_cohort() TO authenticated;

-- New accepted 2027 applicants and marked preview accounts must not inherit
-- a pending 2026 Africa enrolment from the legacy signup trigger.
CREATE OR REPLACE FUNCTION public.handle_canopy_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
 INSERT INTO public.canopy_profiles(user_id,full_name,country,role)
 VALUES(new.id,coalesce(nullif(new.raw_user_meta_data->>'full_name',''),split_part(coalesce(new.email,''),'@',1)),new.raw_user_meta_data->>'country',
 CASE WHEN lower(coalesce(new.email,''))='womatead@gmail.com' THEN 'admin' ELSE 'learner' END)
 ON CONFLICT(user_id) DO UPDATE SET full_name=coalesce(nullif(excluded.full_name,''),canopy_profiles.full_name),country=coalesce(nullif(excluded.country,''),canopy_profiles.country);
 IF lower(coalesce(new.email,''))<>'womatead@gmail.com' AND NOT EXISTS (
   SELECT 1 FROM public.womate_cohort_applications a WHERE lower(a.email)=lower(new.email)
   AND a.cohort_key IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027')
   AND (a.status IN ('offer_accepted','account_linked','onboarding_complete') OR (a.status='selected' AND a.reviewer_note_private='WOMATE_EMAIL_FLOW_TEST'))
 ) THEN
   PERFORM public.canopy_ensure_learner_enrollment(new.id);
 END IF;
 RETURN new;
END $$;
