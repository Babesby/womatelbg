-- Launch closure: protect system notifications from client content changes and
-- prevent incomplete or mismatched mail delivery confirmations.
REVOKE UPDATE, TRUNCATE, TRIGGER, REFERENCES ON public.canopy_notifications FROM PUBLIC, anon, authenticated;
GRANT UPDATE (read_at, cleared_at) ON public.canopy_notifications TO authenticated;

CREATE OR REPLACE FUNCTION public.womate_mail_confirm_offer_delivery(p_queue uuid,p_gmail_message_id text,p_sent_at timestamptz,p_acceptance_days integer DEFAULT 7)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE q public.womate_admissions_email_queue%rowtype;
        a public.womate_cohort_applications%rowtype;
        expiry timestamptz;
BEGIN
 IF p_gmail_message_id IS NULL OR length(trim(p_gmail_message_id))<3 THEN RAISE EXCEPTION 'Gmail message ID required'; END IF;
 IF p_acceptance_days IS NULL OR p_acceptance_days NOT BETWEEN 1 AND 14 THEN RAISE EXCEPTION 'Invalid acceptance period'; END IF;
 IF p_sent_at IS NULL OR p_sent_at > now()+interval '5 minutes' OR p_sent_at < now()-interval '2 hours' THEN RAISE EXCEPTION 'Invalid delivery time'; END IF;
 SELECT * INTO q FROM public.womate_admissions_email_queue WHERE id=p_queue FOR UPDATE;
 IF NOT FOUND OR q.status<>'sending' THEN RAISE EXCEPTION 'Message not in sending state'; END IF;
 SELECT * INTO a FROM public.womate_cohort_applications WHERE id=q.application_id FOR UPDATE;
 IF NOT FOUND OR a.cohort_key IS DISTINCT FROM q.cohort_key OR lower(trim(a.email)) IS DISTINCT FROM lower(trim(q.recipient_email)) THEN RAISE EXCEPTION 'Application mismatch'; END IF;
 expiry:=p_sent_at+make_interval(days=>p_acceptance_days);
 IF q.template_key='selected' THEN
   IF a.status<>'selected' THEN RAISE EXCEPTION 'Selected status required'; END IF;
   UPDATE public.womate_cohort_applications SET offer_expires_at=expiry,decision_email_status='sent',decision_email_sent_at=p_sent_at,updated_at=now() WHERE id=a.id;
   UPDATE public.womate_selected_card_invites SET expires_at=expiry WHERE lower(email)=lower(a.email) AND programme_slug=a.cohort_key AND status='active' AND code_hash=a.offer_code_hash;
 ELSE
   UPDATE public.womate_cohort_applications SET decision_email_status='sent',decision_email_sent_at=p_sent_at,updated_at=now() WHERE id=a.id;
 END IF;
 UPDATE public.womate_admissions_email_queue SET status='sent',sent_at=p_sent_at,gmail_message_id=p_gmail_message_id,last_error=null,updated_at=now() WHERE id=q.id;
 RETURN jsonb_build_object('ok',true,'queue_id',q.id,'offer_expires_at',CASE WHEN q.template_key='selected' THEN expiry ELSE null END);
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.womate_mail_confirm_offer_delivery(uuid,text,timestamptz,integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.womate_mail_confirm_offer_delivery(uuid,text,timestamptz,integer) TO service_role;
