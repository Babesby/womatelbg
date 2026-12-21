-- Module 01: rollback-only regression
DO $test$
DECLARE admin_id uuid; test_id uuid:=gen_random_uuid(); test_email text; app uuid; again uuid; access jsonb; passed boolean:=false;
BEGIN
 SELECT id INTO STRICT admin_id FROM auth.users WHERE public.canopy_is_womate_admin(id);
 test_email:='intern-regression-'||test_id||'@example.invalid';
 BEGIN
 INSERT INTO auth.users(id,email,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,aud,role,created_at,updated_at) VALUES(test_id,test_email,now(),'{}','{}','authenticated','authenticated',now(),now());
 INSERT INTO public.womate_graduate_placement_interests(user_id,full_name,email,country,placement_types,experience,motivation,available_hours,availability) VALUES(test_id,'Synthetic Regression Graduate',test_email,'Ghana',ARRAY['Remote internship'],'Synthetic regression experience only','Synthetic regression motivation only',10,'Available for regression testing');
 PERFORM set_config('request.jwt.claim.sub',admin_id::text,true);
 app:=public.womate_admin_2027_appoint_asia_intern(test_id,'01','Rollback-only synthetic regression');
 IF NOT EXISTS(SELECT 1 FROM public.womate_admin_2027_internship_candidates() c WHERE c.user_id=test_id AND c.application_state='appointed') THEN RAISE EXCEPTION 'Pool appointment status incorrect'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.womate_graduate_placement_interests g WHERE g.user_id=test_id AND g.state='submitted') THEN RAISE EXCEPTION 'Historical source state changed'; END IF;
 again:=public.womate_admin_2027_appoint_asia_intern(test_id,'01','Rollback-only synthetic regression');
 IF app IS NULL OR app IS DISTINCT FROM again THEN RAISE EXCEPTION 'Appointment idempotency failed'; END IF;
 IF (SELECT count(*) FROM public.womate_admissions_email_queue WHERE recruitment_application_id=app AND template_key='asia_team_final_selection')<>1 THEN RAISE EXCEPTION 'Email queue idempotency failed'; END IF;
 PERFORM set_config('request.jwt.claim.sub',test_id::text,true);
 access:=public.womate_2027_asia_coordinator_access_status();
 IF NOT coalesce((access->>'eligible')::boolean,false) THEN RAISE EXCEPTION 'Readiness failed'; END IF;
 access:=public.womate_asia_claim_staff_appointment();
 IF NOT coalesce((access->>'activated')::boolean,false) OR access->>'module_id' IS DISTINCT FROM 'module-01' THEN RAISE EXCEPTION 'Activation failed'; END IF;
 RAISE EXCEPTION USING ERRCODE='ZX001',MESSAGE='Intentional rollback after successful synthetic test';
 EXCEPTION WHEN SQLSTATE 'ZX001' THEN passed:=true;
 END;
 IF NOT passed OR EXISTS(SELECT 1 FROM auth.users WHERE id=test_id) OR EXISTS(SELECT 1 FROM private.womate_asia_team_applications WHERE email=test_email) OR EXISTS(SELECT 1 FROM public.womate_admissions_email_queue WHERE recipient_email=test_email) THEN RAISE EXCEPTION 'Regression rollback failed'; END IF;
END $test$;

