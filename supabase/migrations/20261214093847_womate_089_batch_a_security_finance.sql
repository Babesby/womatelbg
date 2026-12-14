-- Release 08.9 Batch A: pin legacy scoring search paths without changing grading.
ALTER FUNCTION public.canopy_score_assignment(text,text,text) SET search_path TO pg_catalog, pg_temp;
ALTER FUNCTION public.canopy_score_band(integer) SET search_path TO pg_catalog, pg_temp;
ALTER FUNCTION public.canopy_assignment_auto_score(text,text,text) SET search_path TO pg_catalog, pg_temp;
ALTER FUNCTION public.canopy_auto_feedback(text,text,text,integer) SET search_path TO pg_catalog, pg_temp;

-- Financial validation: require explicit decisions and verified mutual consent.
CREATE OR REPLACE FUNCTION public.canopy_learner_decide_facilitation_terms(p_agreement uuid, p_accept boolean)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE a public.canopy_collaboration_fee_agreements%rowtype;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in'; END IF;
 IF p_accept IS NULL THEN RAISE EXCEPTION 'Explicit acceptance or decline required'; END IF;
 SELECT * INTO a FROM public.canopy_collaboration_fee_agreements WHERE id=p_agreement AND recipient_id=auth.uid() FOR UPDATE;
 IF NOT FOUND OR a.status<>'proposed' THEN RAISE EXCEPTION 'No pending agreement for your account'; END IF;
 UPDATE public.canopy_collaboration_fee_agreements SET status=CASE WHEN p_accept THEN 'learner_accepted' ELSE 'declined' END, learner_accepted_at=CASE WHEN p_accept THEN now() ELSE null END, closed_at=CASE WHEN p_accept THEN null ELSE now() END,updated_at=now() WHERE id=p_agreement;
 RETURN CASE WHEN p_accept THEN 'learner_accepted' ELSE 'declined' END;
END $function$;

CREATE OR REPLACE FUNCTION public.canopy_requester_decide_facilitation_terms(p_request uuid,p_token text,p_accept boolean)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path TO pg_catalog, extensions, public, auth, pg_temp AS $function$
DECLARE r public.canopy_public_collaboration_requests%rowtype; v_id uuid; v_owner uuid; v_email text;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in with your confirmed requester email'; END IF;
 IF p_accept IS NULL THEN RAISE EXCEPTION 'Explicit acceptance or decline required'; END IF;
 SELECT lower(btrim(email)) INTO v_email FROM auth.users WHERE id=auth.uid() AND email_confirmed_at IS NOT NULL;
 IF v_email IS NULL THEN RAISE EXCEPTION 'Email confirmation required'; END IF;
 SELECT * INTO r FROM public.canopy_public_collaboration_requests WHERE id=p_request AND status='accepted' AND access_token_hash=encode(digest(coalesce(p_token,''),'sha256'),'hex');
 IF NOT FOUND THEN RAISE EXCEPTION 'Private collaboration access unavailable'; END IF;
 IF v_email IS DISTINCT FROM lower(btrim(r.requester_email)) OR NOT EXISTS(SELECT 1 FROM public.canopy_collaboration_requester_email_checks e WHERE e.request_id=p_request AND e.verified_user_id=auth.uid()) THEN RAISE EXCEPTION 'Requester verified email ownership required'; END IF;
 SELECT id,recipient_id INTO v_id,v_owner FROM public.canopy_collaboration_fee_agreements WHERE request_id=p_request AND status='learner_accepted' AND learner_accepted_at IS NOT NULL FOR UPDATE;
 IF v_id IS NULL THEN RAISE EXCEPTION 'Awaiting learner agreement or no agreement proposed'; END IF;
 UPDATE public.canopy_collaboration_fee_agreements SET status=CASE WHEN p_accept THEN 'agreed' ELSE 'declined' END,requester_accepted_at=CASE WHEN p_accept THEN now() ELSE null END,closed_at=CASE WHEN p_accept THEN null ELSE now() END,updated_at=now() WHERE id=v_id;
 INSERT INTO public.canopy_notifications(user_id,type,title,body,link,fingerprint) VALUES(v_owner,'talent_fee_terms_response','Collaboration facilitation terms updated','The requester has '||CASE WHEN p_accept THEN 'accepted' ELSE 'declined' END||' the proposed WOMATE facilitation terms. No payment has been taken.','/canopy/talent','talent-fee-terms-response:'||v_id::text) ON CONFLICT(fingerprint) DO NOTHING;
 RETURN CASE WHEN p_accept THEN 'agreed' ELSE 'declined' END;
