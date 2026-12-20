-- Recruitment email ownership is not a separate step for speakers, hosts or coordinators.
-- Private offer acceptance records possession of the issued email link; Canopy activation still
-- requires an authenticated, verified matching account and a confirmed appointment.
CREATE OR REPLACE FUNCTION private.womate_asia_team_require_confirmed_email()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
begin
 if new.cohort_key='she-leads-asia-c1-2027' and new.role_key='partners' and new.status is distinct from old.status and new.status in ('shortlisted','selected','accepted','appointed') and new.email_verified_at is null then raise exception 'Confirm applicant email ownership before progressing recruitment'; end if;
 return new;
end $function$;

CREATE OR REPLACE FUNCTION public.womate_asia_team_assign_module(p_id uuid, p_module text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$

DECLARE
    v_app private.womate_asia_team_applications%ROWTYPE;

BEGIN

    IF auth.uid() IS NULL
       OR NOT public.canopy_is_womate_admin(auth.uid()) THEN

        RAISE EXCEPTION 'Administrator access required';

    END IF;

    IF COALESCE(p_module,'') NOT IN
       ('01','02','03','04','05') THEN

        RAISE EXCEPTION 'Choose a valid programme module';

    END IF;

    SELECT *
    INTO v_app

    FROM private.womate_asia_team_applications

    WHERE id = p_id
      AND cohort_key = 'she-leads-asia-c1-2027'
      AND role_key IN ('coordinators','speakers','hosts')
      AND status IN ('shortlisted','selected')

    FOR UPDATE;

    IF NOT FOUND THEN

        RAISE EXCEPTION
        'Shortlisted or selected applicant required';

    END IF;

    IF EXISTS (

        SELECT 1
        FROM private.womate_asia_staff_offers

        WHERE application_id = p_id
          AND (
              accepted_at IS NOT NULL
              OR declined_at IS NOT NULL
              OR expires_at > now()
          )

    ) THEN

        RAISE EXCEPTION
        'Module cannot change while an active or decided offer exists';

    END IF;

    UPDATE private.womate_asia_team_applications

    SET module_id = p_module,
        module_confirmed_at = clock_timestamp(),
        module_confirmed_by = auth.uid(),
        updated_at = now(),
        reviewed_by = auth.uid()

    WHERE id = p_id;

    RETURN true;

END;

$function$;

CREATE OR REPLACE FUNCTION private.womate_asia_validate_offer_module()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$

BEGIN

    IF NOT EXISTS (

        SELECT 1
        FROM private.womate_asia_team_applications

        WHERE id = NEW.application_id
          AND cohort_key = 'she-leads-asia-c1-2027'
          AND role_key IN ('coordinators','speakers','hosts')
          AND module_id IN ('01','02','03','04','05')
          AND module_confirmed_at IS NOT NULL
          AND module_confirmed_by IS NOT NULL

    ) THEN

        RAISE EXCEPTION
        'Confirm a valid module before issuing an engagement offer';

    END IF;

    RETURN NEW;

END;

$function$;

CREATE OR REPLACE FUNCTION public.womate_asia_team_issue_offer(p_id uuid, p_terms text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare a private.womate_asia_team_applications%rowtype; t text; enabled boolean; v_role text; v_instructions text; v_session jsonb; v_schedule text;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if length(trim(coalesce(p_terms,''))) not between 30 and 4000 then raise exception 'Provide the agreed responsibilities and terms'; end if;
 select * into a from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' and role_key in ('coordinators','hosts','speakers') and status='selected' for update;
 if not found then raise exception 'Selected staff application required'; end if;
 if a.module_confirmed_at is null or a.module_confirmed_by is null or coalesce(a.module_id,'') not in ('01','02','03','04','05') then raise exception 'Confirm the final module before issuing the offer'; end if;
 v_role:=case a.role_key when 'speakers' then 'Guest Speaker' when 'hosts' then 'Programme Host / Moderator' else 'Learning Experience Coordinator' end;
 v_instructions:=case a.role_key when 'speakers' then 'Prepare the agreed presentation, practical insights and module-specific learning challenge. WOMATE will coordinate rehearsal and broadcast arrangements.'
 when 'hosts' then 'Prepare introductions, speaker transitions and moderation responsibilities. WOMATE will coordinate session instructions and private joining arrangements. Host appointments do not grant Canopy staff access.'
 else 'Guide your assigned module and support learner engagement. Once WOMATE confirms your appointment, sign in using this same email and activate your appointment at https://www.womate.org/canopy/team-access. Do not attempt activation before confirmation.' end;
 select delivery_rules->'live_sessions'->a.module_id into v_session from public.canopy_programme_cohorts where cohort_key=a.cohort_key;
 v_schedule:=case when nullif(v_session->>'starts_at','') is not null and nullif(v_session->>'ends_at','') is not null then to_char((v_session->>'starts_at')::timestamptz at time zone 'UTC','FMDay, DD FMMonth YYYY HH24:MI')||' – '||to_char((v_session->>'ends_at')::timestamptz at time zone 'UTC','HH24:MI')||' GMT' else 'Session timing to be confirmed by WOMATE' end;
 if exists(select 1 from private.womate_asia_staff_offers where application_id=a.id and (accepted_at is not null or declined_at is not null or expires_at>now())) then raise exception 'An active or decided offer already exists'; end if;
 t:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
 insert into private.womate_asia_staff_offers(application_id,token_hash,terms,expires_at,issued_by)
 values(a.id,encode(sha256(convert_to(t,'UTF8')),'hex'),trim(p_terms),now()+interval '14 days',auth.uid()) on conflict(application_id) do update set token_hash=excluded.token_hash,terms=excluded.terms,expires_at=excluded.expires_at,issued_by=excluded.issued_by,issued_at=now(),accepted_at=null,declined_at=null;
 select c.enabled into enabled from private.womate_asia_team_mail_config c where singleton;
 insert into public.womate_admissions_email_queue(application_id,recruitment_application_id,cohort_key,recipient_email,recipient_name,template_key,subject,payload,event_key,next_attempt_at)
 select null,a.id,a.cohort_key,a.email,a.full_name,template_key,replace(subject_template,'{{role_label}}',v_role),
 jsonb_build_object('offer_url','https://www.womate.org/she-leads/asia/'||a.role_key||'#staff-offer='||t,'name',a.full_name,'role_label',v_role,'module_label','Module '||a.module_id,'session_schedule',v_schedule,'role_instructions',v_instructions),
 'asia-team:'||a.id::text||':offer:'||left(encode(sha256(convert_to(t,'UTF8')),'hex'),16),case when enabled then now() else 'infinity'::timestamptz end
 from public.womate_admissions_email_templates where template_key='asia_team_offer' and active;
 if not found then raise exception 'Offer email template unavailable'; end if;
 return true;
end $function$;

CREATE OR REPLACE FUNCTION public.womate_asia_team_view_offer(p_token text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if p_token is null or p_token !~ '^[0-9a-f]{64}$' then return null; end if;
 return (select jsonb_build_object('terms',o.terms,'role',a.role_key,'module',a.module_id,'expires_at',o.expires_at)
 from private.womate_asia_staff_offers o join private.womate_asia_team_applications a on a.id=o.application_id
 where o.token_hash=encode(sha256(convert_to(p_token,'UTF8')),'hex') and o.accepted_at is null and o.declined_at is null and o.expires_at>now()
 and a.cohort_key='she-leads-asia-c1-2027' and a.status='selected');
end $function$;

CREATE OR REPLACE FUNCTION public.womate_asia_team_accept_offer(p_token text, p_agree boolean)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE aid uuid; h text;
BEGIN
 IF p_agree IS DISTINCT FROM true OR p_token IS NULL OR p_token !~ '^[0-9a-f]{64}$' THEN RETURN false; END IF;
 h:=encode(sha256(convert_to(p_token,'UTF8')),'hex');
 SELECT a.id INTO aid FROM private.womate_asia_team_applications a JOIN private.womate_asia_staff_offers o ON o.application_id=a.id
 WHERE o.token_hash=h AND o.accepted_at IS NULL AND o.declined_at IS NULL AND o.expires_at>now()
 AND a.cohort_key='she-leads-asia-c1-2027' AND a.status='selected' FOR UPDATE OF a;
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE private.womate_asia_staff_offers SET accepted_at=now() WHERE application_id=aid AND token_hash=h AND accepted_at IS NULL AND declined_at IS NULL AND expires_at>now();
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE private.womate_asia_team_applications SET status='accepted',email_verified_at=coalesce(email_verified_at,now()),updated_at=now() WHERE id=aid AND status='selected';
 RETURN FOUND;
END $function$;

CREATE OR REPLACE FUNCTION public.womate_asia_team_decline_offer(p_token text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE aid uuid; h text;
BEGIN
 IF p_token IS NULL OR p_token !~ '^[0-9a-f]{64}$' THEN RETURN false; END IF;
 h:=encode(sha256(convert_to(p_token,'UTF8')),'hex');
 SELECT a.id INTO aid FROM private.womate_asia_team_applications a JOIN private.womate_asia_staff_offers o ON o.application_id=a.id
 WHERE o.token_hash=h AND o.accepted_at IS NULL AND o.declined_at IS NULL AND o.expires_at>now()
 AND a.status='selected' AND a.cohort_key='she-leads-asia-c1-2027' FOR UPDATE OF a;
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE private.womate_asia_staff_offers SET declined_at=now() WHERE application_id=aid AND token_hash=h AND accepted_at IS NULL AND declined_at IS NULL AND expires_at>now();
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE private.womate_asia_team_applications SET status='closed',updated_at=now() WHERE id=aid AND status='selected';
 RETURN FOUND;
END $function$;

CREATE OR REPLACE FUNCTION private.womate_asia_team_queue_event(p_app private.womate_asia_team_applications, p_event text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_key text; v_label text; v_enabled boolean; v_rows integer;
BEGIN
 IF p_app.cohort_key<>'she-leads-asia-c1-2027' OR p_app.role_key NOT IN ('hosts','speakers','coordinators','partners') OR p_event IS DISTINCT FROM 'rejected' OR (p_app.role_key='partners' AND p_app.email_verified_at IS NULL) THEN RETURN false; END IF;
 IF p_app.email !~ '^[A-Za-z0-9.!#$%&''*+/=?^_~|-]+@[A-Za-z0-9-]+([.][A-Za-z0-9-]+)+$' OR length(p_app.email)>254 THEN RETURN false; END IF;
 v_key:='asia-team:'||p_app.id::text||':rejected';
 IF EXISTS(SELECT 1 FROM public.womate_admissions_email_queue WHERE event_key=v_key) THEN RETURN true; END IF;
 v_label:=CASE p_app.role_key WHEN 'hosts' THEN 'Programme Host / Moderator' WHEN 'speakers' THEN 'Guest Speaker' WHEN 'coordinators' THEN 'Learning Experience Coordinator' ELSE 'University and Institutional Partner' END;
 SELECT enabled INTO v_enabled FROM private.womate_asia_team_mail_config WHERE singleton;
 INSERT INTO public.womate_admissions_email_queue(application_id,recruitment_application_id,cohort_key,recipient_email,recipient_name,template_key,subject,payload,event_key,next_attempt_at)
 SELECT null,p_app.id,p_app.cohort_key,p_app.email,p_app.full_name,t.template_key,t.subject_template,jsonb_build_object('role_label',v_label),v_key,CASE WHEN v_enabled THEN now() ELSE 'infinity'::timestamptz END
 FROM public.womate_admissions_email_templates t WHERE t.template_key='asia_team_rejected' AND t.active
 ON CONFLICT(event_key) DO NOTHING;
 GET DIAGNOSTICS v_rows=ROW_COUNT;
 RETURN v_rows>0;
END $function$;

-- Re-enable role-specific offers and unsuccessful notices; retired messages remain cancelled.
UPDATE private.womate_asia_team_mail_config SET enabled=true WHERE singleton;
UPDATE public.womate_admissions_email_queue q SET next_attempt_at=now(),updated_at=now()
WHERE q.recruitment_application_id IS NOT NULL AND q.template_key IN ('asia_team_offer','asia_team_rejected') AND q.status IN ('pending','failed') AND q.next_attempt_at='infinity'::timestamptz;
