BEGIN;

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

COMMIT;
