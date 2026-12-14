-- Final launch readiness: null is not a decision and must never decline an offer.
CREATE OR REPLACE FUNCTION public.womate_accept_cohort_offer(p_reference text,p_email text,p_code text,p_accept boolean)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE x public.womate_cohort_applications%rowtype;
BEGIN
 IF p_accept IS NULL THEN RAISE EXCEPTION 'Explicit acceptance or decline required'; END IF;
 SELECT * INTO x FROM public.womate_cohort_applications WHERE application_reference=upper(trim(p_reference)) AND lower(email)=lower(trim(p_email)) FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Application not found'; END IF;
 IF x.status<>'selected' THEN RAISE EXCEPTION 'This application does not have an open offer'; END IF;
 IF x.offer_expires_at IS NOT NULL AND x.offer_expires_at<=now() THEN RAISE EXCEPTION 'This offer has expired'; END IF;
 IF x.offer_code_hash IS NULL OR md5(upper(trim(coalesce(p_code,''))))<>x.offer_code_hash THEN RAISE EXCEPTION 'Invalid offer code'; END IF;
 IF x.reviewer_note_private='WOMATE_EMAIL_FLOW_TEST' THEN
  RETURN jsonb_build_object('ok',true,'preview',true,'reference',x.application_reference,'status',CASE WHEN p_accept THEN 'preview_accepted' ELSE 'preview_declined' END,'next_step','preview_only');
 END IF;
 UPDATE public.womate_cohort_applications SET status=CASE WHEN p_accept THEN 'offer_accepted' ELSE 'offer_declined' END,offer_accepted_at=CASE WHEN p_accept THEN now() ELSE null END,offer_declined_at=CASE WHEN p_accept THEN null ELSE now() END,updated_at=now() WHERE id=x.id RETURNING * INTO x;
 RETURN jsonb_build_object('ok',true,'reference',x.application_reference,'status',x.status,'next_step',CASE WHEN p_accept THEN 'create_or_sign_in_canopy' ELSE 'complete' END);
END $function$;
