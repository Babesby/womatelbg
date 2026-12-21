DO $migration$
DECLARE v_command text; v_old text := 'IF EXISTS (SELECT 1 FROM public.womate_admissions_email_queue WHERE status IN (''pending'',''failed'') AND next_attempt_at <= now()) AND EXISTS'; v_new text := 'IF (EXISTS (SELECT 1 FROM public.womate_admissions_email_queue WHERE status IN (''pending'',''failed'') AND next_attempt_at <= now()) OR EXISTS (SELECT 1 FROM private.womate_coordinator_mail_tests WHERE status=''pending'')) AND EXISTS';
BEGIN
 SELECT command INTO STRICT v_command FROM cron.job WHERE jobname='womate-admissions-mail-worker';
 IF position(v_new in v_command)>0 THEN RETURN; END IF;
 IF position(v_old in v_command)=0 THEN RAISE EXCEPTION 'Unexpected mail worker scheduler condition'; END IF;
 PERFORM cron.alter_job((SELECT jobid FROM cron.job WHERE jobname='womate-admissions-mail-worker'),command:=replace(v_command,v_old,v_new));
END
$migration$;