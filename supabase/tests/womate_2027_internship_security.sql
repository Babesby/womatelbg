DO $test$
DECLARE a uuid; n integer; denied boolean:=false;
BEGIN
 SELECT id INTO STRICT a FROM auth.users WHERE public.canopy_is_womate_admin(id);
 PERFORM set_config('request.jwt.claim.sub',a::text,true);
 SELECT count(*) INTO n FROM public.womate_admin_2027_internship_candidates();
 IF n<>(SELECT count(*) FROM public.womate_graduate_placement_interests WHERE cohort_key='she-leads-climate-c2-2026' AND 'Remote internship'=ANY(placement_types)) THEN RAISE EXCEPTION 'Candidate source mismatch'; END IF;
 IF (public.womate_admin_2027_africa_internship_readiness()->>'appointments_enabled')::boolean THEN RAISE EXCEPTION 'Africa prematurely enabled'; END IF;
 PERFORM set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000000',true);
 BEGIN PERFORM public.womate_admin_2027_internship_candidates(); EXCEPTION WHEN insufficient_privilege THEN denied:=true; END;
 IF NOT denied THEN RAISE EXCEPTION 'Non-admin candidate access allowed'; END IF;
 IF (public.womate_2027_asia_coordinator_access_status()->>'eligible')::boolean THEN RAISE EXCEPTION 'Unknown account eligible'; END IF;
END $test$;