-- Module 02: rollback-only regression
DO $test$
DECLARE admin_id uuid; test_id uuid:=gen_random_uuid(); test_email text; app uuid; again uuid; access jsonb; passed boolean:=false;
BEGIN
 SELECT id INTO STRICT admin_id FROM auth.users WHERE public.canopy_is_womate_admin(id);
 test_email:='intern-regression-'||test_id||'@example.invalid';
 BEGIN
 INSERT INTO auth.users(id,email,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,aud,role,created_at,updated_at) VALUES(test_id,test_email,now(),'{}','{}','authenticated','authenticated',now(),now());
 INSERT INTO public.womate_graduate_placement_interests(user_id,full_name,email,country,placement_types,experience,motivation,available_hours,availability) VALUES(test_id,'Synthetic Regression Graduate',test_email,'Ghana',ARRAY['Remote internship'],'Synthetic regression experience only','Synthetic regression motivation only',10,'Available for regression testing');
 PERFORM set_config('request.jwt.claim.sub',admin_id::text,true);
 app:=public.womate_admin_2027_appoint_asia_intern(test_id,'02','Rollback-only synthetic regression');
 IF NOT EXISTS(SELECT 1 FROM public.womate_admin_2027_internship_candidates() c WHERE c.user_id=test_id AND c.application_state='appointed') THEN RAISE EXCEPTION 'Pool appointment status incorrect'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.womate_graduate_placement_interests g WHERE g.user_id=test_id AND g.state='submitted') THEN RAISE EXCEPTION 'Historical source state changed'; END IF;
 again:=public.womate_admin_2027_appoint_asia_intern(test_id,'02','Rollback-only synthetic regression');
 IF app IS NULL OR app IS DISTINCT FROM again THEN RAISE EXCEPTION 'Appointment idempotency failed'; END IF;
 IF (SELECT count(*) FROM public.womate_admissions_email_queue WHERE recruitment_application_id=app AND template_key='asia_team_final_selection')<>1 THEN RAISE EXCEPTION 'Email queue idempotency failed'; END IF;
 PERFORM set_config('request.jwt.claim.sub',test_id::text,true);
 access:=public.womate_2027_asia_coordinator_access_status();
 IF NOT coalesce((access->>'eligible')::boolean,false) THEN RAISE EXCEPTION 'Readiness failed'; END IF;
 access:=public.womate_asia_claim_staff_appointment();
 IF NOT coalesce((access->>'activated')::boolean,false) OR access->>'module_id' IS DISTINCT FROM 'module-02' THEN RAISE EXCEPTION 'Activation failed'; END IF;
 RAISE EXCEPTION USING ERRCODE='ZX001',MESSAGE='Intentional rollback after successful synthetic test';
 EXCEPTION WHEN SQLSTATE 'ZX001' THEN passed:=true;
 END;
 IF NOT passed OR EXISTS(SELECT 1 FROM auth.users WHERE id=test_id) OR EXISTS(SELECT 1 FROM private.womate_asia_team_applications WHERE email=test_email) OR EXISTS(SELECT 1 FROM public.womate_admissions_email_queue WHERE recipient_email=test_email) THEN RAISE EXCEPTION 'Regression rollback failed'; END IF;
END $test$;

