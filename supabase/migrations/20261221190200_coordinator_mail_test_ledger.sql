CREATE TABLE IF NOT EXISTS private.womate_coordinator_mail_tests (
 module_id text PRIMARY KEY CHECK(module_id IN ('01','02','03','04','05')),
 requested_at timestamptz NOT NULL DEFAULT now(),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','sending','sent','uncertain')),
 gmail_message_id text
);
ALTER TABLE private.womate_coordinator_mail_tests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON private.womate_coordinator_mail_tests FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.womate_claim_coordinator_mail_test()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $fn$
DECLARE m text; g private.womate_asia_documents%ROWTYPE; s jsonb;
BEGIN
 SELECT module_id INTO m FROM private.womate_coordinator_mail_tests WHERE status='pending' ORDER BY requested_at LIMIT 1 FOR UPDATE SKIP LOCKED;
 IF NOT FOUND THEN RETURN NULL; END IF;
 SELECT * INTO g FROM private.womate_asia_documents WHERE id='coordinator-session-'||m ORDER BY version DESC LIMIT 1;
 IF NOT FOUND OR g.status<>'approved' OR length(coalesce(g.body,''))=0 THEN RETURN NULL; END IF;
 SELECT delivery_rules->'live_sessions'->m INTO s FROM public.canopy_programme_cohorts WHERE cohort_key='she-leads-asia-c1-2027';
 IF s->>'starts_at' IS NULL OR s->>'ends_at' IS NULL THEN RETURN NULL; END IF;
 UPDATE private.womate_coordinator_mail_tests SET status='sending' WHERE module_id=m;
 RETURN jsonb_build_object('name','Phillipa (test preview)','role_key','coordinators','role_label','Learning Experience Coordinator','module_id',m,'module_label','Module '||m,'module_topic',CASE m WHEN '01' THEN 'Climate Risk Across Asian Communities' WHEN '02' THEN 'Gender-responsive Resilience & Adaptation' WHEN '03' THEN 'Regional Climate Solutions & Responsible Innovation' WHEN '04' THEN 'Governance, Finance & Public Influence' ELSE 'Cross-regional Leadership & Professional Pathways' END,'session_schedule',to_char((s->>'starts_at')::timestamptz AT TIME ZONE 'UTC','FMDay, DD FMMonth YYYY HH24:MI')||'–'||to_char((s->>'ends_at')::timestamptz AT TIME ZONE 'UTC','HH24:MI')||' GMT','guide_title',g.title,'guide_body',g.body,'guide_version',g.version);
END;
$fn$;
CREATE OR REPLACE FUNCTION public.womate_finish_coordinator_mail_test(p_module text,p_message text)
RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path TO ''
AS $fn$ UPDATE private.womate_coordinator_mail_tests SET status=CASE WHEN nullif(p_message,'') IS NULL THEN 'uncertain' ELSE 'sent' END,gmail_message_id=nullif(p_message,'') WHERE module_id=p_module AND status='sending' $fn$;
REVOKE ALL ON FUNCTION public.womate_claim_coordinator_mail_test(),public.womate_finish_coordinator_mail_test(text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.womate_claim_coordinator_mail_test(),public.womate_finish_coordinator_mail_test(text,text) TO service_role;