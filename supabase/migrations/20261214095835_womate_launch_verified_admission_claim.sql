-- Launch readiness: require verified email ownership when linking an accepted admission.
CREATE OR REPLACE FUNCTION public.womate_claim_accepted_admission(p_reference text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE x public.womate_cohort_applications%rowtype; v_email text; v_mid uuid; v_status text;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in to Canopy first'; END IF;
 SELECT lower(trim(email)) INTO v_email FROM auth.users WHERE id=auth.uid() AND email_confirmed_at IS NOT NULL;
 IF v_email IS NULL OR v_email='' THEN RAISE EXCEPTION 'Confirm your email before linking your admission'; END IF;
 SELECT * INTO x FROM public.womate_cohort_applications WHERE application_reference=upper(trim(p_reference)) AND lower(email)=v_email FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'No accepted application matches this signed-in email'; END IF;
 IF x.user_id IS NOT NULL AND x.user_id IS DISTINCT FROM auth.uid() THEN RAISE EXCEPTION 'Admission is already linked to another account'; END IF;
 IF x.status NOT IN ('offer_accepted','account_linked','onboarding_complete') THEN RAISE EXCEPTION 'Accept your offer before linking Canopy'; END IF;
 INSERT INTO public.canopy_profiles(user_id,full_name,country,role) VALUES(auth.uid(),x.full_name,x.country,'learner')
 ON CONFLICT(user_id) DO UPDATE SET full_name=coalesce(nullif(public.canopy_profiles.full_name,''),excluded.full_name),country=coalesce(nullif(public.canopy_profiles.country,''),excluded.country);
 INSERT INTO public.canopy_cohort_memberships(user_id,cohort_key,status,source,metadata)
 VALUES(auth.uid(),x.cohort_key,'pending','application',jsonb_build_object('application_id',x.id,'application_reference',x.application_reference))
 ON CONFLICT(user_id,cohort_key) DO UPDATE SET metadata=coalesce(public.canopy_cohort_memberships.metadata,'{}'::jsonb)||excluded.metadata,updated_at=now()
 RETURNING id,status INTO v_mid,v_status;
 UPDATE public.womate_cohort_applications SET user_id=auth.uid(),membership_id=v_mid,status=CASE WHEN status='onboarding_complete' THEN status ELSE 'account_linked' END,updated_at=now() WHERE id=x.id RETURNING * INTO x;
 RETURN jsonb_build_object('ok',true,'reference',x.application_reference,'cohort_key',x.cohort_key,'status',x.status,'membership_status',v_status);
END $function$;
