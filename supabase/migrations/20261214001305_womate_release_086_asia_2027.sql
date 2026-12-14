-- WOMATE Release 08.6 — consolidated Asia 2027 release.
-- Original fourteen release units are retained as ordered sections.
-- Target: bwnwhsvssgponrzvwlpt. Do not replay historical ledger discrepancies.
BEGIN;
SET LOCAL lock_timeout='3s';
SET LOCAL statement_timeout='45s';
LOCK TABLE private.womate_asia_team_applications, private.womate_asia_staff_offers IN SHARE ROW EXCLUSIVE MODE;
DO $release_preflight$
BEGIN
 IF auth.uid() IS NOT NULL THEN RAISE EXCEPTION 'Expected a migration connection, not a learner identity'; END IF;
 IF EXISTS(SELECT 1 FROM private.womate_asia_staff_offers)
    OR EXISTS(SELECT 1 FROM private.womate_asia_team_applications
      WHERE cohort_key='she-leads-asia-c1-2027' AND status IN ('shortlisted','selected','accepted','appointed'))
 THEN RAISE EXCEPTION 'Recruitment changed since review: stop before module confirmation changes'; END IF;
 IF EXISTS(SELECT 1 FROM public.canopy_cohort_staff_assignments
    WHERE cohort_key='she-leads-asia-c1-2027' AND staff_role='programme_coordinator' AND status='active')
    OR EXISTS(SELECT 1 FROM public.canopy_2027_submissions WHERE cohort_key='she-leads-asia-c1-2027')
    OR EXISTS(SELECT 1 FROM public.canopy_certificates WHERE cohort_key='she-leads-asia-c1-2027')
 THEN RAISE EXCEPTION 'Asia academic or staff records changed since review'; END IF;
 IF (SELECT enabled FROM private.womate_asia_team_mail_config WHERE singleton) IS DISTINCT FROM false
 THEN RAISE EXCEPTION 'Recruitment mail must remain paused during release'; END IF;
 IF EXISTS(SELECT 1 FROM pg_constraint WHERE conname='canopy_2027_structured_marks_valid')
    OR to_regprocedure('public.womate_asia_claim_staff_appointment()') IS NOT NULL
    OR to_regprocedure('public.canopy_mark_collaboration_read_v2(uuid,uuid)') IS NOT NULL
 THEN RAISE EXCEPTION 'Part of release already present: investigate before retrying'; END IF;
 IF (SELECT delivery_rules->>'graduation_date' FROM public.canopy_programme_cohorts WHERE cohort_key='she-leads-asia-c1-2027') IS DISTINCT FROM '2027-04-12'
 THEN RAISE EXCEPTION 'Unexpected pre-release Asia graduation date'; END IF;
 IF (SELECT count(*) FROM cron.job WHERE jobname='womate-asia-climate-mission-matching' AND active
   AND schedule='*/15 * * * *' AND command='select private.asia_mission_match();')<>1
 THEN RAISE EXCEPTION 'Asia matching scheduler changed'; END IF;
 PERFORM set_config('womate.release086_legacy_verify_hash',md5(pg_get_functiondef('public.womate_verify_certificate(text)'::regprocedure)),true);
 PERFORM set_config('womate.release086_africa_rules_hash',coalesce((SELECT md5(delivery_rules::text) FROM public.canopy_programme_cohorts WHERE cohort_key='she-leads-climate-c3-2027'),'missing'),true);
 PERFORM set_config('womate.release086_asia_other_rules_hash',(SELECT md5((delivery_rules-'graduation_date')::text) FROM public.canopy_programme_cohorts WHERE cohort_key='she-leads-asia-c1-2027'),true);
END;
$release_preflight$;

-- Original release migration: 20261213210000_asia_automatic_staff_onboarding
-- WOMATE Release 08.6D
-- Appointment-linked automatic coordinator access.
-- Asia 2027 only. Historical cohorts are unaffected.



-- Separate the applicant's preferred module from the administrator's confirmation.
ALTER TABLE private.womate_asia_team_applications
 ADD COLUMN IF NOT EXISTS module_confirmed_at timestamptz,
 ADD COLUMN IF NOT EXISTS module_confirmed_by uuid;


CREATE OR REPLACE FUNCTION
private.womate_asia_auto_activate_coordinator()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$

DECLARE
    v_user uuid;
    v_region text;
    v_module text;

BEGIN

    IF NEW.cohort_key <> 'she-leads-asia-c1-2027'
       OR NEW.role_key <> 'coordinators'
       OR NEW.status <> 'appointed'
       OR OLD.status = NEW.status THEN

        RETURN NEW;

    END IF;

    IF NEW.email_verified_at IS NULL THEN

        RAISE EXCEPTION
        'Verify the applicant email before appointment';

    END IF;

    IF NOT EXISTS (
        SELECT 1
        FROM private.womate_asia_staff_offers
        WHERE application_id = NEW.id
          AND accepted_at IS NOT NULL
          AND declined_at IS NULL
    ) THEN

        RAISE EXCEPTION
        'Accepted digital appointment offer required';

    END IF;

    IF NEW.module_confirmed_at IS NULL OR NEW.module_confirmed_by IS NULL
       OR COALESCE(NEW.module_id, '') NOT IN
       ('01','02','03','04','05') THEN

        RAISE EXCEPTION
        'Confirm the coordinator module before appointment';

    END IF;

    v_module := 'module-' || NEW.module_id;

    SELECT id
    INTO v_user
    FROM auth.users
    WHERE lower(email) = lower(trim(NEW.email))
      AND email_confirmed_at IS NOT NULL
      AND deleted_at IS NULL
    LIMIT 1;

    -- Applicants without a verified account must use
    -- the email-bound activation process.

    IF v_user IS NULL THEN
        RETURN NEW;
    END IF;

    SELECT region
    INTO v_region
    FROM public.canopy_programme_cohorts
    WHERE cohort_key = NEW.cohort_key;

    IF v_region IS NULL THEN
        RAISE EXCEPTION 'Programme region is missing';
    END IF;

    -- Do not silently overwrite an existing assignment
    -- or reactivate suspended staff.

    IF EXISTS (
        SELECT 1
        FROM public.canopy_cohort_staff_assignments
        WHERE cohort_key = NEW.cohort_key
          AND user_id = v_user
          AND staff_role = 'programme_coordinator'
          AND (
            module_id IS DISTINCT FROM v_module
            OR status IS DISTINCT FROM 'active'
          )
    ) THEN

        RAISE EXCEPTION
        'Existing staff assignment requires administrator review';

    END IF;

    INSERT INTO public.canopy_cohort_staff_assignments (
        cohort_key,
        user_id,
        staff_role,
        region_scope,
        module_id,
        status
    )
    VALUES (
        NEW.cohort_key,
        v_user,
        'programme_coordinator',
        v_region,
        v_module,
        'active'
    )
    ON CONFLICT (
        cohort_key,
        user_id,
        staff_role
    ) DO NOTHING;

    RETURN NEW;

END;

$function$;

REVOKE ALL ON FUNCTION
private.womate_asia_auto_activate_coordinator()
FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS
womate_asia_auto_activate_coordinator
ON private.womate_asia_team_applications;

CREATE TRIGGER
womate_asia_auto_activate_coordinator

AFTER UPDATE OF status
ON private.womate_asia_team_applications

FOR EACH ROW

EXECUTE FUNCTION
private.womate_asia_auto_activate_coordinator();


-- Original release migration: 20261213211000_asia_staff_self_activation
CREATE OR REPLACE FUNCTION
public.womate_asia_claim_staff_appointment()

RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''

AS $function$

DECLARE

    v_user uuid := auth.uid();
    v_email text;
    v_region text;
    v_module text;

    v_app private.womate_asia_team_applications%ROWTYPE;

BEGIN

    IF v_user IS NULL THEN
        RAISE EXCEPTION 'Sign in to activate your appointment';
    END IF;

    SELECT lower(trim(email))
    INTO v_email
    FROM auth.users
    WHERE id = v_user
      AND email_confirmed_at IS NOT NULL
      AND deleted_at IS NULL;

    IF v_email IS NULL THEN

        RAISE EXCEPTION
        'Verify your account email before activating access';

    END IF;

    SELECT a.*
    INTO v_app

    FROM private.womate_asia_team_applications a

    JOIN private.womate_asia_staff_offers o
      ON o.application_id = a.id

    WHERE a.cohort_key = 'she-leads-asia-c1-2027'
      AND a.role_key = 'coordinators'
      AND a.status = 'appointed'
      AND a.email_verified_at IS NOT NULL
      AND lower(trim(a.email)) = v_email
      AND o.accepted_at IS NOT NULL
      AND o.declined_at IS NULL

    ORDER BY a.updated_at DESC

    LIMIT 1

    FOR UPDATE OF a;

    IF NOT FOUND THEN

        RAISE EXCEPTION
        'No confirmed coordinator appointment for your verified email';

    END IF;

    IF v_app.module_confirmed_at IS NULL OR v_app.module_confirmed_by IS NULL
       OR COALESCE(v_app.module_id,'') NOT IN
       ('01','02','03','04','05') THEN

        RAISE EXCEPTION
        'Your module assignment is awaiting confirmation';

    END IF;

    v_module := 'module-' || v_app.module_id;

    SELECT region
    INTO v_region

    FROM public.canopy_programme_cohorts

    WHERE cohort_key = v_app.cohort_key;

    IF v_region IS NULL THEN
        RAISE EXCEPTION 'Programme region unavailable';
    END IF;

    INSERT INTO public.canopy_cohort_staff_assignments (
        cohort_key,
        user_id,
        staff_role,
        region_scope,
        module_id,
        status
    )

    VALUES (
        v_app.cohort_key,
        v_user,
        'programme_coordinator',
        v_region,
        v_module,
        'active'
    )

    ON CONFLICT (
        cohort_key,
        user_id,
        staff_role
    ) DO NOTHING;

    IF NOT EXISTS (

        SELECT 1

        FROM public.canopy_cohort_staff_assignments

        WHERE cohort_key = v_app.cohort_key
          AND user_id = v_user
          AND staff_role = 'programme_coordinator'
          AND module_id = v_module
          AND status = 'active'

    ) THEN

        RAISE EXCEPTION
        'Existing staff access requires administrator review';

    END IF;

    -- Revoke unused legacy activation codes
    -- belonging to this appointment.

    UPDATE private.womate_2027_staff_codes

    SET revoked_at = now()

    WHERE recruitment_application_id = v_app.id
      AND redeemed_at IS NULL
      AND revoked_at IS NULL;

    RETURN jsonb_build_object(
        'activated', true,
        'cohort_key', v_app.cohort_key,
        'staff_role', 'programme_coordinator',
        'module_id', v_module
    );

END;

$function$;

REVOKE ALL ON FUNCTION
public.womate_asia_claim_staff_appointment()
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION
public.womate_asia_claim_staff_appointment()
TO authenticated;


