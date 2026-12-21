CREATE OR REPLACE FUNCTION private.womate_asia_finalize_staff_selection(p_id uuid, p_note text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
 INSERT INTO public.womate_admissions_email_queue(application_id,recruitment_application_id,cohort_key,recipient_email,recipient_name,template_key,subject,payload,event_key,next_attempt_at)
 VALUES(NULL,a.id,a.cohort_key,a.email,a.full_name,'asia_team_final_selection','WOMATE She Leads Asia 2027 | Selection as '||v_role,v_details,'asia-team:'||a.id::text||':final-selection',CASE WHEN v_enabled THEN now() ELSE 'infinity'::timestamptz END);
 UPDATE private.womate_asia_team_applications SET status='appointed',review_note=coalesce(p_note,review_note,''),reviewed_by=auth.uid(),updated_at=now() WHERE id=a.id;
 RETURN true;
END $function$;
