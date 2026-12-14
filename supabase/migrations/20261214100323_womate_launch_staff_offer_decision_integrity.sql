-- Staff offer decisions must match the current, undecided token at write time.
CREATE OR REPLACE FUNCTION public.womate_asia_team_accept_offer(p_token text,p_agree boolean)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE aid uuid; h text;
BEGIN
 IF p_agree IS DISTINCT FROM true OR p_token IS NULL OR p_token !~ '^[0-9a-f]{64}$' THEN RETURN false; END IF;
 h:=encode(sha256(convert_to(p_token,'UTF8')),'hex');
 SELECT a.id INTO aid FROM private.womate_asia_team_applications a JOIN private.womate_asia_staff_offers o ON o.application_id=a.id
 WHERE o.token_hash=h AND o.accepted_at IS NULL AND o.declined_at IS NULL AND o.expires_at>now()
 AND a.cohort_key='she-leads-asia-c1-2027' AND a.status='selected' AND a.email_verified_at IS NOT NULL FOR UPDATE OF a;
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE private.womate_asia_staff_offers SET accepted_at=now() WHERE application_id=aid AND token_hash=h AND accepted_at IS NULL AND declined_at IS NULL AND expires_at>now();
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE private.womate_asia_team_applications SET status='accepted',updated_at=now() WHERE id=aid AND status='selected';
 RETURN FOUND;
END $function$;

CREATE OR REPLACE FUNCTION public.womate_asia_team_decline_offer(p_token text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE aid uuid; h text;
BEGIN
 IF p_token IS NULL OR p_token !~ '^[0-9a-f]{64}$' THEN RETURN false; END IF;
 h:=encode(sha256(convert_to(p_token,'UTF8')),'hex');
 SELECT a.id INTO aid FROM private.womate_asia_team_applications a JOIN private.womate_asia_staff_offers o ON o.application_id=a.id
 WHERE o.token_hash=h AND o.accepted_at IS NULL AND o.declined_at IS NULL AND o.expires_at>now()
 AND a.status='selected' AND a.cohort_key='she-leads-asia-c1-2027' AND a.email_verified_at IS NOT NULL FOR UPDATE OF a;
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE private.womate_asia_staff_offers SET declined_at=now() WHERE application_id=aid AND token_hash=h AND accepted_at IS NULL AND declined_at IS NULL AND expires_at>now();
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE private.womate_asia_team_applications SET status='closed',updated_at=now() WHERE id=aid AND status='selected';
 RETURN FOUND;
END $function$;
