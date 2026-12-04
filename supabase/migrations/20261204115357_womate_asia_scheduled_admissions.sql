CREATE OR REPLACE FUNCTION public.womate_public_cohort_admissions_state(p_cohort text)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public', 'pg_temp' AS $function$
DECLARE c public.canopy_programme_cohorts%rowtype; a jsonb; enabled boolean; effective_open boolean; opens_at timestamptz; closes_at timestamptz;
BEGIN
 SELECT * INTO c FROM public.canopy_programme_cohorts WHERE cohort_key=p_cohort;
 IF NOT FOUND THEN RETURN jsonb_build_object('ok',false,'message','Cohort not found'); END IF;
 a:=coalesce(c.delivery_rules->'admissions','{}'::jsonb);
 enabled:=coalesce((a->>'is_open')::boolean,false);
 opens_at:=nullif(a->>'application_opens_at','')::timestamptz;
 closes_at:=nullif(a->>'application_closes_at','')::timestamptz;
 effective_open:=enabled AND (opens_at IS NULL OR now()>=opens_at) AND (closes_at IS NULL OR now()<=closes_at);
 RETURN jsonb_build_object('ok',true,'cohort_key',c.cohort_key,'display_name',c.display_name,'region',c.region,'is_open',effective_open,'admissions_enabled',enabled,'application_opens_at',a->>'application_opens_at','application_closes_at',a->>'application_closes_at','decision_date',a->>'decision_date','acceptance_deadline',a->>'acceptance_deadline','onboarding_deadline',a->>'onboarding_deadline','seat_capacity',coalesce((a->>'seat_capacity')::integer,0),'offer_acceptance_days',coalesce((a->>'offer_acceptance_days')::integer,0),'scoring_weights',coalesce(a->'scoring_weights','{}'::jsonb));
END;
$function$;
REVOKE ALL ON FUNCTION public.womate_public_cohort_admissions_state(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.womate_public_cohort_admissions_state(text) TO anon,authenticated;
UPDATE public.canopy_programme_cohorts SET delivery_rules=jsonb_set(delivery_rules,'{admissions,is_open}','true'::jsonb),updated_at=now() WHERE cohort_key='she-leads-asia-c1-2027';