-- Module 03: rollback-only regression
DO $test$
DECLARE admin_id uuid; test_id uuid:=gen_random_uuid(); test_email text; app uuid; again uuid; access jsonb; passed boolean:=false;
BEGIN
 SELECT id INTO STRICT admin_id FROM auth.users WHERE public.canopy_is_womate_admin(id);
 test_email:='intern-regression-'||test_id||'@example.invalid';
 BEGIN
 INSERT INTO auth.users(id,email,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,aud,role,created_at,updated_at) VALUES(test_id,test_email,now(),'{}','{}','authenticated','authenticated',now(),now());
 INSERT INTO public.womate_graduate_placement_interests(user_id,full_name,email,country,placement_types,experience,motivation,available_hours,availability) VALUES(test_id,'Synthetic Regression Graduate',test_email,'Ghana',ARRAY['Remote internship'],'Synthetic regression experience only','Synthetic regression motivation only',10,'Available for regression testing');
 PERFORM set_config('request.jwt.claim.sub',admin_id::text,true);
 app:=public.womate_admin_2027_appoint_asia_intern(test_id,'03','Rollback-only synthetic regression');
 IF NOT EXISTS(SELECT 1 FROM public.womate_admin_2027_internship_candidates() c WHERE c.user_id=test_id AND c.application_state='appointed') THEN RAISE EXCEPTION 'Pool appointment status incorrect'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.womate_graduate_placement_interests g WHERE g.user_id=test_id AND g.state='submitted') THEN RAISE EXCEPTION 'Historical source state changed'; END IF;
 again:=public.womate_admin_2027_appoint_asia_intern(test_id,'03','Rollback-only synthetic regression');
 IF app IS NULL OR app IS DISTINCT FROM again THEN RAISE EXCEPTION 'Appointment idempotency failed'; END IF;
 IF (SELECT count(*) FROM public.womate_admissions_email_queue WHERE recruitment_application_id=app AND template_key='asia_team_final_selection')<>1 THEN RAISE EXCEPTION 'Email queue idempotency failed'; END IF;
 PERFORM set_config('request.jwt.claim.sub',test_id::text,true);
 access:=public.womate_2027_asia_coordinator_access_status();
 IF NOT coalesce((access->>'eligible')::boolean,false) THEN RAISE EXCEPTION 'Readiness failed'; END IF;
 access:=public.womate_asia_claim_staff_appointment();
 IF NOT coalesce((access->>'activated')::boolean,false) OR access->>'module_id' IS DISTINCT FROM 'module-03' THEN RAISE EXCEPTION 'Activation failed'; END IF;
 RAISE EXCEPTION USING ERRCODE='ZX001',MESSAGE='Intentional rollback after successful synthetic test';
 EXCEPTION WHEN SQLSTATE 'ZX001' THEN passed:=true;
 END;
 IF NOT passed OR EXISTS(SELECT 1 FROM auth.users WHERE id=test_id) OR EXISTS(SELECT 1 FROM private.womate_asia_team_applications WHERE email=test_email) OR EXISTS(SELECT 1 FROM public.womate_admissions_email_queue WHERE recipient_email=test_email) THEN RAISE EXCEPTION 'Regression rollback failed'; END IF;
END $test$;

-- Module 04: rollback-only regression
DO $test$
DECLARE admin_id uuid; test_id uuid:=gen_random_uuid(); test_email text; app uuid; again uuid; access jsonb; passed boolean:=false;
BEGIN
 SELECT id INTO STRICT admin_id FROM auth.users WHERE public.canopy_is_womate_admin(id);
 test_email:='intern-regression-'||test_id||'@example.invalid';
 BEGIN
 INSERT INTO auth.users(id,email,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,aud,role,created_at,updated_at) VALUES(test_id,test_email,now(),'{}','{}','authenticated','authenticated',now(),now());
 INSERT INTO public.womate_graduate_placement_interests(user_id,full_name,email,country,placement_types,experience,motivation,available_hours,availability) VALUES(test_id,'Synthetic Regression Graduate',test_email,'Ghana',ARRAY['Remote internship'],'Synthetic regression experience only','Synthetic regression motivation only',10,'Available for regression testing');
 PERFORM set_config('request.jwt.claim.sub',admin_id::text,true);
 app:=public.womate_admin_2027_appoint_asia_intern(test_id,'04','Rollback-only synthetic regression');
 IF NOT EXISTS(SELECT 1 FROM public.womate_admin_2027_internship_candidates() c WHERE c.user_id=test_id AND c.application_state='appointed') THEN RAISE EXCEPTION 'Pool appointment status incorrect'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.womate_graduate_placement_interests g WHERE g.user_id=test_id AND g.state='submitted') THEN RAISE EXCEPTION 'Historical source state changed'; END IF;
 again:=public.womate_admin_2027_appoint_asia_intern(test_id,'04','Rollback-only synthetic regression');
 IF app IS NULL OR app IS DISTINCT FROM again THEN RAISE EXCEPTION 'Appointment idempotency failed'; END IF;
 IF (SELECT count(*) FROM public.womate_admissions_email_queue WHERE recruitment_application_id=app AND template_key='asia_team_final_selection')<>1 THEN RAISE EXCEPTION 'Email queue idempotency failed'; END IF;
 PERFORM set_config('request.jwt.claim.sub',test_id::text,true);
 access:=public.womate_2027_asia_coordinator_access_status();
 IF NOT coalesce((access->>'eligible')::boolean,false) THEN RAISE EXCEPTION 'Readiness failed'; END IF;
 access:=public.womate_asia_claim_staff_appointment();
 IF NOT coalesce((access->>'activated')::boolean,false) OR access->>'module_id' IS DISTINCT FROM 'module-04' THEN RAISE EXCEPTION 'Activation failed'; END IF;
 RAISE EXCEPTION USING ERRCODE='ZX001',MESSAGE='Intentional rollback after successful synthetic test';
 EXCEPTION WHEN SQLSTATE 'ZX001' THEN passed:=true;
 END;
 IF NOT passed OR EXISTS(SELECT 1 FROM auth.users WHERE id=test_id) OR EXISTS(SELECT 1 FROM private.womate_asia_team_applications WHERE email=test_email) OR EXISTS(SELECT 1 FROM public.womate_admissions_email_queue WHERE recipient_email=test_email) THEN RAISE EXCEPTION 'Regression rollback failed'; END IF;
