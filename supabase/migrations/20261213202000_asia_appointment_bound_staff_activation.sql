alter table private.womate_2027_staff_codes add column if not exists recruitment_application_id uuid references private.womate_asia_team_applications(id);
CREATE OR REPLACE FUNCTION public.womate_2027_activate_staff_code(p_code text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE c private.womate_2027_staff_codes%rowtype; v_region text; v_email text;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in first'; END IF;
 SELECT lower(email) INTO v_email FROM auth.users WHERE id=auth.uid() AND email_confirmed_at IS NOT NULL;
 IF v_email IS NULL THEN RAISE EXCEPTION 'Verify your email first'; END IF;
 SELECT * INTO c FROM private.womate_2027_staff_codes WHERE code_hash=encode(sha256(convert_to(upper(trim(p_code)),'UTF8')),'hex') FOR UPDATE;
 IF NOT FOUND OR c.intended_email<>v_email OR c.revoked_at IS NOT NULL OR c.redeemed_at IS NOT NULL OR c.expires_at<=now() THEN RAISE EXCEPTION 'Invalid or expired staff code'; END IF;
 IF c.cohort_key='she-leads-asia-c1-2027' AND c.staff_role='mentor_lead' THEN RAISE EXCEPTION 'Contact WOMATE for a combined coordinator appointment'; END IF;
 IF c.cohort_key='she-leads-asia-c1-2027' AND c.staff_role='programme_coordinator' AND NOT EXISTS(select 1 from private.womate_asia_team_applications a join private.womate_asia_staff_offers o on o.application_id=a.id where a.id=c.recruitment_application_id and a.cohort_key=c.cohort_key and a.role_key='coordinators' and a.status='appointed' and a.email_verified_at is not null and lower(a.email)=v_email and c.module_id='module-'||a.module_id and o.accepted_at is not null and o.declined_at is null) THEN RAISE EXCEPTION 'Confirmed appointment required; request a new onboarding code'; END IF;
 SELECT region INTO v_region FROM public.canopy_programme_cohorts WHERE cohort_key=c.cohort_key;
 INSERT INTO public.canopy_cohort_staff_assignments(cohort_key,user_id,staff_role,region_scope,module_id,status)
 VALUES(c.cohort_key,auth.uid(),c.staff_role,v_region,c.module_id,'active')
 ON CONFLICT(cohort_key,user_id,staff_role) DO NOTHING;
 IF NOT FOUND THEN RAISE EXCEPTION 'Existing staff assignment; contact administrator'; END IF;
 UPDATE private.womate_2027_staff_codes SET redeemed_by=auth.uid(),redeemed_at=now() WHERE id=c.id;
 RETURN jsonb_build_object('cohort_key',c.cohort_key,'staff_role',c.staff_role,'module_id',c.module_id);
END $function$;
CREATE OR REPLACE FUNCTION public.womate_2027_create_staff_code(p_cohort text, p_role text, p_module text, p_email text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_code text; v_id uuid; v_app uuid;
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF p_cohort IS NULL OR p_cohort NOT IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') THEN RAISE EXCEPTION 'Unsupported cohort'; END IF;
 IF p_cohort='she-leads-asia-c1-2027' AND p_role='mentor_lead' THEN RAISE EXCEPTION 'Use Learning Experience Coordinator for new Asia appointments'; END IF;
 IF p_email IS NULL OR position('@' in trim(p_email))<2 THEN RAISE EXCEPTION 'Enter intended staff email'; END IF;
 if p_cohort='she-leads-asia-c1-2027' and p_role='programme_coordinator' then
 select a.id into v_app from private.womate_asia_team_applications a join private.womate_asia_staff_offers o on o.application_id=a.id where a.cohort_key=p_cohort and a.role_key='coordinators' and lower(a.email)=lower(trim(p_email)) and a.status='appointed' and a.email_verified_at is not null and o.accepted_at is not null and o.declined_at is null and p_module='module-'||a.module_id for update of a;
 if v_app is null then raise exception 'Confirmed coordinator appointment for this email and module required'; end if;
 if exists(select 1 from private.womate_2027_staff_codes where recruitment_application_id=v_app and redeemed_at is not null) then raise exception 'Appointment already activated'; end if;
 update private.womate_2027_staff_codes set revoked_at=now() where recruitment_application_id=v_app and redeemed_at is null and revoked_at is null;
 end if;
 v_code:='W27-'||upper(replace(gen_random_uuid()::text,'-',''))||upper(replace(gen_random_uuid()::text,'-',''));
 INSERT INTO private.womate_2027_staff_codes(cohort_key,staff_role,module_id,intended_email,code_hash,created_by,expires_at,recruitment_application_id)
 VALUES(p_cohort,p_role,p_module,lower(trim(p_email)),encode(sha256(convert_to(v_code,'UTF8')),'hex'),auth.uid(),now()+interval '14 days',v_app) RETURNING id INTO v_id;
 RETURN jsonb_build_object('id',v_id,'access_code',v_code,'cohort_key',p_cohort,'staff_role',p_role,'module_id',p_module);
END $function$;
