DO $test$
DECLARE admin_id uuid; r text; a uuid; e text; passed boolean;
BEGIN
 SELECT id INTO STRICT admin_id FROM auth.users WHERE public.canopy_is_womate_admin(id);
 PERFORM set_config('request.jwt.claim.sub',admin_id::text,true);
 FOREACH r IN ARRAY ARRAY['speakers','hosts'] LOOP
 passed:=false; e:='staff-regression-'||gen_random_uuid()||'@example.invalid';
 BEGIN
 INSERT INTO private.womate_asia_team_applications(cohort_key,role_key,full_name,email,country,organization,expertise,availability,module_id,status,module_confirmed_at,module_confirmed_by)
 VALUES('she-leads-asia-c1-2027',r,'Synthetic Staff Regression',e,'Ghana','Regression only','Synthetic professional expertise for regression only','Available for regression testing','01','shortlisted',now(),admin_id) RETURNING id INTO a;
 IF NOT private.womate_asia_finalize_staff_selection(a,'Rollback-only regression') THEN RAISE EXCEPTION 'Final selection failed'; END IF;
 IF NOT private.womate_asia_staff_selection_authorized(a,'01') THEN RAISE EXCEPTION 'Staff authorization failed'; END IF;
 IF private.womate_asia_staff_selection_authorized(a,'02') THEN RAISE EXCEPTION 'Wrong module authorized'; END IF;
 IF NOT private.womate_asia_finalize_staff_selection(a,'Rollback-only regression') THEN RAISE EXCEPTION 'Repeat selection failed'; END IF;
 IF (SELECT count(*) FROM public.womate_admissions_email_queue WHERE recruitment_application_id=a AND template_key='asia_team_final_selection')<>1 THEN RAISE EXCEPTION 'Duplicate or missing email'; END IF;
 RAISE EXCEPTION USING ERRCODE='ZX001',MESSAGE='Intentional rollback';
 EXCEPTION WHEN SQLSTATE 'ZX001' THEN passed:=true;
 END;
 IF NOT passed OR EXISTS(SELECT 1 FROM private.womate_asia_team_applications WHERE email=e) OR EXISTS(SELECT 1 FROM public.womate_admissions_email_queue WHERE recipient_email=e) THEN RAISE EXCEPTION 'Rollback failed'; END IF;
 END LOOP;
END $test$;