-- WOMATE owner-approved 20 December 2026: one role-specific engagement email.
-- Retain recruitment applications, audit rows, manual email ownership verification and appointment security.
CREATE OR REPLACE FUNCTION private.womate_asia_team_queue_event(p_app private.womate_asia_team_applications, p_event text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $fn$
DECLARE v_key text; v_label text; v_enabled boolean; v_rows integer;
BEGIN
 IF p_app.cohort_key<>'she-leads-asia-c1-2027' OR p_app.role_key NOT IN ('hosts','speakers','coordinators','partners') OR p_event IS DISTINCT FROM 'rejected' OR p_app.email_verified_at IS NULL THEN RETURN false; END IF;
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
END $fn$;
CREATE OR REPLACE FUNCTION private.womate_asia_team_mail_trigger()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $fn$
BEGIN
 IF NEW.cohort_key <> 'she-leads-asia-c1-2027' OR TG_OP <> 'UPDATE' THEN RETURN NEW; END IF;
 IF NEW.status IS DISTINCT FROM OLD.status THEN
   IF NEW.status='rejected' THEN
     PERFORM private.womate_asia_team_queue_event(NEW,'rejected');
   ELSIF NEW.status='closed' THEN
     UPDATE public.womate_admissions_email_queue SET status='cancelled',payload=payload-'verification_url'-'offer_url',updated_at=now()
     WHERE recruitment_application_id=NEW.id AND status IN ('pending','failed');
   END IF;
 END IF;
 RETURN NEW;
END $fn$;
CREATE OR REPLACE FUNCTION private.womate_asia_appointment_communications()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$

DECLARE

    v_session jsonb;
    v_start timestamptz;
    v_end timestamptz;

    v_role text;
    v_instructions text;
    v_schedule text;
    v_calendar text;
    v_cta text;
    v_enabled boolean;

BEGIN

    IF NEW.cohort_key <> 'she-leads-asia-c1-2027'
       OR NEW.status <> 'appointed'
       OR OLD.status = NEW.status
       OR NEW.role_key NOT IN (
           'coordinators',
           'speakers',
           'hosts'
       ) THEN

        RETURN NEW;

    END IF;

    IF NEW.email_verified_at IS NULL THEN

        RAISE EXCEPTION 'Verified appointment email required';

    END IF;

    IF NOT EXISTS (

        SELECT 1
        FROM private.womate_asia_staff_offers

        WHERE application_id = NEW.id
          AND accepted_at IS NOT NULL
          AND declined_at IS NULL

    ) THEN

        RAISE EXCEPTION 'Accepted engagement offer required';

    END IF;

    IF NEW.module_confirmed_at IS NULL OR NEW.module_confirmed_by IS NULL
       OR COALESCE(NEW.module_id,'') NOT IN
       ('01','02','03','04','05') THEN

        RAISE EXCEPTION 'Confirmed module required';

    END IF;

    -- The appointment is recorded internally, never followed by a redundant email.
    -- Preserve the same host session/approved sheet guard formerly enforced by the queue snapshot.
    IF NEW.role_key='hosts' THEN
      v_session:=private.womate_host_mail_content(NEW.full_name,NEW.module_id,false);
      IF NOT coalesce((v_session->>'guide_approved')::boolean,false)
         OR NOT coalesce((v_session->>'session_ready')::boolean,false) THEN
        RAISE EXCEPTION 'Configure the host module session and approve the host session sheet before confirming appointment';
      END IF;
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
 select * into a from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' and role_key in ('coordinators','hosts','speakers') and status='selected' and email_verified_at is not null for update;
 if not found then raise exception 'Verified selected staff application required'; end if;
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

CREATE OR REPLACE FUNCTION public.womate_asia_team_queue_receipt(p_id uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare a private.womate_asia_team_applications%rowtype;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 select * into a from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' and status='received' for update;
 if not found then return false; end if;
 return false; -- Automatic receipt and verification emails are retired.
end $function$;

UPDATE public.womate_admissions_email_templates SET active=false,updated_at=now()
WHERE template_key IN ('asia_team_verify','asia_team_received','asia_team_shortlisted','asia_team_selected','asia_team_appointed','asia_team_staff_onboarding');
UPDATE public.womate_admissions_email_queue SET status='cancelled',next_attempt_at='infinity'::timestamptz,payload=payload-'verification_url',last_error='Retired by programme owner 2026-12-20; not sent',updated_at=now()
WHERE recruitment_application_id IS NOT NULL AND template_key IN ('asia_team_verify','asia_team_received','asia_team_shortlisted','asia_team_selected','asia_team_appointed','asia_team_staff_onboarding') AND status IN ('pending','failed');
UPDATE public.womate_admissions_email_templates
SET subject_template='WOMATE She Leads Asia 2027 — selected as {{role_label}}',heading='Your proposed WOMATE engagement',
body_template=E'Dear {{name}},\n\nWe are pleased to inform you that WOMATE has selected you for a proposed voluntary engagement as {{role_label}} in She Leads Asia 2027.\n\nAssignment: {{module_label}}\nSession: {{session_schedule}}\n\n{{role_instructions}}\n\nPlease review the agreed responsibilities and terms through your private link. Accept or decline within the stated deadline. Acceptance does not itself grant Canopy access or constitute final appointment. WOMATE will record final appointment internally once the required checks are complete.',
cta_label='Review and respond to engagement',cta_path='{{offer_url}}',active=true,updated_at=now()
WHERE template_key='asia_team_offer';
