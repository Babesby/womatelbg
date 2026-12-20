CREATE TABLE IF NOT EXISTS private.womate_asia_staff_final_selections (
 application_id uuid PRIMARY KEY REFERENCES private.womate_asia_team_applications(id) ON DELETE CASCADE,
 module_id text NOT NULL CHECK(module_id IN ('01','02','03','04','05')),
 selected_by uuid NOT NULL,
 selected_at timestamptz NOT NULL DEFAULT now(),
 guide_id text NOT NULL, guide_version integer NOT NULL
);
ALTER TABLE private.womate_asia_staff_final_selections ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON private.womate_asia_staff_final_selections FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION private.womate_asia_staff_selection_authorized(p_application uuid,p_module text)
RETURNS boolean LANGUAGE sql STABLE SECURITY INVOKER SET search_path='' AS $fn$
 SELECT EXISTS(SELECT 1 FROM private.womate_asia_staff_final_selections s WHERE s.application_id=p_application AND s.module_id=p_module)
 OR EXISTS(SELECT 1 FROM private.womate_asia_staff_offers o JOIN private.womate_asia_team_applications a ON a.id=o.application_id WHERE o.application_id=p_application AND a.module_id=p_module AND a.email_verified_at IS NOT NULL AND o.accepted_at IS NOT NULL AND o.declined_at IS NULL)
$fn$;
REVOKE ALL ON FUNCTION private.womate_asia_staff_selection_authorized(uuid,text) FROM PUBLIC,anon,authenticated;


CREATE OR REPLACE FUNCTION private.womate_asia_appointment_communications()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $fn$
DECLARE v_session jsonb;
BEGIN
 IF NEW.cohort_key<>'she-leads-asia-c1-2027' OR NEW.status<>'appointed' OR OLD.status=NEW.status OR NEW.role_key NOT IN ('coordinators','speakers','hosts') THEN RETURN NEW; END IF;
 IF NOT private.womate_asia_staff_selection_authorized(NEW.id,NEW.module_id) THEN RAISE EXCEPTION 'Final administrator selection or previous accepted engagement required'; END IF;
 IF NEW.module_confirmed_at IS NULL OR NEW.module_confirmed_by IS NULL OR coalesce(NEW.module_id,'') NOT IN ('01','02','03','04','05') THEN RAISE EXCEPTION 'Confirmed module required'; END IF;
 IF NEW.role_key='hosts' THEN
  v_session:=private.womate_host_mail_content(NEW.full_name,NEW.module_id,false);
  IF NOT coalesce((v_session->>'guide_approved')::boolean,false) OR NOT coalesce((v_session->>'session_ready')::boolean,false) THEN RAISE EXCEPTION 'Configure session and approve host session sheet before appointment'; END IF;
 END IF;
 RETURN NEW;
END $fn$;

CREATE OR REPLACE FUNCTION private.womate_asia_auto_activate_coordinator()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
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

    IF NOT private.womate_asia_staff_selection_authorized(NEW.id,NEW.module_id) THEN RAISE EXCEPTION 'Confirmed final staff selection required'; END IF;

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


CREATE OR REPLACE FUNCTION public.womate_asia_claim_staff_appointment()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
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

    WHERE a.cohort_key = 'she-leads-asia-c1-2027'
      AND a.role_key = 'coordinators'
      AND a.status = 'appointed'
      AND lower(trim(a.email)) = v_email
      AND private.womate_asia_staff_selection_authorized(a.id,a.module_id)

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


CREATE OR REPLACE FUNCTION private.womate_asia_coordinator_appointment_valid(p_user uuid, p_cohort text, p_module text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$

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

   where u.id=p_user

    and u.email_confirmed_at is not null

    and u.deleted_at is null

    and a.cohort_key=p_cohort

    and a.role_key='coordinators'

    and a.status='appointed'

    and a.module_id=p_module
    and a.module_confirmed_at is not null
    and a.module_confirmed_by is not null
    and private.womate_asia_staff_selection_authorized(a.id,a.module_id)

  );