END $test$;

-- Module 05: rollback-only regression
DO $test$
DECLARE admin_id uuid; test_id uuid:=gen_random_uuid(); test_email text; app uuid; again uuid; access jsonb; passed boolean:=false;
BEGIN
 SELECT id INTO STRICT admin_id FROM auth.users WHERE public.canopy_is_womate_admin(id);
 test_email:='intern-regression-'||test_id||'@example.invalid';
 BEGIN
 INSERT INTO auth.users(id,email,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,aud,role,created_at,updated_at) VALUES(test_id,test_email,now(),'{}','{}','authenticated','authenticated',now(),now());
 INSERT INTO public.womate_graduate_placement_interests(user_id,full_name,email,country,placement_types,experience,motivation,available_hours,availability) VALUES(test_id,'Synthetic Regression Graduate',test_email,'Ghana',ARRAY['Remote internship'],'Synthetic regression experience only','Synthetic regression motivation only',10,'Available for regression testing');
 PERFORM set_config('request.jwt.claim.sub',admin_id::text,true);
 app:=public.womate_admin_2027_appoint_asia_intern(test_id,'05','Rollback-only synthetic regression');
 IF NOT EXISTS(SELECT 1 FROM public.womate_admin_2027_internship_candidates() c WHERE c.user_id=test_id AND c.application_state='appointed') THEN RAISE EXCEPTION 'Pool appointment status incorrect'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.womate_graduate_placement_interests g WHERE g.user_id=test_id AND g.state='submitted') THEN RAISE EXCEPTION 'Historical source state changed'; END IF;
 again:=public.womate_admin_2027_appoint_asia_intern(test_id,'05','Rollback-only synthetic regression');
 IF app IS NULL OR app IS DISTINCT FROM again THEN RAISE EXCEPTION 'Appointment idempotency failed'; END IF;
 IF (SELECT count(*) FROM public.womate_admissions_email_queue WHERE recruitment_application_id=app AND template_key='asia_team_final_selection')<>1 THEN RAISE EXCEPTION 'Email queue idempotency failed'; END IF;
 PERFORM set_config('request.jwt.claim.sub',test_id::text,true);
 access:=public.womate_2027_asia_coordinator_access_status();
 IF NOT coalesce((access->>'eligible')::boolean,false) THEN RAISE EXCEPTION 'Readiness failed'; END IF;
 access:=public.womate_asia_claim_staff_appointment();
 IF NOT coalesce((access->>'activated')::boolean,false) OR access->>'module_id' IS DISTINCT FROM 'module-05' THEN RAISE EXCEPTION 'Activation failed'; END IF;
 RAISE EXCEPTION USING ERRCODE='ZX001',MESSAGE='Intentional rollback after successful synthetic test';
 EXCEPTION WHEN SQLSTATE 'ZX001' THEN passed:=true;
 END;
 IF NOT passed OR EXISTS(SELECT 1 FROM auth.users WHERE id=test_id) OR EXISTS(SELECT 1 FROM private.womate_asia_team_applications WHERE email=test_email) OR EXISTS(SELECT 1 FROM public.womate_admissions_email_queue WHERE recipient_email=test_email) THEN RAISE EXCEPTION 'Regression rollback failed'; END IF;
END $test$;