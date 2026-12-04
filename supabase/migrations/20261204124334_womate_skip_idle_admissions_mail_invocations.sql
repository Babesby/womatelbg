DO $migration$
DECLARE current_command text; wrapped text; j bigint;
BEGIN
 SELECT jobid,command INTO STRICT j,current_command FROM cron.job WHERE jobname='womate-admissions-mail-worker';
 IF position('womate_admissions_email_queue' in current_command)>0 THEN RAISE EXCEPTION 'Worker already guarded; inspect before changing'; END IF;
 IF position('womate-admissions-mail' in current_command)=0 THEN RAISE EXCEPTION 'Unexpected worker command'; END IF;
 wrapped := 'DO $queue_guard$ BEGIN IF EXISTS (SELECT 1 FROM public.womate_admissions_email_queue WHERE status IN (''pending'',''failed'') AND next_attempt_at <= now()) AND EXISTS (SELECT 1 FROM private.womate_mail_worker_config WHERE singleton=true AND enabled=true) THEN PERFORM ' || regexp_replace(regexp_replace(trim(current_command), '^\s*select\s+', '', 'i'), ';\s*$', '') || '; END IF; END $queue_guard$;';
 PERFORM cron.alter_job(job_id := j, command := wrapped);
END
$migration$;