-- Original release migration: 20261213212000_asia_confirm_appointment_module
CREATE OR REPLACE FUNCTION
public.womate_asia_team_assign_module(
    p_id uuid,
    p_module text
)

RETURNS boolean

LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''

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
      AND email_verified_at IS NOT NULL

    FOR UPDATE;

    IF NOT FOUND THEN

        RAISE EXCEPTION
        'Verified shortlisted or selected applicant required';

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

REVOKE ALL ON FUNCTION
public.womate_asia_team_assign_module(uuid,text)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION
public.womate_asia_team_assign_module(uuid,text)
TO authenticated;


CREATE OR REPLACE FUNCTION
private.womate_asia_validate_offer_module()

RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''

AS $function$

BEGIN

    IF NOT EXISTS (

        SELECT 1
        FROM private.womate_asia_team_applications

        WHERE id = NEW.application_id
          AND cohort_key = 'she-leads-asia-c1-2027'
          AND role_key IN ('coordinators','speakers','hosts')
          AND email_verified_at IS NOT NULL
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

REVOKE ALL ON FUNCTION
private.womate_asia_validate_offer_module()
FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS
womate_asia_validate_offer_module
ON private.womate_asia_staff_offers;

CREATE TRIGGER
womate_asia_validate_offer_module

BEFORE INSERT OR UPDATE OF terms, token_hash

ON private.womate_asia_staff_offers

FOR EACH ROW

EXECUTE FUNCTION
private.womate_asia_validate_offer_module();


-- Scope appointment closure to recruitment staff; retain existing partner transitions.
DO $patch$
DECLARE d text; anchor text;
BEGIN
 SELECT pg_get_functiondef('public.womate_asia_team_decide(uuid,text,text)'::regprocedure) INTO d;
 anchor := '(old_status=''accepted'' and p_status in (''appointed'',''closed''))';
 IF strpos(d,anchor)=0 THEN RAISE EXCEPTION 'Recruitment decision definition changed'; END IF;
 EXECUTE replace(d,anchor,anchor ||
  ' or (old_status=''appointed'' and p_status=''closed'' and exists(select 1 from private.womate_asia_team_applications where id=p_id and role_key in (''coordinators'',''speakers'',''hosts'')))');
END;
$patch$;
CREATE OR REPLACE FUNCTION private.womate_asia_close_staff_appointment()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=''
AS $function$
BEGIN
 IF new.cohort_key='she-leads-asia-c1-2027'
    AND new.role_key IN ('coordinators','speakers','hosts')
    AND old.status='appointed' AND new.status='closed' THEN
   UPDATE private.womate_2027_staff_codes SET revoked_at=clock_timestamp()
   WHERE recruitment_application_id=new.id AND redeemed_at IS NULL AND revoked_at IS NULL;
   IF new.role_key='coordinators' THEN
     UPDATE public.canopy_cohort_staff_assignments s SET status='inactive'
     WHERE s.cohort_key=new.cohort_key AND s.staff_role='programme_coordinator'
       AND s.module_id='module-'||new.module_id AND s.status='active'
       AND EXISTS(SELECT 1 FROM auth.users u WHERE u.id=s.user_id
         AND lower(btrim(u.email))=lower(btrim(new.email)));
   END IF;
 END IF;
 RETURN new;
END;
$function$;
REVOKE ALL ON FUNCTION private.womate_asia_close_staff_appointment() FROM public,anon,authenticated;
DROP TRIGGER IF EXISTS womate_asia_close_staff_appointment ON private.womate_asia_team_applications;
CREATE TRIGGER womate_asia_close_staff_appointment
AFTER UPDATE OF status ON private.womate_asia_team_applications
FOR EACH ROW EXECUTE FUNCTION private.womate_asia_close_staff_appointment();


-- Original release migration: 20261213213000_asia_appointment_communications
-- =====================================================
-- WOMATE ASIA 2027
-- Appointment communications and calendar information
-- =====================================================

CREATE OR REPLACE FUNCTION
private.womate_asia_appointment_communications()

RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''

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

    SELECT delivery_rules
           -> 'live_sessions'
           -> NEW.module_id

    INTO v_session

    FROM public.canopy_programme_cohorts

    WHERE cohort_key = NEW.cohort_key;

    v_start := NULLIF(
        v_session->>'starts_at',''
    )::timestamptz;

    v_end := NULLIF(
        v_session->>'ends_at',''
    )::timestamptz;

    v_schedule := 'Session schedule will be confirmed separately.';

    v_calendar := '';

    IF v_start IS NOT NULL
       AND v_end IS NOT NULL
       AND v_end > v_start THEN

        v_schedule :=

            to_char(
                v_start AT TIME ZONE 'UTC',
                'FMDay, DD FMMonth YYYY'
            )

            || ', '

            || to_char(
                v_start AT TIME ZONE 'UTC',
                'HH24:MI'
            )

            || ' - '

            || to_char(
                v_end AT TIME ZONE 'UTC',
                'HH24:MI'
            )

            || ' GMT';

        v_calendar :=

            'https://calendar.google.com/calendar/render'

            || '?action=TEMPLATE'

            || '&text=WOMATE%20She%20Leads%20Asia%20Module%20'

            || NEW.module_id

            || '&dates='

            || to_char(
                v_start AT TIME ZONE 'UTC',
                'YYYYMMDD"T"HH24MISS"Z"'
            )

            || '/'

            || to_char(
                v_end AT TIME ZONE 'UTC',
                'YYYYMMDD"T"HH24MISS"Z"'
            )

            || '&details=Confirmed%20WOMATE%20programme%20session';

    END IF;

    CASE NEW.role_key

        WHEN 'coordinators' THEN

            v_role := 'Learning Experience Coordinator';

            v_cta := 'https://www.womate.org/canopy/team-access';

            v_instructions :=
                'Sign in or create your Canopy account using this appointment email. '
                || 'Verify your email and activate your confirmed appointment. '
                || 'Your assigned module determines your staff access.';

        WHEN 'speakers' THEN

            v_role := 'Guest Speaker';

            v_cta := 'https://www.womate.org/she-leads/asia/speakers';

            v_instructions :=
                'Prepare your agreed presentation and learning materials. '
                || 'The programme team will confirm technical rehearsal '
                || 'and broadcast arrangements separately.';

        WHEN 'hosts' THEN

            v_role := 'Programme Host / Moderator';

            v_cta := 'https://www.womate.org/she-leads/asia/hosts';

            v_instructions :=
                'Prepare the session introduction, speaker transitions '
                || 'and moderation responsibilities. '
                || 'The programme team will confirm rehearsal arrangements.';

    END CASE;

    SELECT enabled
    INTO v_enabled

    FROM private.womate_asia_team_mail_config

    WHERE singleton;

    -- Avoid a duplicate confirmation from the legacy
    -- appointment email trigger.

    UPDATE public.womate_admissions_email_queue

    SET status = 'cancelled',
        updated_at = now()

    WHERE recruitment_application_id = NEW.id
      AND template_key = 'asia_team_appointed'
      AND status IN ('pending','failed');

    -- Queue the enhanced appointment communication.
    -- Existing delivery limits and pause settings remain.

    INSERT INTO public.womate_admissions_email_queue (

        application_id,
        recruitment_application_id,
        cohort_key,
        recipient_email,
        recipient_name,
        template_key,
        subject,
        payload,
        event_key,
        next_attempt_at

    )

    VALUES (

        NULL,
        NEW.id,
        NEW.cohort_key,
        NEW.email,
        NEW.full_name,
        'asia_team_staff_onboarding',
        'Your confirmed WOMATE She Leads Asia appointment',

        jsonb_build_object(

            'role_label', v_role,
            'module_label', 'Module ' || NEW.module_id,
            'session_schedule', v_schedule,
            'calendar_url', v_calendar,
            'onboarding_url', v_cta,
            'onboarding_instructions', v_instructions

        ),

        'asia-team:' || NEW.id::text || ':staff-onboarding',

        CASE WHEN COALESCE(v_enabled,false)

            THEN now()

            ELSE 'infinity'::timestamptz

        END

    )

    ON CONFLICT(event_key) DO NOTHING;

    RETURN NEW;

END;

$function$;


REVOKE ALL ON FUNCTION
private.womate_asia_appointment_communications()
FROM PUBLIC, anon, authenticated;


-- Dedicated template for confirmed programme staff.

INSERT INTO public.womate_admissions_email_templates (

    template_key,
    subject_template,
    heading,
    body_template,
    cta_label,
    cta_path,
    active

)

VALUES (

    'asia_team_staff_onboarding',

    'Your confirmed WOMATE She Leads Asia appointment',

    'Welcome to the She Leads Asia programme team',

    'Your appointment has been confirmed.'

    || E'\n\nRole: {{role_label}}'

    || E'\nAssigned module: {{module_label}}'

    || E'\nLive session: {{session_schedule}}'

    || E'\n\n{{onboarding_instructions}}'

    || E'\n\nYour next steps:'

    || E'\n{{onboarding_url}}'

    || E'\n\nAdd the session to your calendar:'

    || E'\n{{calendar_url}}'

    || E'\n\nThank you for supporting WOMATE and the She Leads Asia 2027 programme.',

    NULL,

    NULL,

    true

)

ON CONFLICT(template_key)

DO UPDATE SET

    subject_template = EXCLUDED.subject_template,
    heading = EXCLUDED.heading,
    body_template = EXCLUDED.body_template,
    cta_label = EXCLUDED.cta_label,
    cta_path = EXCLUDED.cta_path,
    active = EXCLUDED.active,
    updated_at = now();


-- Trigger name places this after the existing
-- appointment mail and access provisioning triggers.

DROP TRIGGER IF EXISTS
zz_womate_asia_appointment_communications
ON private.womate_asia_team_applications;

CREATE TRIGGER
zz_womate_asia_appointment_communications

AFTER UPDATE OF status

ON private.womate_asia_team_applications

FOR EACH ROW

EXECUTE FUNCTION
private.womate_asia_appointment_communications();


-- Original release migration: 20261213214000_asia_appointment_delivery_guard
CREATE OR REPLACE FUNCTION
public.womate_asia_validate_staff_mail(
    p_queue_id uuid
)

RETURNS jsonb

LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''

AS $function$

DECLARE

    v_queue public.womate_admissions_email_queue%ROWTYPE;

    v_app private.womate_asia_team_applications%ROWTYPE;

    v_enabled boolean;

    v_session jsonb;

    v_start timestamptz;
    v_end timestamptz;

    v_schedule text := 'Session schedule to be confirmed.';

    v_calendar text := '';

BEGIN

    SELECT *
    INTO v_queue

    FROM public.womate_admissions_email_queue

    WHERE id = p_queue_id
      AND cohort_key = 'she-leads-asia-c1-2027'
      AND template_key = 'asia_team_staff_onboarding'
      AND status = 'sending';

    IF NOT FOUND THEN

        RETURN jsonb_build_object(
            'allowed', false,
            'reason', 'invalid_queue_record'
        );

    END IF;

    SELECT enabled
    INTO v_enabled

    FROM private.womate_asia_team_mail_config

    WHERE singleton;

    IF NOT COALESCE(v_enabled,false) THEN

        RETURN jsonb_build_object(
            'allowed', false,
            'reason', 'paused'
        );

    END IF;

    SELECT *
    INTO v_app

    FROM private.womate_asia_team_applications

    WHERE id = v_queue.recruitment_application_id
      AND cohort_key = v_queue.cohort_key
      AND status = 'appointed'
      AND email_verified_at IS NOT NULL
      AND role_key IN (
          'coordinators',
          'speakers',
          'hosts'
      )
      AND lower(trim(email)) =
          lower(trim(v_queue.recipient_email));

    IF NOT FOUND THEN

        RETURN jsonb_build_object(
            'allowed', false,
            'reason', 'appointment_not_valid'
        );

    END IF;

    IF NOT EXISTS (

        SELECT 1

        FROM private.womate_asia_staff_offers

        WHERE application_id = v_app.id
          AND accepted_at IS NOT NULL
          AND declined_at IS NULL

    ) THEN

        RETURN jsonb_build_object(
            'allowed', false,
            'reason', 'offer_not_accepted'
        );

    END IF;

    IF v_app.module_confirmed_at IS NULL OR v_app.module_confirmed_by IS NULL
       OR COALESCE(v_app.module_id,'') NOT IN
       ('01','02','03','04','05') THEN

        RETURN jsonb_build_object(
            'allowed', false,
            'reason', 'module_not_confirmed'
        );

    END IF;

    -- Retrieve the latest authoritative session.

    SELECT delivery_rules
           -> 'live_sessions'
           -> v_app.module_id

    INTO v_session

    FROM public.canopy_programme_cohorts

    WHERE cohort_key = v_app.cohort_key;

    v_start := NULLIF(
        v_session->>'starts_at',''
    )::timestamptz;

    v_end := NULLIF(
        v_session->>'ends_at',''
    )::timestamptz;

    IF v_start IS NOT NULL
       AND v_end IS NOT NULL
       AND v_end > v_start THEN

        v_schedule :=

            to_char(
                v_start AT TIME ZONE 'UTC',
                'FMDay, DD FMMonth YYYY'
            )

            || ', '

            || to_char(
                v_start AT TIME ZONE 'UTC',
                'HH24:MI'
            )

            || ' - '

            || to_char(
                v_end AT TIME ZONE 'UTC',
                'HH24:MI'
            )

            || ' GMT';

        IF v_start > now() THEN

            v_calendar :=

                'https://calendar.google.com/calendar/render'

                || '?action=TEMPLATE'

                || '&text=WOMATE%20She%20Leads%20Asia%20Module%20'

                || v_app.module_id

                || '&dates='

                || to_char(
                    v_start AT TIME ZONE 'UTC',
                    'YYYYMMDD"T"HH24MISS"Z"'
                )

                || '/'

                || to_char(
                    v_end AT TIME ZONE 'UTC',
                    'YYYYMMDD"T"HH24MISS"Z"'
                );

        END IF;

    END IF;

    RETURN jsonb_build_object(

        'allowed', true,

        'module_label', 'Module ' || v_app.module_id,

        'session_schedule', v_schedule,

        'calendar_url', v_calendar

    );

END;

$function$;

REVOKE ALL ON FUNCTION
public.womate_asia_validate_staff_mail(uuid)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION
public.womate_asia_validate_staff_mail(uuid)
TO service_role;


-- Original release migration: 20261213221336_collaboration_transaction_safeguards
-- WOMATE 08.6G.5C
-- Collaboration transaction safeguards.
-- Preserve existing permissions and ownership.
-- No historical collaboration records modified.
-- No payment processing enabled.

create or replace function
public.canopy_respond_external_collaboration_request(
 p_request uuid,
 p_accept boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
 r public.canopy_public_collaboration_requests%rowtype;
 next_status text;
begin

 if auth.uid() is null then
  raise exception 'Not signed in.';
 end if;

 if not coalesce(
  public.canopy_talent_is_visible(auth.uid()),
  false
 ) then
  raise exception 'A live Talent Discovery profile is required';
 end if;

 if p_accept is null then
  raise exception 'A decision is required.';
 end if;

 -- Lock the request during the decision.

 select *
 into r
 from public.canopy_public_collaboration_requests
 where id=p_request
 and recipient_id=auth.uid()
 and status='pending'
 for update;

 if not found then
  raise exception 'Public collaboration request is no longer available.';
 end if;

 next_status:=case
  when p_accept then 'accepted'
  else 'declined'
 end;

 update public.canopy_public_collaboration_requests
 set status=next_status,
     responded_at=now(),
     last_activity_at=now()
 where id=r.id;

 -- Prevent duplicate acceptance messages.

 if next_status='accepted' then

  insert into public.canopy_public_collaboration_messages(
   request_id,
   sender_kind,
   sender_user_id,
   body
  )
  values(
   r.id,
   'system',
   auth.uid(),
   'Your collaboration request has been accepted. You can now continue the conversation here.'
  );

 end if;

end;
$function$;


-- Protect participant messages against concurrent closure.

create or replace function
public.canopy_send_external_collaboration_message(
 p_request uuid,
 p_message text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
 r public.canopy_public_collaboration_requests%rowtype;
 clean text:=trim(coalesce(p_message,''));
 mid uuid;
begin

 if auth.uid() is null then
  raise exception 'Not signed in.';
 end if;

 if not coalesce(
  public.canopy_talent_is_visible(auth.uid()),
  false
 ) then
  raise exception 'A live Talent Discovery profile is required';
 end if;

 if length(clean)<1 or length(clean)>1200 then
  raise exception 'Message must be between 1 and 1200 characters.';
 end if;

 -- Lock the accepted request before writing a message.

 select *
 into r
 from public.canopy_public_collaboration_requests
 where id=p_request
 and recipient_id=auth.uid()
 and status='accepted'
 for update;

 if not found then
  raise exception 'Accepted collaboration thread not found.';
 end if;

 insert into public.canopy_public_collaboration_messages(
  request_id,
  sender_kind,
  sender_user_id,
  body
 )
 values(
  r.id,
  'participant',
  auth.uid(),
  clean
 )
 returning id into mid;

 update public.canopy_public_collaboration_requests
 set last_activity_at=now()
 where id=r.id;

 return mid;

end;
$function$;


-- Maintain explicit authenticated-only execution.

revoke all on function
 public.canopy_respond_external_collaboration_request(uuid,boolean)
 from public,anon,authenticated;

grant execute on function
 public.canopy_respond_external_collaboration_request(uuid,boolean)
 to authenticated;


revoke all on function
 public.canopy_send_external_collaboration_message(uuid,text)
 from public,anon,authenticated;

grant execute on function
 public.canopy_send_external_collaboration_message(uuid,text)
 to authenticated;

-- Lock visitor sends against request closure and acknowledgements.
DO $patch$
DECLARE d text; old_select text; old_insert text;
BEGIN
 SELECT pg_get_functiondef('public.canopy_public_collaboration_send_message(uuid,text,text)'::regprocedure) INTO d;
 old_select:='where id=p_request and access_token_hash=encode(digest(coalesce(p_token,''''),''sha256''),''hex'');';
 old_insert:='insert into public.canopy_public_collaboration_messages(request_id,sender_kind,body) values(r.id,''visitor'',clean) returning id into mid;';
 IF strpos(d,old_select)=0 OR strpos(d,old_insert)=0 THEN RAISE EXCEPTION 'Public visitor message definition changed'; END IF;
 d:=replace(d,old_select,replace(old_select,';',' for update;'));
 d:=replace(d,old_insert,
  'insert into public.canopy_public_collaboration_messages(request_id,sender_kind,body,created_at) values(r.id,''visitor'',clean,greatest(clock_timestamp(),coalesce((select max(m.created_at)+interval ''1 microsecond'' from public.canopy_public_collaboration_messages m where m.request_id=r.id),''-infinity''::timestamptz),coalesce(r.recipient_read_at+interval ''1 microsecond'',''-infinity''::timestamptz))) returning id into mid;');
 d:=replace(d,'set last_activity_at=now() where id=r.id;','set last_activity_at=greatest(last_activity_at,clock_timestamp()) where id=r.id;');
 EXECUTE d;
END;
$patch$;


-- Original release migration: 20261213222100_asia_structured_assignment_grading
-- WOMATE 08.6H.3B
-- Structured Asia 2027 assessment marks.
-- Existing submission records remain unchanged.
-- Historical cohorts retain their existing grading workflow.

alter table public.canopy_2027_submissions
 add column if not exists paragraph_mark integer,
 add column if not exists practical_mark integer,
 add column if not exists speaker_mark integer;


-- Accept historical records with no component marks.
-- New structured records must contain all three valid marks.

alter table public.canopy_2027_submissions
 add constraint canopy_2027_structured_marks_valid
 check (
  (
   paragraph_mark is null
   and practical_mark is null
   and speaker_mark is null
  )
  or
  (
   cohort_key='she-leads-asia-c1-2027'
   and paragraph_mark is not null
   and practical_mark is not null
   and speaker_mark is not null
   and paragraph_mark between 0 and 25
   and practical_mark between 0 and 25
   and speaker_mark between 0 and 50
   and score is not null
   and score=paragraph_mark+practical_mark+speaker_mark
   and (
    (status='approved' and score>=80)
    or
    (status='needs_revision' and score<80 and attempt<3)
    or
    (status='rejected' and score<80)
   )
  )
 );


-- Authoritative Asia review operation.

create or replace function
 public.canopy_27_review_asia_assignment(
  p_id uuid,
  p_decision text,
  p_paragraph integer,
  p_practical integer,
  p_speaker integer,
  p_feedback text
 )
returns text
language plpgsql
security definer
set search_path = ''
as $function$
declare

 rec public.canopy_2027_submissions%rowtype;

 v_score integer;

 v_feedback text;

begin

 if auth.uid() is null then
  raise exception 'Sign in required';
 end if;

 if p_decision is null
 or p_decision not in (
  'approved',
  'needs_revision',
  'rejected'
 ) then

  raise exception 'Invalid assessment decision';

 end if;

 if p_paragraph is null
 or p_paragraph not between 0 and 25
 or p_practical is null
 or p_practical not between 0 and 25
 or p_speaker is null
 or p_speaker not between 0 and 50 then

  raise exception 'Provide valid marks for all three assessment parts';

 end if;

 if length(btrim(coalesce(p_feedback,'')))
 not between 20 and 1200 then

  raise exception 'Provide constructive feedback of 20 to 1200 characters';

 end if;

 select *
 into rec
 from public.canopy_2027_submissions
 where id=p_id
 for update;

 if not found then
  raise exception 'Access denied';
 end if;

 if rec.cohort_key<>'she-leads-asia-c1-2027' then
  raise exception 'This grading operation is for Asia 2027 only';
 end if;

 if not coalesce(
  private.womate_27_staff_operate(
   rec.cohort_key,
   rec.module_id,
   'review'
  ),
  false
 ) then

  raise exception 'Access denied';

 end if;

 if rec.status<>'submitted' then
  raise exception 'Submission no longer awaiting review';
 end if;

 v_score:=p_paragraph+p_practical+p_speaker;

 if p_decision='approved' and v_score<80 then

  raise exception 'Approval requires at least 80 out of 100';

 end if;

 if p_decision in ('needs_revision','rejected')
 and v_score>=80 then

  raise exception 'A passing assessment requires an approval decision';

 end if;

 if p_decision='needs_revision'
 and rec.attempt>=3 then

  raise exception 'All three standard submission attempts have been used';

 end if;

 v_feedback:=format(
  'Paragraph: %s/25 | Practical: %s/25 | Speaker challenge: %s/50.',
  p_paragraph,
  p_practical,
  p_speaker
 )||E'\n\n'||btrim(p_feedback);

 update public.canopy_2027_submissions
 set status=p_decision,
     score=v_score,
     paragraph_mark=p_paragraph,
     practical_mark=p_practical,
     speaker_mark=p_speaker,
     feedback=v_feedback,
     reviewed_by=auth.uid(),
     reviewed_at=now()
 where id=p_id;

 insert into public.canopy_notifications(
  user_id,
  type,
  title,
  body,
  link,
  fingerprint
 )
 values(
  rec.user_id,
  'assignment_review',
  'Your She Leads assignment has feedback',
  'Module '||rec.module_id||
  ' has been reviewed. Open your cohort assignments to read feedback and next steps.',
  '/canopy/assignments',
  'cohort27-review:'||rec.id::text
 )
 on conflict(fingerprint)
 do update set
  body=excluded.body,
  read_at=null,
  created_at=now();

 return p_decision;

end;
$function$;


revoke all on function
 public.canopy_27_review_asia_assignment(
  uuid,text,integer,integer,integer,text
 )
 from public,anon,authenticated;

grant execute on function
 public.canopy_27_review_asia_assignment(
  uuid,text,integer,integer,integer,text
 )
 to authenticated;


-- Preserve the existing Africa and other 2027 review API.
-- Prevent its use to bypass structured Asia grading.

create or replace function
 public.canopy_27_admin_review_assignment(
  p_id uuid,
  p_decision text,
  p_score integer,
  p_feedback text
 )
returns text
language plpgsql
security definer
set search_path = ''
as $function$
declare

 rec public.canopy_2027_submissions%rowtype;

begin

 if auth.uid() is null then
  raise exception 'Sign in required';
 end if;

 if p_decision is null
 or p_decision not in (
  'approved','needs_revision','rejected'
 )
 or p_score is null
 or p_score not between 0 and 100
 or length(btrim(coalesce(p_feedback,'')))<20 then

  raise exception 'Provide decision, score (0-100) and helpful feedback (20+ characters)';

 end if;

 select *
 into rec
 from public.canopy_2027_submissions
 where id=p_id
 for update;

 if not found or not coalesce(
  private.womate_27_staff_operate(
   rec.cohort_key,
   rec.module_id,
   'review'
  ),
  false
 ) then

  raise exception 'Access denied';

 end if;

 if rec.cohort_key='she-leads-asia-c1-2027' then

  raise exception 'Asia assessments require structured component marks';

 end if;

 if rec.status<>'submitted' then

  raise exception 'Submission no longer awaiting review';

 end if;

 update public.canopy_2027_submissions
 set status=p_decision,
     score=p_score,
     feedback=left(btrim(p_feedback),4000),
     reviewed_by=auth.uid(),
     reviewed_at=now()
 where id=p_id;

 insert into public.canopy_notifications(
  user_id,type,title,body,link,fingerprint
 )
 values(
  rec.user_id,
  'assignment_review',
  'Your She Leads assignment has feedback',
  'Module '||rec.module_id||
  ' has been reviewed. Open your cohort assignments to read feedback and next steps.',
  '/canopy/assignments',
  'cohort27-review:'||rec.id::text
 )
 on conflict(fingerprint)
 do update set
  body=excluded.body,
  read_at=null,
  created_at=now();

 return p_decision;

end;
$function$;

revoke all on function
 public.canopy_27_admin_review_assignment(
  uuid,text,integer,text
 )
 from public,anon,authenticated;

grant execute on function
 public.canopy_27_admin_review_assignment(
  uuid,text,integer,text
 )
 to authenticated;


-- Original release migration: 20261213222517_asia_assignment_result_breakdown
-- WOMATE 08.6H.3C.2
-- Extend the existing authenticated workspace response.
-- Preserve membership checks and existing workspace fields.

do $migration$
declare

 v_definition text;

 v_old text:=
  '''score'',s.score,''feedback'',s.feedback';

 v_new text:=
  '''score'',s.score,''paragraph_mark'',s.paragraph_mark,''practical_mark'',s.practical_mark,''speaker_mark'',s.speaker_mark,''feedback'',s.feedback';

begin

 select pg_get_functiondef(
  'public.canopy_27_my_workspace(text)'::regprocedure
 )
 into v_definition;

 if v_definition is null then

  raise exception 'Existing learner workspace function not found';

 end if;

 if strpos(v_definition,v_new)>0 then

  return;

 end if;

 if strpos(v_definition,v_old)=0 then

  raise exception 'Learner workspace definition differs from expected schema. Review before release.';

 end if;

 execute replace(
  v_definition,
  v_old,
  v_new
 );

end;
$migration$;

-- The existing function signature, owner,
-- execution privileges and membership checks remain intact.
-- No learner grades are inserted or updated.


-- Original release migration: 20261213223833_asia_graduation_date_22_april
-- WOMATE Release 08.6H.5B
-- Approved 13 December 2026.
-- She Leads Asia Cohort 1 graduation:
-- Thursday, 22 April 2027.
--
-- Preserve all teaching dates, assessment deadlines,
-- grace periods, learner records and other cohorts.

do $migration$
declare

 v_cohort constant text:='she-leads-asia-c1-2027';

 v_previous_date constant text:='2027-04-12';

 v_approved_date constant text:='2027-04-22';

 v_rules jsonb;

 v_updated_rules jsonb;

 v_graduation text;

 v_last_grace timestamptz;

 v_module text;

 v_due timestamptz;

 v_grace timestamptz;

begin

 select delivery_rules
 into v_rules
 from public.canopy_programme_cohorts
 where cohort_key=v_cohort
 and cohort_year=2027
 for update;

 if not found or v_rules is null then

  raise exception 'Asia 2027 operational cohort was not found';

 end if;

 v_graduation:=v_rules->>'graduation_date';

 if v_graduation is null
 or v_graduation not in (
  v_previous_date,
  v_approved_date
 ) then

  raise exception
   'Unexpected existing Asia graduation date: %',
   v_graduation;

 end if;

 -- Verify all five operational assessment windows.

 foreach v_module in array
  array['01','02','03','04','05']
 loop

  v_due:=nullif(
   v_rules->'assignment_due_dates'->>v_module,
   ''
  )::timestamptz;

  v_grace:=nullif(
   v_rules->'assignment_grace_dates'->>v_module,
   ''
  )::timestamptz;

  if v_due is null
  or v_grace is null
  or v_grace<v_due then

   raise exception
    'Invalid existing assignment schedule for module %',
    v_module;

  end if;

  if v_last_grace is null
  or v_grace>v_last_grace then

   v_last_grace:=v_grace;

  end if;

 end loop;

 -- The ceremony must occur after all standard
 -- assignment grace periods have closed.

 if (v_approved_date||'T00:00:00Z')::timestamptz
 <=v_last_grace then

  raise exception
   'Approved graduation date conflicts with the final grace period';

 end if;

 -- Update one JSON field only.

 v_updated_rules:=jsonb_set(
  v_rules,
  '{graduation_date}',
  to_jsonb(v_approved_date),
  true
 );

 -- Verify that no unrelated delivery configuration
 -- has been altered.

 if (v_updated_rules-'graduation_date')
 is distinct from
 (v_rules-'graduation_date') then

  raise exception 'Unexpected delivery configuration change';

 end if;

 if v_graduation=v_approved_date then

  raise notice 'Asia graduation already uses 22 April 2027';

  return;

 end if;

 update public.canopy_programme_cohorts
 set delivery_rules=v_updated_rules
 where cohort_key=v_cohort
 and cohort_year=2027;

 if not found then

  raise exception 'Asia graduation schedule could not be updated';

 end if;

 if not exists(

  select 1
  from public.canopy_programme_cohorts
  where cohort_key=v_cohort
  and cohort_year=2027
  and delivery_rules->>'graduation_date'=v_approved_date

 ) then

  raise exception 'Graduation date verification failed';

 end if;

 raise notice
  'Asia graduation approved for 22 April 2027. All other delivery rules preserved.';

end;
$migration$;

-- No learner submissions, grades, attendance,
-- memberships, certificates or alumni records are modified.


-- Original release migration: 20261213230633_asia_academic_write_and_trigger_security
-- WOMATE Release 08.6J.2B
-- Asia academic write protection.
-- Existing historical cohort behaviour preserved.
-- Internal collaboration trigger permission hardening.
--
-- Prepared locally. Requires isolated database testing
-- before production execution.



-- ==========================================
-- 1. VERIFY EXPECTED DATABASE STRUCTURE
-- ==========================================

do $check$
begin

 if to_regclass(
  'public.canopy_2027_assignment_drafts'
 ) is null then

  raise exception
   'Required assignment draft table missing';

 end if;

 if to_regclass(
  'public.canopy_2027_submissions'
 ) is null then

  raise exception
   'Required submissions table missing';

 end if;

 if to_regprocedure(
  'public.canopy_27_submit_assignment_v2(text,text,text,text,text)'
 ) is null then

  raise exception
   'Expected submission function missing';

 end if;

 if to_regprocedure(
  'public.canopy_admin_collaboration_new_alert()'
 ) is null then

  raise exception
   'Expected collaboration notification trigger missing';

 end if;

end
$check$;

-- ==========================================
-- 2. PRIVATE ASIA ASSIGNMENT WRITE CHECK
-- ==========================================

create or replace function private.womate_asia_assignment_write_check(
 p_user uuid,
 p_cohort text,
 p_module text,
 p_submission boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $function$

declare

 v_rules jsonb;

 v_due timestamptz;

 v_grace timestamptz;

 v_speaker timestamptz;

 v_attempts integer;

 v_status text;

begin

 -- Deliberately isolate this safeguard
 -- to Asia Cohort 1, 2027.

 if p_cohort is distinct from
    'she-leads-asia-c1-2027' then

  raise exception
   'Unsupported academic safeguard cohort';

 end if;

 if auth.uid() is null
    or p_user is distinct from auth.uid() then

  raise exception
   'Assignment ownership required';

 end if;

 if not coalesce(
  public.canopy_27_member(
   p_cohort,
   p_user
  ),
  false
 ) then

  raise exception
   'Active cohort membership required';

 end if;

 if p_module is null
    or p_module !~ '^0[1-5]$' then

  raise exception
   'Invalid module';

 end if;

 if not coalesce(
  private.canopy_27_module_open(
   p_cohort,
   p_module
  ),
  false
 ) then

  raise exception
   'This module is not yet open';

 end if;

 select c.delivery_rules

 into v_rules

 from public.canopy_programme_cohorts c

 where c.cohort_key=p_cohort
   and c.cohort_year=2027;

 if v_rules is null then

  raise exception
   'Academic schedule unavailable';

 end if;

 v_due:=nullif(
  v_rules->'assignment_due_dates'->>p_module,
  ''
 )::timestamptz;

 v_grace:=nullif(
  v_rules->'assignment_grace_dates'->>p_module,
  ''
 )::timestamptz;

 v_speaker:=nullif(
  v_rules->'speaker_unlock_dates'->>p_module,
  ''
 )::timestamptz;

 if v_due is null then

  raise exception
   'Assignment deadline has not been published';

 end if;

 -- Match the existing submission lock key
 -- to serialize concurrent assignment operations.

 perform pg_catalog.pg_advisory_xact_lock(
  pg_catalog.hashtextextended(
   p_user::text||p_cohort||p_module,
   0
  )
 );

 if clock_timestamp()>
    coalesce(v_grace,v_due) then

  raise exception
   'Assignment deadline and grace period have passed';

 end if;

 -- Learners can prepare paragraph and practical
 -- work before the speaker challenge opens.
 --
 -- Actual submission still requires speaker
 -- challenge availability.

 if coalesce(p_submission,false) then

  if v_speaker is null
     or clock_timestamp()<v_speaker then

   raise exception
    'Speaker challenge is not open yet';

  end if;

 end if;

 -- Count attempts and identify the latest
 -- reviewed submission.

 select count(*)::integer

 into v_attempts

 from public.canopy_2027_submissions s

 where s.user_id=p_user
   and s.cohort_key=p_cohort
   and s.module_id=p_module;

 select s.status

 into v_status

 from public.canopy_2027_submissions s

 where s.user_id=p_user
   and s.cohort_key=p_cohort
   and s.module_id=p_module

 order by s.attempt desc

 limit 1;

 if exists(

  select 1

  from public.canopy_2027_submissions s

  where s.user_id=p_user
    and s.cohort_key=p_cohort
    and s.module_id=p_module
    and s.status='approved'

 ) then

  raise exception
   'This assignment has already been approved';

 end if;

 if v_status='submitted' then

  raise exception
   'Your assignment is awaiting WOMATE review';

 end if;

 if v_status='rejected' then

  raise exception
   'This assignment has been finally rejected';

 end if;

 if v_attempts>=3 then

  raise exception
   'Maximum of three assignment attempts reached';

 end if;

 if v_attempts>0
    and v_status is distinct from
        'needs_revision' then

  raise exception
   'The assignment is not available for revision';

 end if;

end;

$function$;

revoke all on function
 private.womate_asia_assignment_write_check(
  uuid,text,text,boolean
 )
from public,anon,authenticated;

-- ==========================================
-- 3. PROTECT DIRECT ASSIGNMENT DRAFT WRITES
-- ==========================================

create or replace function private.womate_asia_draft_write_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$

begin

 -- Stop attempts to move an existing Asia
 -- draft into another user, module or cohort.
 --
 -- Also prevent moving another cohort's draft
 -- into the Asia academic workspace.

 if tg_op='UPDATE' then

  if (

   old.cohort_key='she-leads-asia-c1-2027'

   or

   new.cohort_key='she-leads-asia-c1-2027'

  ) and (

   old.cohort_key is distinct from new.cohort_key

   or

   old.user_id is distinct from new.user_id

   or

   old.module_id is distinct from new.module_id

  ) then

   raise exception
    'Assignment draft identity cannot be changed';

  end if;

 end if;

 -- Other cohorts retain their existing workflow.

 if new.cohort_key is distinct from
    'she-leads-asia-c1-2027' then

  return new;

 end if;

 perform private.womate_asia_assignment_write_check(

  new.user_id,

  new.cohort_key,

  new.module_id,

  false

 );

 if length(
  coalesce(new.paragraph_response,'')
 )>10000 then

  raise exception
   'Draft exceeds 10000 characters';

 end if;

 if length(coalesce(new.evidence_url,''))>1000
    or length(coalesce(new.speaker_url,''))>1000 then

  raise exception
   'Evidence link is too long';

 end if;

 if btrim(coalesce(new.evidence_url,''))<>''
    and new.evidence_url !~*
        '^https://[^[:space:]]+$' then

  raise exception
   'Practical evidence requires an HTTPS link';

 end if;

 if btrim(coalesce(new.speaker_url,''))<>''
    and new.speaker_url !~*
        '^https://[^[:space:]]+$' then

  raise exception
   'Speaker evidence requires an HTTPS link';

 end if;

 -- Do not allow clients to forge the
 -- draft's last-updated timestamp.

 new.updated_at:=clock_timestamp();

 return new;

end;

$function$;

revoke all on function
 private.womate_asia_draft_write_guard()
from public,anon,authenticated;

drop trigger if exists
 womate_asia_draft_write_guard
 on public.canopy_2027_assignment_drafts;

create trigger womate_asia_draft_write_guard

before insert or update

on public.canopy_2027_assignment_drafts

for each row

execute function
 private.womate_asia_draft_write_guard();

-- ==========================================
-- 4. PROTECT FINAL SUBMISSION STATE
-- ==========================================

create or replace function private.womate_asia_submission_insert_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$

begin

 if new.cohort_key is distinct from
    'she-leads-asia-c1-2027' then

  return new;

 end if;

 perform private.womate_asia_assignment_write_check(

  new.user_id,

  new.cohort_key,

  new.module_id,

  true

 );


 -- Reject alternate inserts that bypass the three-part Asia assessment.
 IF new.status IS DISTINCT FROM 'submitted'
    OR new.score IS NOT NULL OR new.feedback IS NOT NULL
    OR new.reviewed_by IS NOT NULL OR new.reviewed_at IS NOT NULL
    OR new.paragraph_mark IS NOT NULL OR new.practical_mark IS NOT NULL OR new.speaker_mark IS NOT NULL
    OR new.attempt IS DISTINCT FROM (SELECT count(*)::integer+1 FROM public.canopy_2027_submissions s
       WHERE s.cohort_key=new.cohort_key AND s.user_id=new.user_id AND s.module_id=new.module_id)
 THEN RAISE EXCEPTION 'Invalid initial assessment state'; END IF;
 IF new.response IS NULL OR length(new.response)>10000
    OR cardinality(regexp_split_to_array(btrim(new.response),'[[:space:]]+'))<80
 THEN RAISE EXCEPTION 'The paragraph requires at least 80 words'; END IF;
 IF new.evidence_url IS NULL OR length(new.evidence_url)>1000
    OR btrim(new.evidence_url) !~* '^https://[^[:space:]]+$'
    OR new.speaker_url IS NULL OR length(new.speaker_url)>1000
    OR btrim(new.speaker_url) !~* '^https://[^[:space:]]+$'
 THEN RAISE EXCEPTION 'Practical and speaker HTTPS evidence required'; END IF;
 new.created_at:=clock_timestamp();
 return new;

end;

$function$;

revoke all on function
 private.womate_asia_submission_insert_guard()
from public,anon,authenticated;

drop trigger if exists
 womate_asia_submission_insert_guard
 on public.canopy_2027_submissions;

create trigger womate_asia_submission_insert_guard

before insert

on public.canopy_2027_submissions

for each row

execute function
 private.womate_asia_submission_insert_guard();

-- ==========================================
-- 5. RESTRICT INTERNAL ALERT TRIGGER
-- ==========================================

-- The trigger function already qualifies
-- its table references explicitly.
--
-- PostgreSQL trigger execution does not
-- require client roles to invoke the
-- trigger function directly.

alter function
 public.canopy_admin_collaboration_new_alert()

set search_path = '';

revoke all on function
 public.canopy_admin_collaboration_new_alert()
from public,anon,authenticated;

-- ==========================================
-- 6. ASSERT SECURITY POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'public.canopy_admin_collaboration_new_alert()',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous trigger execution remains permitted';

 end if;

 if has_function_privilege(

  'authenticated',

  'public.canopy_admin_collaboration_new_alert()',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated trigger execution remains permitted';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_assignment_write_check(uuid,text,text,boolean)',

  'EXECUTE'

 ) then

  raise exception
   'Internal academic function exposed to clients';

 end if;

 if has_table_privilege(

  'authenticated',

  'public.canopy_2027_submissions',

  'INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Unexpected direct assessment write grants';

 end if;

 if not exists(

  select 1

  from pg_catalog.pg_trigger t

  where t.tgrelid=
   'public.canopy_2027_assignment_drafts'::regclass

  and t.tgname=
   'womate_asia_draft_write_guard'

  and not t.tgisinternal

  and t.tgenabled in ('O','A')

 ) then

  raise exception
   'Academic draft protection trigger missing';

 end if;

 if not exists(

  select 1

  from pg_catalog.pg_trigger t

  where t.tgrelid=
   'public.canopy_2027_submissions'::regclass

  and t.tgname=
   'womate_asia_submission_insert_guard'

  and not t.tgisinternal

  and t.tgenabled in ('O','A')

 ) then

  raise exception
   'Academic submission protection trigger missing';

 end if;

end;

$verify$;


-- The existing draft RPC explicitly checks authenticated identity, membership,
-- cohort year and input. Read its cohort configuration through that guarded RPC.
ALTER FUNCTION public.canopy_27_save_assignment_draft(text,text,text,text,text) SECURITY DEFINER;
ALTER FUNCTION public.canopy_27_save_assignment_draft(text,text,text,text,text) SET search_path='';
REVOKE ALL ON FUNCTION public.canopy_27_save_assignment_draft(text,text,text,text,text) FROM public,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.canopy_27_save_assignment_draft(text,text,text,text,text) TO authenticated;
-- Asia writes must use the guarded RPC. Preserve the other cohorts' RLS rules.
ALTER POLICY "2027 drafts insert own membership" ON public.canopy_2027_assignment_drafts
 WITH CHECK (cohort_key<>'she-leads-asia-c1-2027' AND user_id=(SELECT auth.uid()) AND public.canopy_27_member(cohort_key,(SELECT auth.uid())));
ALTER POLICY "2027 drafts update own membership" ON public.canopy_2027_assignment_drafts
 USING (cohort_key<>'she-leads-asia-c1-2027' AND user_id=(SELECT auth.uid()) AND public.canopy_27_member(cohort_key,(SELECT auth.uid())))
 WITH CHECK (cohort_key<>'she-leads-asia-c1-2027' AND user_id=(SELECT auth.uid()) AND public.canopy_27_member(cohort_key,(SELECT auth.uid())));


-- Original release migration: 20261213230816_asia_graduation_eligibility_integrity
-- WOMATE Release 08.6J.3A
-- Asia graduation and credential eligibility integrity.
--
-- Scope: She Leads Asia Cohort 1, 2027.
-- Existing Africa and historical 2026 rules preserved.
--
-- No learner records are rewritten.
-- No certificates are issued by this migration.
-- No existing credentials are automatically revoked.



-- ==========================================
-- 1. VERIFY EXISTING DATABASE FUNCTIONS
-- ==========================================

do $check$

begin

 if to_regprocedure(
  'public.canopy_27_admin_approve_certificate(text,uuid,boolean,text)'
 ) is null then

  raise exception
   'Certificate approval function missing';

 end if;

 if to_regprocedure(
  'public.canopy_27_admin_issue_certificate(text,uuid,text)'
 ) is null then

  raise exception
   'Certificate issuance function missing';

 end if;

 if to_regprocedure(
  'public.canopy_27_graduation_view(text)'
 ) is null then

  raise exception
   'Graduation view function missing';

 end if;

 if to_regprocedure(
  'public.canopy_27_my_credential(text)'
 ) is null then

  raise exception
   'Credential access function missing';

 end if;

 if to_regprocedure(
  'private.canopy_27_has_selection_code(text,uuid)'
 ) is null then

  raise exception
   'Selection code verification function missing';

 end if;

end;

$check$;

-- ==========================================
-- 2. CENTRAL ASIA ACADEMIC ELIGIBILITY CHECK
-- ==========================================

create or replace function
 private.womate_asia_graduation_requirements(

  p_cohort text,

  p_user uuid

 )
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$

declare

 v_rules jsonb;

 v_lessons integer;

 v_assignments integer;

 v_attendance integer;

 v_required_lessons integer;

 v_required_assignments integer;

 v_required_attendance integer;

 v_selection_code boolean;

 v_member boolean;

 v_ready boolean;

begin

 if p_cohort is distinct from
    'she-leads-asia-c1-2027' then

  raise exception
   'Unsupported graduation eligibility cohort';

 end if;

 if auth.uid() is null then

  raise exception
   'Authentication required';

 end if;

 if auth.uid() is distinct from p_user

 and not coalesce(

  public.canopy_is_womate_admin(auth.uid()),

  false

 ) then

  raise exception
   'Graduation records are private';

 end if;

 v_member:=coalesce(

  public.canopy_27_member(
   p_cohort,
   p_user
  ),

  false

 );

 select c.delivery_rules

 into v_rules

 from public.canopy_programme_cohorts c

 where c.cohort_key=p_cohort
   and c.cohort_year=2027;

 if v_rules is null then

  raise exception
   'Asia programme requirements unavailable';

 end if;

 v_required_lessons:=coalesce(

  (v_rules->>'certificate_required_lessons')::integer,

  20

 );

 v_required_assignments:=coalesce(

  (v_rules->>'certificate_required_assignments')::integer,

  5

 );

 v_required_attendance:=coalesce(

  (v_rules->>'certificate_required_live_attendance')::integer,

  5

 );

 -- Count distinct completed lesson identifiers.

 select count(distinct l.lesson_id)::integer

 into v_lessons

 from public.canopy_2027_lesson_progress l

 where l.cohort_key=p_cohort
   and l.user_id=p_user
   and l.lesson_id ~ '^0[1-5][.][1-4]$';

 -- Count only approved assessments with
 -- scores that meet the Asia pass standard.
 --
 -- Duplicate attempts cannot increase the
 -- number of completed modules.

 select count(distinct s.module_id)::integer

 into v_assignments

 from public.canopy_2027_submissions s

 where s.cohort_key=p_cohort
   and s.user_id=p_user

   and s.module_id in(
    '01','02','03','04','05'
   )

   and s.status='approved'

   and s.score between 80 and 100
   and s.paragraph_mark is not null
   and s.practical_mark is not null
   and s.speaker_mark is not null;

 -- Attendance counts distinct programme
 -- modules rather than individual rows.

 select count(distinct a.module_id)::integer

 into v_attendance

 from public.canopy_cohort_live_attendance a

 where a.cohort_key=p_cohort
   and a.user_id=p_user

   and a.module_id in(
    '01','02','03','04','05'
   )

   and a.attended=true;

 v_selection_code:=coalesce(

  private.canopy_27_has_selection_code(

   p_cohort,

   p_user

  ),

  false

 );

 v_ready:=

  v_member

  and v_lessons>=v_required_lessons

  and v_assignments>=v_required_assignments

  and v_attendance>=v_required_attendance

  and v_selection_code;

 return jsonb_build_object(

  'eligible',v_ready,

  'active_membership',v_member,

  'lessons',v_lessons,

  'assignments',v_assignments,

  'attendance',v_attendance,

  'selection_code_verified',v_selection_code,

  'required_lessons',v_required_lessons,

  'required_assignments',v_required_assignments,

  'required_attendance',v_required_attendance,

  'assignment_pass_mark',80

 );

end;

$function$;

revoke all on function
 private.womate_asia_graduation_requirements(
  text,uuid
 )
from public,anon,authenticated;

-- ==========================================
-- 3. ADD ASIA CERTIFICATE APPROVAL CHECK
-- ==========================================

-- Preserve the current production function
-- and add a narrowly scoped Asia check.
--
-- This avoids replacing unrelated Africa
-- certificate approval behaviour.

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_admin_approve_certificate(text,uuid,boolean,text)'::regprocedure

 )

 into v_definition;

 v_anchor:=
  ' rl:=coalesce((rules->>''certificate_required_lessons'')::int,20);';

 if position(

  'WOMATE_ASIA_GRADUATION_APPROVAL_GUARD'

  in v_definition

 )=0 then

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Certificate approval definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_GRADUATION_APPROVAL_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  if p_approve is null then

   raise exception
    'An explicit approval decision is required';

  end if;

  if p_approve and not coalesce(

   (

    private.womate_asia_graduation_requirements(
     p_cohort,
     p_user
    )->>'eligible'

   )::boolean,

   false

  ) then

   raise exception
    'Asia graduation requirements are not satisfied';

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 4. RECHECK ASIA CERTIFICATE ISSUANCE
-- ==========================================

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_admin_issue_certificate(text,uuid,text)'::regprocedure

 )

 into v_definition;

 v_anchor:=
  ' select display_name into cohort_label from public.canopy_programme_cohorts where cohort_key=p_cohort;';

 if position(

  'WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD'

  in v_definition

 )=0 then

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Certificate issuance definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  if p_url is null

   or btrim(p_url)=''

   or p_url !~*
      '^https://(drive|docs)[.]google[.]com/[^[:space:]]+$'

  then

   raise exception
    'A valid Google certificate document URL is required';

  end if;

  if not coalesce(

   (

    private.womate_asia_graduation_requirements(
     p_cohort,
     p_user
    )->>'eligible'

   )::boolean,

   false

  ) then

   raise exception
    'Asia graduation requirements are no longer satisfied';

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 5. RECHECK GRADUATION PORTAL ACCESS
-- ==========================================

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_graduation_view(text)'::regprocedure

 )

 into v_definition;

 v_anchor:=$anchor$
 return jsonb_build_object(
 'graduation_date',released,
$anchor$;

 if position(

  'WOMATE_ASIA_GRADUATION_ACCESS_GUARD'

  in v_definition

 )=0 then

  -- Introduce a separate access check before
  -- the existing return object is built.

  v_anchor:=' return jsonb_build_object(';

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Graduation view definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_GRADUATION_ACCESS_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  entered:=coalesce(entered,false)

   and coalesce(

    (

     private.womate_asia_graduation_requirements(
      p_cohort,
      me
     )->>'eligible'

    )::boolean,

    false

   );

  -- Do not disclose a credential code through
  -- the ceremony interface when entry is denied.

  if not entered then

   credential:='{}'::jsonb;

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 6. EXPOSE VERIFIED READINESS INFORMATION
-- ==========================================

-- Authenticated learners may retrieve only
-- their own academic eligibility details.
--
-- No other learner's user ID is accepted.

create or replace function
 public.womate_asia_my_graduation_readiness()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$

begin

 if auth.uid() is null then

  raise exception
   'Authentication required';

 end if;

 if not coalesce(

  public.canopy_27_member(

   'she-leads-asia-c1-2027',

   auth.uid()

  ),

  false

 ) then

  raise exception
   'Active Asia cohort membership required';

 end if;

 return private.womate_asia_graduation_requirements(

  'she-leads-asia-c1-2027',

  auth.uid()

 );

end;

$function$;

revoke all on function
 public.womate_asia_my_graduation_readiness()
from public,anon,authenticated;

grant execute on function
 public.womate_asia_my_graduation_readiness()
to authenticated;

-- ==========================================
-- 7. VERIFY SECURITY AND INTEGRATION
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'public.womate_asia_my_graduation_readiness()',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous readiness access remains enabled';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.womate_asia_my_graduation_readiness()',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated readiness access is unavailable';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_graduation_requirements(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Private graduation helper is exposed';

 end if;

 if position(

  'WOMATE_ASIA_GRADUATION_APPROVAL_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_admin_approve_certificate(text,uuid,boolean,text)'::regprocedure

  )

 )=0 then

  raise exception
   'Graduation approval safeguard missing';

 end if;

 if position(

  'WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_admin_issue_certificate(text,uuid,text)'::regprocedure

  )

 )=0 then

  raise exception
   'Certificate issuance safeguard missing';

 end if;

 if position(

  'WOMATE_ASIA_GRADUATION_ACCESS_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_graduation_view(text)'::regprocedure

  )

 )=0 then

  raise exception
   'Graduation access safeguard missing';

 end if;

end;

$verify$;


-- Original release migration: 20261213231317_asia_credential_verification_integrity
-- WOMATE Release 08.6J.3C
-- Asia credential verification integrity.
--
-- This migration does not issue, delete,
-- rewrite or automatically revoke credentials.
--
-- Historical 2026 verification remains unchanged.
-- Africa 2027 verification rules remain unchanged.



-- ==========================================
-- 1. VERIFY DATABASE DEPENDENCIES
-- ==========================================

do $check$

begin

 if to_regprocedure(
  'private.womate_asia_graduation_requirements(text,uuid)'
 ) is null then

  raise exception
   'Asia graduation integrity migration must run first';

 end if;

 if to_regprocedure(
  'public.canopy_27_my_credential(text)'
 ) is null then

  raise exception
   'Private credential retrieval function missing';

 end if;

 if to_regprocedure(
  'public.womate_verify_certificate_2027(text)'
 ) is null then

  raise exception
   '2027 public certificate verification function missing';

 end if;

 if to_regprocedure(
  'public.womate_verify_certificate(text)'
 ) is null then

  raise exception
   'Historical certificate verification function missing';

 end if;

 if to_regclass(
  'private.womate_2027_credentials'
 ) is null then

  raise exception
   '2027 credential register missing';

 end if;

end;

$check$;

-- ==========================================
-- 2. CENTRAL INTERNAL ACADEMIC EVALUATION
-- ==========================================

-- This helper is deliberately inaccessible
-- to anonymous and authenticated client roles.
--
-- It returns only a boolean and does not
-- disclose learner grades or attendance.

create or replace function
 private.womate_asia_credential_academically_valid(

  p_cohort text,

  p_user uuid

 )
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $function$

declare

 v_rules jsonb;

 v_lessons integer;

 v_assignments integer;

 v_attendance integer;

 v_required_lessons integer;

 v_required_assignments integer;

 v_required_attendance integer;

begin

 if p_cohort is distinct from
    'she-leads-asia-c1-2027' then

  return false;

 end if;

 if p_user is null then

  return false;

 end if;

 select c.delivery_rules

 into v_rules

 from public.canopy_programme_cohorts c

 where c.cohort_key=p_cohort
   and c.cohort_year=2027;

 if v_rules is null then

  return false;

 end if;

 v_required_lessons:=coalesce(

  (v_rules->>'certificate_required_lessons')::integer,

  20

 );

 v_required_assignments:=coalesce(

  (v_rules->>'certificate_required_assignments')::integer,

  5

 );

 v_required_attendance:=coalesce(

  (v_rules->>'certificate_required_live_attendance')::integer,

  5

 );

 if v_required_lessons<1

    or v_required_assignments<1

    or v_required_attendance<1

 then

  return false;

 end if;

 select count(distinct l.lesson_id)::integer

 into v_lessons

 from public.canopy_2027_lesson_progress l

 where l.cohort_key=p_cohort
   and l.user_id=p_user
   and l.lesson_id ~ '^0[1-5][.][1-4]$';

 select count(distinct s.module_id)::integer

 into v_assignments

 from public.canopy_2027_submissions s

 where s.cohort_key=p_cohort

   and s.user_id=p_user

   and s.module_id in(
    '01','02','03','04','05'
   )

   and s.status='approved'

   and s.score between 80 and 100
   and s.paragraph_mark is not null
   and s.practical_mark is not null
   and s.speaker_mark is not null;

 select count(distinct a.module_id)::integer

 into v_attendance

 from public.canopy_cohort_live_attendance a

 where a.cohort_key=p_cohort

   and a.user_id=p_user

   and a.module_id in(
    '01','02','03','04','05'
   )

   and a.attended=true;

 return

  v_lessons>=v_required_lessons

  and v_assignments>=v_required_assignments

  and v_attendance>=v_required_attendance;

end;

$function$;

revoke all on function
 private.womate_asia_credential_academically_valid(
  text,uuid
 )
from public,anon,authenticated;

-- ==========================================
-- 3. HARDEN PRIVATE CREDENTIAL RETRIEVAL
-- ==========================================

-- This retains the existing authentication,
-- membership, approval, revocation and
-- ceremony date checks.
--
-- Asia additionally requires current
-- academic and selection-code eligibility.

create or replace function
 public.canopy_27_my_credential(
  p_cohort text
 )
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$

 select coalesce(

  (

   select jsonb_build_object(

    'code',v.code,

    'status','issued'

   )

   from private.womate_2027_credentials v

   join public.canopy_certificates c

    on c.id=v.certificate_id

   join public.canopy_2027_certificate_reviews r

    on r.cohort_key=c.cohort_key

    and r.user_id=c.user_id

   join public.canopy_programme_cohorts pc

    on pc.cohort_key=c.cohort_key

   where auth.uid() is not null

     and c.user_id=auth.uid()

     and c.cohort_key=p_cohort

     and public.canopy_27_member(
      p_cohort,
      auth.uid()
     )

     and r.eligibility_approved=true

     and v.revoked_at is null

     and (now() at time zone 'UTC')::date
         >=(pc.delivery_rules->>'graduation_date')::date

     and case

      when p_cohort='she-leads-asia-c1-2027'

      then coalesce(

       (

        private.womate_asia_graduation_requirements(

         p_cohort,

         auth.uid()

        )->>'eligible'

       )::boolean,

       false

      )

      else true

     end

   limit 1

  ),

  '{}'::jsonb

 );

$function$;

revoke all on function
 public.canopy_27_my_credential(text)
from public,anon,authenticated;

grant execute on function
 public.canopy_27_my_credential(text)
to authenticated;

-- ==========================================
-- 4. HARDEN PUBLIC 2027 VERIFICATION
-- ==========================================

-- Public verification does not require
-- the verifier to be a programme member.
--
-- Preserve the existing result structure.
--
-- Do not disclose academic marks, lesson
-- progress, attendance, private selection
-- codes, email addresses or learner UUIDs.

create or replace function
 public.womate_verify_certificate_2027(
  p_code text
 )
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$

 select coalesce(

  (

   select jsonb_build_object(

    'found',true,

    'certificate_id',v.code,

    'recipient_name',v.recipient_name,

    'programme_name',
     'She Leads Climate Mentorship Programme',

    'cohort',c.cohort_name,

    'award_type','completion',

    'issued_at',c.issued_at,

    'status',

     case

      when v.revoked_at is not null

       or not coalesce(
        r.eligibility_approved,
        false
       )

      then 'revoked'

      when c.cohort_key='she-leads-asia-c1-2027'

       and not coalesce(

        private.womate_asia_credential_academically_valid(

         c.cohort_key,

         c.user_id

        ),

        false

       )

      then 'revoked'

      else 'issued'

     end

   )

   from private.womate_2027_credentials v

   join public.canopy_certificates c

    on c.id=v.certificate_id

   join public.canopy_programme_cohorts pc

    on pc.cohort_key=c.cohort_key

   left join public.canopy_2027_certificate_reviews r

    on r.cohort_key=c.cohort_key

    and r.user_id=c.user_id

   where length(
    btrim(coalesce(p_code,''))
   ) between 1 and 128

     and v.code=upper(
      btrim(coalesce(p_code,''))
     )

     and (now() at time zone 'UTC')::date
         >=(pc.delivery_rules->>'graduation_date')::date

  ),

  jsonb_build_object(
   'found',false
  )

 );

$function$;

revoke all on function
 public.womate_verify_certificate_2027(text)
from public,anon,authenticated;

grant execute on function
 public.womate_verify_certificate_2027(text)
to anon,authenticated;

-- ==========================================
-- 5. VERIFY PERMISSION POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'private.womate_asia_credential_academically_valid(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous access to internal academic evaluation';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_credential_academically_valid(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Client access to internal academic evaluation';

 end if;

 if has_function_privilege(

  'anon',

  'public.canopy_27_my_credential(text)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous access to private learner credentials';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.canopy_27_my_credential(text)',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated credential retrieval unavailable';

 end if;

 if not has_function_privilege(

  'anon',

  'public.womate_verify_certificate_2027(text)',

  'EXECUTE'

 ) then

  raise exception
   'Public certificate verification unavailable';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.womate_verify_certificate_2027(text)',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated certificate verification unavailable';

 end if;

 if has_table_privilege(

  'anon',

  'private.womate_2027_credentials',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Anonymous direct credential register access';

 end if;

 if has_table_privilege(

  'authenticated',

  'private.womate_2027_credentials',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Authenticated direct credential register access';

 end if;

end;

$verify$;


-- Original release migration: 20261213231438_asia_staff_runtime_appointment_authorization
-- WOMATE Release 08.6J.3D
-- Runtime appointment-bound staff authorization.
--
-- Asia Cohort 1, 2027.
-- Recruitment-bound coordinator access.
--
-- No staff records are deleted.
-- No historical appointments are rewritten.
-- No administrative permissions are granted.



-- ==========================================
-- 1. VERIFY REQUIRED DATABASE STRUCTURE
-- ==========================================

do $check$

begin

 if to_regclass(
  'private.womate_asia_team_applications'
 ) is null then

  raise exception
   'Asia team applications table missing';

 end if;

 if to_regclass(
  'private.womate_asia_staff_offers'
 ) is null then

  raise exception
   'Asia staff offer register missing';

 end if;

 if to_regclass(
  'public.canopy_cohort_staff_assignments'
 ) is null then

  raise exception
   'Cohort staff assignment register missing';

 end if;

 if to_regprocedure(
  'private.womate_27_staff_operate(text,text,text)'
 ) is null then

  raise exception
   'Existing staff authorization function missing';

 end if;

end;

$check$;

-- ==========================================
-- 2. VERIFY CURRENT APPOINTMENT IDENTITY
-- ==========================================

create or replace function
 private.womate_asia_coordinator_appointment_valid(

  p_user uuid,

  p_cohort text,

  p_module text

 )
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$

 select

  auth.uid() is not null

  and p_user=auth.uid()

  and p_cohort='she-leads-asia-c1-2027'

  and p_module in(
   '01','02','03','04','05'
  )

  and exists(

   select 1

   from auth.users u

   join private.womate_asia_team_applications a

    on lower(btrim(a.email))=
       lower(btrim(u.email))

   join private.womate_asia_staff_offers o

    on o.application_id=a.id

   where u.id=p_user

    and u.email_confirmed_at is not null

    and u.deleted_at is null

    and a.cohort_key=p_cohort

    and a.role_key='coordinators'

    and a.status='appointed'

    and a.email_verified_at is not null

    and a.module_id=p_module
    and a.module_confirmed_at is not null
    and a.module_confirmed_by is not null

    and o.accepted_at is not null

    and o.declined_at is null

  );

$function$;

revoke all on function
 private.womate_asia_coordinator_appointment_valid(
  uuid,text,text
 )
from public,anon,authenticated;

-- ==========================================
-- 3. PRESERVE EXISTING STAFF AUTHORIZATION
--    AND ADD ASIA APPOINTMENT VERIFICATION
-- ==========================================

create or replace function
 private.womate_27_staff_operate(

  p_cohort text,

  p_module text,

  p_action text

 )
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$

 select

  auth.uid() is not null

  and p_cohort in(

   'she-leads-asia-c1-2027',

   'she-leads-climate-c3-2027'

  )

  and (

   -- Preserve existing WOMATE administrator
   -- authorization.

   public.canopy_is_womate_admin(
    auth.uid()
   )

   or exists(

    select 1

    from public.canopy_cohort_staff_assignments s

    where s.user_id=auth.uid()

     and s.cohort_key=p_cohort

     and s.status='active'

     and (

      -- Existing cohort-wide operational
      -- permissions remain unchanged.

      s.staff_role in(

       'programme_lead',

       'programme_operations'

      )

      or (

       p_module in(
        '01','02','03','04','05'
       )

       and regexp_replace(

        s.module_id,

        '^module-',

        ''

       )=p_module

       and (

        (

         s.staff_role='programme_coordinator'

         and p_action in(
          'attendance',
          'review'
         )

         and case

          when p_cohort=
           'she-leads-asia-c1-2027'

          then coalesce(

           private.womate_asia_coordinator_appointment_valid(

            auth.uid(),

            p_cohort,

            p_module

           ),

           false

          )

          else true

         end

        )

        or (

         s.staff_role='mentor_lead'

         and p_action='attendance'

        )

       )

      )

     )

   )

  );

$function$;

-- Preserve the existing function's grants.
-- This migration does not add client access
-- to the private staff authorization function.

-- ==========================================
-- 4. VERIFY PERMISSION POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'private.womate_asia_coordinator_appointment_valid(uuid,text,text)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous appointment validation access detected';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_coordinator_appointment_valid(uuid,text,text)',

  'EXECUTE'

 ) then

  raise exception
   'Private appointment validation exposed to clients';

 end if;

 if has_table_privilege(

  'anon',

  'private.womate_asia_team_applications',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Anonymous recruitment table access detected';

 end if;

 if has_table_privilege(

  'authenticated',

  'private.womate_asia_team_applications',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Authenticated direct recruitment table access detected';

 end if;

 if has_table_privilege(

  'authenticated',

  'private.womate_asia_staff_offers',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Authenticated direct staff offer access detected';

 end if;

 if position(

  'womate_asia_coordinator_appointment_valid'

  in pg_get_functiondef(

   'private.womate_27_staff_operate(text,text,text)'::regprocedure

  )

 )=0 then

  raise exception
   'Runtime appointment authorization safeguard missing';

 end if;

end;

$verify$;


-- Original release migration: 20261213231613_collaboration_bounded_read_receipts
-- WOMATE Release 08.6J.3E.1
-- Bounded collaboration read receipts.
--
-- Preserve existing conversations and read states.
-- Prevent marking newly arrived messages as read
-- beyond the message acknowledged by the client.
--
-- The previous RPC remains temporarily available
-- for backward deployment compatibility.



-- ==========================================
-- 1. VERIFY DATABASE STRUCTURE
-- ==========================================

do $check$

begin

 if to_regclass(
  'public.canopy_public_collaboration_requests'
 ) is null then

  raise exception
   'Collaboration request table missing';

 end if;

 if to_regclass(
  'public.canopy_public_collaboration_messages'
 ) is null then

  raise exception
   'Collaboration message table missing';

 end if;

 if to_regprocedure(
  'public.canopy_talent_is_visible(uuid)'
 ) is null then

  raise exception
   'Talent Discovery visibility function missing';

 end if;

 if to_regprocedure(
  'public.canopy_mark_collaboration_read(uuid)'
 ) is null then

  raise exception
   'Existing read receipt function missing';

 end if;

 if not exists(

  select 1

  from information_schema.columns

  where table_schema='public'

   and table_name=
       'canopy_public_collaboration_requests'

   and column_name='recipient_read_at'

 ) then

  raise exception
   'Existing collaboration read timestamp missing';

 end if;

end;

$check$;

-- ==========================================
-- 2. CREATE BOUNDED READ RECEIPT FUNCTION
-- ==========================================

create or replace function
 public.canopy_mark_collaboration_read_v2(

  p_request uuid,

  p_message uuid default null

 )
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$

declare

 v_user uuid:=auth.uid();

 v_request_created timestamptz;

 v_acknowledged_at timestamptz;

begin

 if v_user is null then

  raise exception
   'Authentication required';

 end if;

 if p_request is null then

  raise exception
   'Collaboration request required';

 end if;

 if not coalesce(

  public.canopy_talent_is_visible(
   v_user
  ),

  false

 ) then

  raise exception
   'A live Talent Discovery profile is required';

 end if;

 -- Verify ownership and lock the request
 -- before updating the read receipt.

 select r.created_at

 into v_request_created

 from public.canopy_public_collaboration_requests r

 where r.id=p_request

   and r.recipient_id=v_user
   and r.status in ('pending','accepted')
 for update;

 if not found then

  raise exception
   'Collaboration request unavailable';

 end if;

 -- A null message acknowledges only the
 -- original collaboration request.
 --
 -- It must not acknowledge all messages
 -- that currently exist in the database.

 if p_message is null then

  v_acknowledged_at:=v_request_created;

 else

  -- The acknowledged message must belong
  -- to this exact conversation and must
  -- have originated from the visitor.

  select m.created_at

  into v_acknowledged_at

  from public.canopy_public_collaboration_messages m

  where m.id=p_message

    and m.request_id=p_request

    and m.sender_kind='visitor';

  if not found then

   raise exception
    'Invalid collaboration message acknowledgement';

  end if;

 end if;

 if v_acknowledged_at is null then

  raise exception
   'Message acknowledgement timestamp unavailable';

 end if;

 -- Reject unexpectedly future-dated records.

 if v_acknowledged_at>clock_timestamp() then

  raise exception
   'Invalid acknowledgement timestamp';

 end if;

 -- Read receipts may advance but cannot
 -- move backwards when an older browser
 -- tab acknowledges a previous message.

 update public.canopy_public_collaboration_requests r

 set recipient_read_at=greatest(

  coalesce(

   r.recipient_read_at,

   '-infinity'::timestamptz

  ),

  v_acknowledged_at

 )

 where r.id=p_request

   and r.recipient_id=v_user;

 return found;

end;

$function$;

revoke all on function
 public.canopy_mark_collaboration_read_v2(uuid,uuid)
from public,anon,authenticated;

grant execute on function
 public.canopy_mark_collaboration_read_v2(uuid,uuid)
to authenticated;

-- ==========================================
-- 3. VERIFY PERMISSION POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'public.canopy_mark_collaboration_read_v2(uuid,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous read receipt access detected';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.canopy_mark_collaboration_read_v2(uuid,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated read receipt function unavailable';

 end if;

 if has_table_privilege(

  'authenticated',

  'public.canopy_public_collaboration_requests',

  'INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Unexpected direct collaboration request write access';

 end if;

 if has_table_privilege(

  'authenticated',

  'public.canopy_public_collaboration_messages',

  'INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Unexpected direct collaboration message write access';

 end if;

 if has_table_privilege(

  'anon',

  'public.canopy_public_collaboration_messages',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Unexpected anonymous collaboration message access';

 end if;

 if to_regprocedure(

  'public.canopy_mark_collaboration_read(uuid)'

 ) is null then

  raise exception
   'Backward-compatible receipt endpoint missing';

 end if;

end;

$verify$;


-- Transactional release postconditions. Any failure aborts the release.
DO $release_acceptance$
BEGIN
 IF current_setting('womate.release086_legacy_verify_hash') IS DISTINCT FROM md5(pg_get_functiondef('public.womate_verify_certificate(text)'::regprocedure))
 THEN RAISE EXCEPTION 'Historical credential verification changed'; END IF;
 IF current_setting('womate.release086_africa_rules_hash') IS DISTINCT FROM
    coalesce((SELECT md5(delivery_rules::text) FROM public.canopy_programme_cohorts WHERE cohort_key='she-leads-climate-c3-2027'),'missing')
 THEN RAISE EXCEPTION 'Africa delivery rules changed'; END IF;
 IF current_setting('womate.release086_asia_other_rules_hash') IS DISTINCT FROM
    (SELECT md5((delivery_rules-'graduation_date')::text) FROM public.canopy_programme_cohorts WHERE cohort_key='she-leads-asia-c1-2027')
 THEN RAISE EXCEPTION 'Unrelated Asia delivery rules changed'; END IF;
 IF (SELECT delivery_rules->>'graduation_date' FROM public.canopy_programme_cohorts WHERE cohort_key='she-leads-asia-c1-2027')
    IS DISTINCT FROM '2027-04-22' THEN RAISE EXCEPTION 'Graduation date mismatch'; END IF;
 IF (SELECT enabled FROM private.womate_asia_team_mail_config WHERE singleton) IS DISTINCT FROM false
 THEN RAISE EXCEPTION 'Recruitment mail pause changed'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.womate_admissions_email_templates WHERE template_key='asia_team_staff_onboarding' AND active)
 THEN RAISE EXCEPTION 'Appointment template missing'; END IF;
 IF (SELECT count(*) FROM cron.job WHERE jobname='womate-asia-climate-mission-matching' AND active
  AND schedule='*/15 * * * *' AND command='select private.asia_mission_match();')<>1
 THEN RAISE EXCEPTION 'Mission scheduler changed'; END IF;
 IF has_function_privilege('anon','public.canopy_27_save_assignment_draft(text,text,text,text,text)','EXECUTE')
    OR has_function_privilege('anon','public.canopy_27_review_asia_assignment(uuid,text,integer,integer,integer,text)','EXECUTE')
    OR has_function_privilege('authenticated','public.womate_asia_validate_staff_mail(uuid)','EXECUTE')
    OR NOT has_function_privilege('service_role','public.womate_asia_validate_staff_mail(uuid)','EXECUTE')
 THEN RAISE EXCEPTION 'Unexpected release RPC permission'; END IF;
 IF (public.womate_verify_certificate_2027('WOMATE-RELEASE-086-NONEXISTENT-CREDENTIAL')->>'found') IS DISTINCT FROM 'false'
 THEN RAISE EXCEPTION 'Unknown public credential response invalid'; END IF;
 IF public.canopy_27_my_credential('she-leads-asia-c1-2027') IS DISTINCT FROM '{}'::jsonb
 THEN RAISE EXCEPTION 'Private credential unexpectedly exposed'; END IF;
 IF (public.womate_asia_validate_staff_mail('00000000-0000-0000-0000-000000000000'::uuid)->>'allowed') IS DISTINCT FROM 'false'
 THEN RAISE EXCEPTION 'Invalid mail queue permitted'; END IF;
 BEGIN
  PERFORM public.womate_asia_my_graduation_readiness();
  RAISE EXCEPTION 'Unauthenticated readiness unexpectedly succeeded';
 EXCEPTION WHEN OTHERS THEN
  IF SQLERRM<>'Authentication required' THEN RAISE; END IF;
 END;
 BEGIN
  PERFORM public.canopy_mark_collaboration_read_v2(NULL,NULL);
  RAISE EXCEPTION 'Unauthenticated receipt unexpectedly succeeded';
 EXCEPTION WHEN OTHERS THEN
  IF SQLERRM<>'Authentication required' THEN RAISE; END IF;
 END;
 BEGIN
  PERFORM public.womate_asia_claim_staff_appointment();
  RAISE EXCEPTION 'Unauthenticated appointment claim unexpectedly succeeded';
 EXCEPTION WHEN OTHERS THEN
  IF SQLERRM<>'Sign in to activate your appointment' THEN RAISE; END IF;
 END;
END;
$release_acceptance$;
COMMIT;
