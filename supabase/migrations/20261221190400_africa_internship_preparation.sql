CREATE TABLE private.womate_2027_internship_cohort_config (
 cohort_key text PRIMARY KEY REFERENCES public.canopy_programme_cohorts(cohort_key),
 source_cohort_key text NOT NULL REFERENCES public.canopy_programme_cohorts(cohort_key),
 appointments_enabled boolean NOT NULL DEFAULT false,
 CONSTRAINT africa_preparation_only CHECK (cohort_key='she-leads-climate-c3-2027' AND appointments_enabled=false),
 CONSTRAINT graduate_source CHECK(source_cohort_key='she-leads-climate-c2-2026')
);
ALTER TABLE private.womate_2027_internship_cohort_config ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON private.womate_2027_internship_cohort_config FROM PUBLIC,anon,authenticated;
INSERT INTO private.womate_2027_internship_cohort_config(cohort_key,source_cohort_key) VALUES ('she-leads-climate-c3-2027','she-leads-climate-c2-2026');
CREATE OR REPLACE FUNCTION public.womate_admin_2027_africa_internship_readiness()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO ''
AS $fn$
DECLARE c private.womate_2027_internship_cohort_config%ROWTYPE; n bigint;
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator required' USING ERRCODE='42501'; END IF;
 SELECT * INTO STRICT c FROM private.womate_2027_internship_cohort_config WHERE cohort_key='she-leads-climate-c3-2027';
 SELECT count(*) INTO n FROM public.womate_graduate_placement_interests WHERE cohort_key=c.source_cohort_key AND state='submitted' AND 'Remote internship'=ANY(placement_types);
 RETURN jsonb_build_object('cohort_key',c.cohort_key,'source_cohort_key',c.source_cohort_key,'submitted_internship_candidates',n,'appointments_enabled',c.appointments_enabled,'phase','preparation_only');
END;
$fn$;
REVOKE ALL ON FUNCTION public.womate_admin_2027_africa_internship_readiness() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.womate_admin_2027_africa_internship_readiness() TO authenticated;