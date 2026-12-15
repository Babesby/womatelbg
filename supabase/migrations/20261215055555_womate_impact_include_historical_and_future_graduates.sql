-- Preserve the existing 2026 live count; include 40 confirmed historical Cohort 1 graduates.
-- Later cohorts count each officially issued, approved, unrevoked graduate once per cohort,
-- after the configured graduation date. No learner, certificate or approval records are changed.
CREATE OR REPLACE FUNCTION public.womate_public_impact_stats()
RETURNS jsonb
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
  select jsonb_build_object(
    'graduates', 40 + (
      select count(*)::integer
      from public.canopy_graduation_2026_approvals
      where graduated = true
    ) + (
      select count(*)::integer from (
        select distinct c.cohort_key, c.user_id
        from public.canopy_certificates c
        join private.womate_2027_credentials v on v.certificate_id=c.id and v.revoked_at is null
        join public.canopy_2027_certificate_reviews r on r.cohort_key=c.cohort_key and r.user_id=c.user_id and r.eligibility_approved=true
        join public.canopy_programme_cohorts pc on pc.cohort_key=c.cohort_key and pc.cohort_year>=2027
        where (c.cohort_key like 'she-leads-climate-c%' or c.cohort_key like 'she-leads-asia-c%')
          and nullif(btrim(c.drive_url),'') is not null
          and nullif(btrim(v.code),'') is not null
          and (now() at time zone 'UTC')::date >= (pc.delivery_rules->>'graduation_date')::date
      ) g
    ),
    'countries', (
      select count(distinct btrim(country))::integer
      from public.canopy_profiles
      where role='learner' and country is not null and btrim(country)<>''
    ),
    'learners', (
      select count(*)::integer
      from public.canopy_profiles
      where role='learner'
    ),
    'publications', (
      select count(*)::integer
      from public.womate_publications
      where status='approved'
    )
  );
$function$;
