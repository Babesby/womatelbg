-- Remove the unnecessary Asia institutional outreach draft from programme documentation.
-- The public partnership application route and actual partnership enquiries are untouched.
DO $remove_partner_pack$
BEGIN
 PERFORM pg_advisory_xact_lock(hashtextextended('partner',0));
 IF EXISTS (SELECT 1 FROM private.womate_asia_documents WHERE id='partner' AND (title<>'Partner information pack' OR status<>'draft')) THEN
  RAISE EXCEPTION 'Partner pack has changed or been approved; inspect before removal';
 END IF;
 DELETE FROM private.womate_asia_documents WHERE id='partner' AND title='Partner information pack';
END
$remove_partner_pack$;

