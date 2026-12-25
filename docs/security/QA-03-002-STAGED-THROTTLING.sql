-- QA 03.002 STAGED MIGRATION — NOT FOR UNTESTED PRODUCTION EXECUTION.
-- Adds atomic, bounded throttling to public interest and collaboration RPCs.
-- Requires isolated regression testing and an explicit production rollout decision.
begin;
create table if not exists private.womate_public_abuse_counters (
 endpoint text not null, bucket_start timestamptz not null, key_hash text not null,
 attempts integer not null default 0, primary key(endpoint,bucket_start,key_hash)
);
alter table private.womate_public_abuse_counters enable row level security;
revoke all on private.womate_public_abuse_counters from public,anon,authenticated;

create or replace function private.womate_public_abuse_guard(
 p_endpoint text,p_email text,p_hourly_limit integer
) returns boolean language plpgsql security invoker set search_path='' as $fn$
declare v_bucket timestamptz:=date_trunc('hour',clock_timestamp());
 v_key text; v_attempts integer;
begin
 if p_endpoint not in ('asia_interest','public_collaboration') or p_hourly_limit not between 1 and 100 then
  raise exception 'Invalid abuse guard configuration';
 end if;
 -- Digest avoids storing raw email in the counter table. Existing email is already
 -- processed by the original RPC; this is not a claim of irreversible anonymisation.
 v_key:=encode(extensions.digest(lower(trim(coalesce(p_email,''))),'sha256'),'hex');
 insert into private.womate_public_abuse_counters as c(endpoint,bucket_start,key_hash,attempts)
 values(p_endpoint,v_bucket,v_key,1)
 on conflict(endpoint,bucket_start,key_hash) do update
 set attempts=least(c.attempts+1,1000000)
 returning attempts into v_attempts;
 if v_attempts>p_hourly_limit then
  return false;
 end if;
 return true;
end $fn$;
revoke all on function private.womate_public_abuse_guard(text,text,integer) from public,anon,authenticated;

-- Integration instructions: insert the guard into the EXISTING validated RPC
-- AFTER honeypot and field validation, BEFORE the first write.
-- asia_interest: IF NOT private.womate_public_abuse_guard('asia_interest',e,5) THEN\n--   RETURN jsonb_build_object('ok',true); END IF;\n-- CAUTION: returning ok=true may mislead a legitimate user. Agree on truthful UX\n-- before integrating; consider a separate neutral rate-limit response.
-- public_collaboration: IF NOT private.womate_public_abuse_guard('public_collaboration',clean_email,3) THEN\n--   RETURN jsonb_build_object('rate_limited',true); END IF;
-- Do not blindly replace existing functions: preserve grants, ownership,
-- search_path, existing validation, duplicate behavior and notification writes.
-- The helper alone DOES NOT enforce throttling until integrated.\n-- IMPORTANT: throwing an exception after increment would roll back the counter\n-- in PostgreSQL; callers must return normally when denied. A caller that raises\n-- an exception later may also roll back its counter increment. Test this.\n-- This is email-keyed, not site-wide IP/device throttling; rotating emails bypasses it.\n-- Prune expired counters through a reviewed maintenance path; do not add unbounded scans.
commit;