END $function$;

CREATE OR REPLACE FUNCTION public.canopy_finance_admin_create_invoice(p_agreement uuid,p_due_days integer DEFAULT 14)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE a public.canopy_collaboration_fee_agreements%rowtype; v_id uuid; amount numeric(14,2);
BEGIN
 IF auth.uid() IS NULL OR NOT coalesce(public.canopy_is_womate_admin(auth.uid()),false) THEN RAISE EXCEPTION 'WOMATE admin only'; END IF;
 IF p_due_days IS NULL OR p_due_days NOT BETWEEN 1 AND 90 THEN RAISE EXCEPTION 'Due days must be 1–90'; END IF;
 SELECT * INTO a FROM public.canopy_collaboration_fee_agreements WHERE id=p_agreement AND status='agreed';
 IF NOT FOUND OR a.learner_accepted_at IS NULL OR a.requester_accepted_at IS NULL THEN RAISE EXCEPTION 'Both parties must agree before invoicing'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.canopy_collaboration_closeouts WHERE agreement_id=p_agreement AND outcome='confirmed') THEN RAISE EXCEPTION 'Completion must be verified by both parties and admin'; END IF;
 amount:=round(a.deal_value*a.fee_rate/100,2);
 IF amount IS NULL OR amount<=0 THEN RAISE EXCEPTION 'Zero-fee engagements do not require payment'; END IF;
 INSERT INTO public.canopy_collaboration_invoices(agreement_id,invoice_amount,currency,status,due_at) VALUES(p_agreement,amount,a.currency,'draft',now()+make_interval(days=>p_due_days)) ON CONFLICT(agreement_id) DO NOTHING RETURNING id INTO v_id;
 IF v_id IS NULL THEN SELECT id INTO v_id FROM public.canopy_collaboration_invoices WHERE agreement_id=p_agreement; END IF;
 RETURN v_id;
END $function$;

CREATE OR REPLACE FUNCTION public.canopy_finance_admin_issue_invoice(p_invoice uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE i public.canopy_collaboration_invoices%rowtype; a public.canopy_collaboration_fee_agreements%rowtype;
BEGIN
 IF auth.uid() IS NULL OR NOT coalesce(public.canopy_is_womate_admin(auth.uid()),false) THEN RAISE EXCEPTION 'WOMATE admin only'; END IF;
 SELECT * INTO i FROM public.canopy_collaboration_invoices WHERE id=p_invoice FOR UPDATE;
 IF NOT FOUND OR i.status NOT IN ('draft','issued') THEN RAISE EXCEPTION 'Invoice cannot be issued'; END IF;
 SELECT * INTO a FROM public.canopy_collaboration_fee_agreements WHERE id=i.agreement_id;
 IF NOT FOUND OR a.status IS DISTINCT FROM 'agreed' OR a.learner_accepted_at IS NULL OR a.requester_accepted_at IS NULL OR NOT EXISTS(SELECT 1 FROM public.canopy_collaboration_closeouts WHERE agreement_id=a.id AND outcome='confirmed') THEN RAISE EXCEPTION 'Completion and mutual agreement required'; END IF;
 IF i.invoice_amount IS DISTINCT FROM round(a.deal_value*a.fee_rate/100,2) OR i.currency IS DISTINCT FROM a.currency OR i.invoice_amount<=0 THEN RAISE EXCEPTION 'Invoice does not match agreed terms'; END IF;
 UPDATE public.canopy_collaboration_invoices SET status='issued',issued_at=coalesce(issued_at,now()),updated_at=now() WHERE id=i.id;
 INSERT INTO public.canopy_notifications(user_id,type,title,body,link,fingerprint) VALUES(a.recipient_id,'talent_invoice_issued','WOMATE facilitation invoice issued','A fee invoice has been issued to the commissioning organisation following mutual agreement and confirmed deal completion. Your talent earnings are not deducted by WOMATE.','/canopy/talent','talent-invoice:'||i.id::text) ON CONFLICT(fingerprint) DO NOTHING;
 RETURN 'issued';
END $function$;
