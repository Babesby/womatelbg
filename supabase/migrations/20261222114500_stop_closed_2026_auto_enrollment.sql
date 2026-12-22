-- Release 07.1: stop assigning new Canopy accounts to the closed 2026 cohort.
-- Existing 2026 enrolments, learner progress and historical records remain unchanged.
-- Future cohort membership is created by authorised admissions/onboarding workflows.
CREATE OR REPLACE FUNCTION public.canopy_ensure_learner_enrollment(p_user_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  RETURN;
END;
$function$;
