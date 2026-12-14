-- WOMATE Release 08.6D
-- Appointment-linked automatic coordinator access.
-- Asia 2027 only. Historical cohorts are unaffected.

BEGIN;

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

COMMIT;
