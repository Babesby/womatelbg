BEGIN;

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

COMMIT;