$function$;


CREATE OR REPLACE FUNCTION public.womate_2027_create_staff_code(p_cohort text, p_role text, p_module text, p_email text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_code text; v_id uuid; v_app uuid;
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF p_cohort IS NULL OR p_cohort NOT IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') THEN RAISE EXCEPTION 'Unsupported cohort'; END IF;
 IF p_cohort='she-leads-asia-c1-2027' AND p_role='mentor_lead' THEN RAISE EXCEPTION 'Use Learning Experience Coordinator for new Asia appointments'; END IF;
 IF p_cohort='she-leads-asia-c1-2027' AND p_role='speaker_manager' THEN RAISE EXCEPTION 'Speaker Manager is not an Asia 2027 staff role'; END IF;
 IF p_email IS NULL OR position('@' in trim(p_email))<2 THEN RAISE EXCEPTION 'Enter intended staff email'; END IF;
 if p_cohort='she-leads-asia-c1-2027' and p_role='programme_coordinator' and not (
   lower(trim(p_email))='cirquvosupport@gmail.com' and exists (
     select 1 from auth.users u where lower(u.email)=lower(trim(p_email)) and u.email_confirmed_at is not null
   )
 ) then
 select a.id into v_app from private.womate_asia_team_applications a where a.cohort_key=p_cohort and a.role_key='coordinators' and lower(a.email)=lower(trim(p_email)) and a.status='appointed' and private.womate_asia_staff_selection_authorized(a.id,a.module_id) and p_module='module-'||a.module_id for update of a;
 if v_app is null then raise exception 'Confirmed coordinator appointment for this email and module required'; end if;
 if exists(select 1 from private.womate_2027_staff_codes where recruitment_application_id=v_app and redeemed_at is not null) then raise exception 'Appointment already activated'; end if;
 update private.womate_2027_staff_codes set revoked_at=now() where recruitment_application_id=v_app and redeemed_at is null and revoked_at is null;
 end if;
 v_code:='W27-'||upper(replace(gen_random_uuid()::text,'-',''))||upper(replace(gen_random_uuid()::text,'-',''));
 INSERT INTO private.womate_2027_staff_codes(cohort_key,staff_role,module_id,intended_email,code_hash,created_by,expires_at,recruitment_application_id)
 VALUES(p_cohort,p_role,p_module,lower(trim(p_email)),encode(sha256(convert_to(v_code,'UTF8')),'hex'),auth.uid(),now()+interval '14 days',v_app) RETURNING id INTO v_id;
 RETURN jsonb_build_object('id',v_id,'access_code',v_code,'cohort_key',p_cohort,'staff_role',p_role,'module_id',p_module);
END $function$;


CREATE OR REPLACE FUNCTION public.womate_2027_activate_staff_code(p_code text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE c private.womate_2027_staff_codes%rowtype; v_region text; v_email text;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in first'; END IF;
 SELECT lower(email) INTO v_email FROM auth.users WHERE id=auth.uid() AND email_confirmed_at IS NOT NULL;
 IF v_email IS NULL THEN RAISE EXCEPTION 'Verify your email first'; END IF;
 SELECT * INTO c FROM private.womate_2027_staff_codes WHERE code_hash=encode(sha256(convert_to(upper(trim(p_code)),'UTF8')),'hex') FOR UPDATE;
 IF NOT FOUND OR c.intended_email<>v_email OR c.revoked_at IS NOT NULL OR c.expires_at<=now() THEN RAISE EXCEPTION 'Invalid or expired staff code'; END IF;
 IF c.cohort_key='she-leads-asia-c1-2027' AND c.staff_role='mentor_lead' THEN RAISE EXCEPTION 'Contact WOMATE for a combined coordinator appointment'; END IF;
 IF c.cohort_key='she-leads-asia-c1-2027' AND c.staff_role='speaker_manager' THEN RAISE EXCEPTION 'Speaker Manager is not an Asia 2027 staff role'; END IF;
 IF c.cohort_key='she-leads-asia-c1-2027' AND c.staff_role='programme_coordinator'
 AND NOT (v_email='cirquvosupport@gmail.com' AND c.recruitment_application_id IS NULL)
 AND NOT EXISTS(select 1 from private.womate_asia_team_applications a where a.id=c.recruitment_application_id and a.cohort_key=c.cohort_key and a.role_key='coordinators' and a.status='appointed' and lower(a.email)=v_email and c.module_id='module-'||a.module_id and private.womate_asia_staff_selection_authorized(a.id,a.module_id)) THEN RAISE EXCEPTION 'Confirmed appointment required; request a new onboarding code'; END IF;
 SELECT region INTO v_region FROM public.canopy_programme_cohorts WHERE cohort_key=c.cohort_key;
 -- A consumed code may only reopen its own still-active assignment, never restore revoked access.
 IF c.redeemed_at IS NOT NULL THEN
  IF c.redeemed_by IS DISTINCT FROM auth.uid() OR NOT EXISTS(
   SELECT 1 FROM public.canopy_cohort_staff_assignments a
   WHERE a.cohort_key=c.cohort_key AND a.user_id=auth.uid() AND a.staff_role=c.staff_role
     AND a.status='active' AND a.module_id IS NOT DISTINCT FROM c.module_id
     AND a.updated_at<=c.redeemed_at
  ) THEN RAISE EXCEPTION 'This staff code is no longer active; request a fresh code'; END IF;
  RETURN jsonb_build_object('cohort_key',c.cohort_key,'staff_role',c.staff_role,'module_id',c.module_id);
 END IF;
 -- A new administrator-issued code can restore a previously inactive assignment only
 -- if it was issued after that assignment's last access change.
 INSERT INTO public.canopy_cohort_staff_assignments AS a(cohort_key,user_id,staff_role,region_scope,module_id,status)
 VALUES(c.cohort_key,auth.uid(),c.staff_role,v_region,c.module_id,'active')
 ON CONFLICT(cohort_key,user_id,staff_role) DO UPDATE
 SET status='active',region_scope=excluded.region_scope,module_id=excluded.module_id,
     updated_at=CASE WHEN a.status='active' AND a.module_id IS NOT DISTINCT FROM excluded.module_id
                     THEN a.updated_at ELSE now() END
 WHERE (a.status='active' AND a.module_id IS NOT DISTINCT FROM excluded.module_id)
       OR c.created_at>a.updated_at;
 IF NOT FOUND THEN RAISE EXCEPTION 'Request a fresh staff code issued after the last access change'; END IF;
 UPDATE private.womate_2027_staff_codes SET redeemed_by=auth.uid(),redeemed_at=now() WHERE id=c.id;
 RETURN jsonb_build_object('cohort_key',c.cohort_key,'staff_role',c.staff_role,'module_id',c.module_id);
END $function$;


CREATE OR REPLACE FUNCTION private.womate_asia_finalize_staff_selection(p_id uuid,p_note text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $fn$
DECLARE a private.womate_asia_team_applications%rowtype; g private.womate_asia_documents%rowtype; v_session jsonb; v_start timestamptz; v_end timestamptz; v_role text; v_schedule text; v_id text; v_topic text; v_enabled boolean; v_details jsonb;
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator required'; END IF;
 SELECT * INTO a FROM private.womate_asia_team_applications WHERE id=p_id AND cohort_key='she-leads-asia-c1-2027' AND role_key IN ('speakers','hosts','coordinators') FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Staff applicant not found'; END IF;
 IF a.status='appointed' AND EXISTS(SELECT 1 FROM private.womate_asia_staff_final_selections WHERE application_id=a.id) THEN RETURN true; END IF;
 IF a.status NOT IN ('shortlisted','selected','accepted') THEN RAISE EXCEPTION 'Shortlist applicant first'; END IF;
 IF a.module_confirmed_at IS NULL OR a.module_confirmed_by IS NULL OR coalesce(a.module_id,'') NOT IN ('01','02','03','04','05') THEN RAISE EXCEPTION 'Confirm final module before selection'; END IF;
 IF EXISTS(SELECT 1 FROM private.womate_asia_staff_offers o WHERE o.application_id=a.id AND o.declined_at IS NOT NULL) THEN RAISE EXCEPTION 'This applicant declined an earlier engagement'; END IF;
 LOCK TABLE private.womate_asia_documents IN SHARE MODE;
 v_role:=CASE a.role_key WHEN 'speakers' THEN 'Guest Speaker' WHEN 'hosts' THEN 'Programme Host / Moderator' ELSE 'Learning Experience Coordinator' END;
 v_id:=CASE a.role_key WHEN 'speakers' THEN 'speaker' WHEN 'hosts' THEN 'host' ELSE 'coordinator' END||'-session-'||a.module_id;
 SELECT * INTO g FROM private.womate_asia_documents WHERE id=v_id ORDER BY version DESC LIMIT 1;
 IF NOT FOUND OR g.status<>'approved' THEN RAISE EXCEPTION 'Approve the assigned module guide before selecting'; END IF;
 SELECT delivery_rules->'live_sessions'->a.module_id INTO v_session FROM public.canopy_programme_cohorts WHERE cohort_key=a.cohort_key FOR SHARE;
 v_start:=nullif(v_session->>'starts_at','')::timestamptz; v_end:=nullif(v_session->>'ends_at','')::timestamptz;
 IF v_start IS NULL OR v_end IS NULL OR v_end<=v_start THEN RAISE EXCEPTION 'Configure the assigned module session before selecting'; END IF;
 v_schedule:=to_char(v_start AT TIME ZONE 'UTC','FMDay, DD FMMonth YYYY')||' · '||to_char(v_start AT TIME ZONE 'UTC','HH24:MI')||'–'||to_char(v_end AT TIME ZONE 'UTC','HH24:MI')||' GMT';
 v_topic:=CASE a.module_id WHEN '01' THEN 'Climate Risk Across Asian Communities' WHEN '02' THEN 'Gender-responsive Resilience & Adaptation' WHEN '03' THEN 'Regional Climate Solutions & Responsible Innovation' WHEN '04' THEN 'Governance, Finance & Public Influence' WHEN '05' THEN 'Cross-regional Leadership & Professional Pathways' END;
 SELECT enabled INTO v_enabled FROM private.womate_asia_team_mail_config WHERE singleton;
 v_details:=jsonb_build_object('name',a.full_name,'role_label',v_role,'role_key',a.role_key,'module_id',a.module_id,'module_label','Module '||a.module_id,'module_topic',v_topic,'session_schedule',v_schedule,'guide_title',g.title,'guide_body',g.body,'guide_version',g.version);
 INSERT INTO private.womate_asia_staff_final_selections(application_id,module_id,selected_by,guide_id,guide_version) VALUES(a.id,a.module_id,auth.uid(),g.id,g.version);
 -- Cancel unsent obsolete proposals; do not fabricate the applicant's acceptance.
 UPDATE public.womate_admissions_email_queue SET status='cancelled',next_attempt_at='infinity'::timestamptz,payload=payload-'offer_url',updated_at=now() WHERE recruitment_application_id=a.id AND template_key='asia_team_offer' AND status IN ('pending','failed');
 INSERT INTO public.womate_admissions_email_queue(application_id,recruitment_application_id,cohort_key,recipient_email,recipient_name,template_key,subject,payload,event_key,next_attempt_at)
 VALUES(NULL,a.id,a.cohort_key,a.email,a.full_name,'asia_team_final_selection','WOMATE She Leads Asia 2027 | Selection as '||v_role,v_details,'asia-team:'||a.id::text||':final-selection',CASE WHEN v_enabled THEN now() ELSE 'infinity'::timestamptz END);
 UPDATE private.womate_asia_team_applications SET status='appointed',review_note=coalesce(p_note,review_note,''),reviewed_by=auth.uid(),updated_at=now() WHERE id=a.id;
 RETURN true;
END $fn$;
REVOKE ALL ON FUNCTION private.womate_asia_finalize_staff_selection(uuid,text) FROM PUBLIC,anon,authenticated;


CREATE OR REPLACE FUNCTION public.womate_asia_team_decide(p_id uuid, p_status text, p_note text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare old_status text;
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
select status into old_status from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' for update;
if p_status='selected' and exists(select 1 from private.womate_asia_team_applications where id=p_id and role_key in ('speakers','hosts','coordinators') and cohort_key='she-leads-asia-c1-2027') then return private.womate_asia_finalize_staff_selection(p_id,p_note); end if;
if old_status is null or p_status is null or not ((old_status='received' and p_status in ('shortlisted','rejected','closed')) or (old_status='shortlisted' and p_status in ('selected','rejected','closed')) or (old_status='selected' and p_status in ('accepted','closed')) or (old_status='accepted' and p_status in ('appointed','closed')) or (old_status='appointed' and p_status='closed' and exists(select 1 from private.womate_asia_team_applications where id=p_id and role_key in ('coordinators','speakers','hosts')))) then raise exception 'Invalid status transition'; end if;
if p_status in ('accepted','appointed') and exists(select 1 from private.womate_asia_team_applications where id=p_id and role_key in ('coordinators','hosts','speakers')) and not exists(select 1 from private.womate_asia_staff_offers where application_id=p_id and accepted_at is not null and declined_at is null) then raise exception 'Digital offer acceptance required before appointment'; end if;
update private.womate_asia_team_applications set status=p_status,review_note=coalesce(p_note,''),reviewed_by=auth.uid(),updated_at=now() where id=p_id;
return true;
end $function$;


CREATE OR REPLACE FUNCTION public.womate_asia_team_issue_offer(p_id uuid,p_terms text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $fn$
BEGIN
 RETURN private.womate_asia_finalize_staff_selection(p_id,NULL);
END $fn$;

UPDATE public.womate_admissions_email_templates SET active=false,updated_at=now() WHERE template_key='asia_team_offer';
UPDATE public.womate_admissions_email_queue SET status='cancelled',next_attempt_at='infinity'::timestamptz,payload=payload-'offer_url',last_error='Proposed engagement replaced by final selection letter',updated_at=now() WHERE template_key='asia_team_offer' AND status IN ('pending','failed');
INSERT INTO public.womate_admissions_email_templates(template_key,subject_template,heading,body_template,cta_label,cta_path,active)
VALUES('asia_team_final_selection','WOMATE She Leads Asia 2027 | Selection as {{role_label}}','Your selection is confirmed','Professional role-specific selection letter and approved module guide; no applicant confirmation required.',NULL,NULL,true)
ON CONFLICT(template_key) DO UPDATE SET subject_template=excluded.subject_template,heading=excluded.heading,body_template=excluded.body_template,cta_label=NULL,cta_path=NULL,active=true,updated_at=now();
CREATE OR REPLACE FUNCTION public.womate_asia_validate_final_selection_mail(p_queue uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $fn$
 SELECT EXISTS(
 SELECT 1 FROM public.womate_admissions_email_queue q
 JOIN private.womate_asia_team_applications a ON a.id=q.recruitment_application_id
 JOIN private.womate_asia_staff_final_selections s ON s.application_id=a.id
 WHERE q.id=p_queue AND q.template_key='asia_team_final_selection' AND q.status='sending'
 AND a.cohort_key='she-leads-asia-c1-2027' AND a.role_key IN ('coordinators','speakers','hosts')
 AND a.status='appointed' AND lower(trim(q.recipient_email))=lower(trim(a.email))
 AND a.module_id=s.module_id AND q.payload->>'module_id'=s.module_id
 AND q.payload->>'guide_version'=s.guide_version::text AND length(coalesce(q.payload->>'guide_body',''))>0
 AND EXISTS(SELECT 1 FROM private.womate_asia_team_mail_config WHERE singleton AND enabled)
 )
$fn$;
REVOKE ALL ON FUNCTION public.womate_asia_validate_final_selection_mail(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.womate_asia_validate_final_selection_mail(uuid) TO service_role;
