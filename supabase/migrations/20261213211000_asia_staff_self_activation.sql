BEGIN;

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

COMMIT;
