BEGIN;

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

COMMIT;
