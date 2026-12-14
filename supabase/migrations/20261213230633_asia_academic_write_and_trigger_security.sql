-- WOMATE Release 08.6J.2B
-- Asia academic write protection.
-- Existing historical cohort behaviour preserved.
-- Internal collaboration trigger permission hardening.
--
-- Prepared locally. Requires isolated database testing
-- before production execution.

begin;

-- ==========================================
-- 1. VERIFY EXPECTED DATABASE STRUCTURE
-- ==========================================

do $check$
begin

 if to_regclass(
  'public.canopy_2027_assignment_drafts'
 ) is null then

  raise exception
   'Required assignment draft table missing';

 end if;

 if to_regclass(
  'public.canopy_2027_submissions'
 ) is null then

  raise exception
   'Required submissions table missing';

 end if;

 if to_regprocedure(
  'public.canopy_27_submit_assignment_v2(text,text,text,text,text)'
 ) is null then

  raise exception
   'Expected submission function missing';

 end if;

 if to_regprocedure(
  'public.canopy_admin_collaboration_new_alert()'
 ) is null then

  raise exception
   'Expected collaboration notification trigger missing';

 end if;

end
$check$;

-- ==========================================
-- 2. PRIVATE ASIA ASSIGNMENT WRITE CHECK
-- ==========================================

create or replace function private.womate_asia_assignment_write_check(
 p_user uuid,
 p_cohort text,
 p_module text,
 p_submission boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $function$

declare

 v_rules jsonb;

 v_due timestamptz;

 v_grace timestamptz;

 v_speaker timestamptz;

 v_attempts integer;

 v_status text;

begin

 -- Deliberately isolate this safeguard
 -- to Asia Cohort 1, 2027.

 if p_cohort is distinct from
    'she-leads-asia-c1-2027' then

  raise exception
   'Unsupported academic safeguard cohort';

 end if;

 if auth.uid() is null
    or p_user is distinct from auth.uid() then

  raise exception
   'Assignment ownership required';

 end if;

 if not coalesce(
  public.canopy_27_member(
   p_cohort,
   p_user
  ),
  false
 ) then

  raise exception
   'Active cohort membership required';

 end if;

 if p_module is null
    or p_module !~ '^0[1-5]$' then

  raise exception
   'Invalid module';

 end if;

 if not coalesce(
  private.canopy_27_module_open(
   p_cohort,
   p_module
  ),
  false
 ) then

  raise exception
   'This module is not yet open';

 end if;

 select c.delivery_rules

 into v_rules

 from public.canopy_programme_cohorts c

 where c.cohort_key=p_cohort
   and c.cohort_year=2027;

 if v_rules is null then

  raise exception
   'Academic schedule unavailable';

 end if;

 v_due:=nullif(
  v_rules->'assignment_due_dates'->>p_module,
  ''
 )::timestamptz;

 v_grace:=nullif(
  v_rules->'assignment_grace_dates'->>p_module,
  ''
 )::timestamptz;

 v_speaker:=nullif(
  v_rules->'speaker_unlock_dates'->>p_module,
  ''
 )::timestamptz;

 if v_due is null then

  raise exception
   'Assignment deadline has not been published';

 end if;

 -- Match the existing submission lock key
 -- to serialize concurrent assignment operations.

 perform pg_catalog.pg_advisory_xact_lock(
  pg_catalog.hashtextextended(
   p_user::text||p_cohort||p_module,
   0
  )
 );

 if clock_timestamp()>
    coalesce(v_grace,v_due) then

  raise exception
   'Assignment deadline and grace period have passed';

 end if;

 -- Learners can prepare paragraph and practical
 -- work before the speaker challenge opens.
 --
 -- Actual submission still requires speaker
 -- challenge availability.

 if coalesce(p_submission,false) then

  if v_speaker is null
     or clock_timestamp()<v_speaker then

   raise exception
    'Speaker challenge is not open yet';

  end if;

 end if;

 -- Count attempts and identify the latest
 -- reviewed submission.

 select count(*)::integer

 into v_attempts

 from public.canopy_2027_submissions s

 where s.user_id=p_user
   and s.cohort_key=p_cohort
   and s.module_id=p_module;

 select s.status

 into v_status

 from public.canopy_2027_submissions s

 where s.user_id=p_user
   and s.cohort_key=p_cohort
   and s.module_id=p_module

 order by s.attempt desc

 limit 1;

 if exists(

  select 1

  from public.canopy_2027_submissions s

  where s.user_id=p_user
    and s.cohort_key=p_cohort
    and s.module_id=p_module
    and s.status='approved'

 ) then

  raise exception
   'This assignment has already been approved';

 end if;

 if v_status='submitted' then

  raise exception
   'Your assignment is awaiting WOMATE review';

 end if;

 if v_status='rejected' then

  raise exception
   'This assignment has been finally rejected';

 end if;

 if v_attempts>=3 then

  raise exception
   'Maximum of three assignment attempts reached';

 end if;

 if v_attempts>0
    and v_status is distinct from
        'needs_revision' then

  raise exception
   'The assignment is not available for revision';

 end if;

end;

$function$;

revoke all on function
 private.womate_asia_assignment_write_check(
  uuid,text,text,boolean
 )
from public,anon,authenticated;

-- ==========================================
-- 3. PROTECT DIRECT ASSIGNMENT DRAFT WRITES
-- ==========================================

create or replace function private.womate_asia_draft_write_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$

begin

 -- Stop attempts to move an existing Asia
 -- draft into another user, module or cohort.
 --
 -- Also prevent moving another cohort's draft
 -- into the Asia academic workspace.

 if tg_op='UPDATE' then

  if (

   old.cohort_key='she-leads-asia-c1-2027'

   or

   new.cohort_key='she-leads-asia-c1-2027'

  ) and (

   old.cohort_key is distinct from new.cohort_key

   or

   old.user_id is distinct from new.user_id

   or

   old.module_id is distinct from new.module_id

  ) then

   raise exception
    'Assignment draft identity cannot be changed';

  end if;

 end if;

 -- Other cohorts retain their existing workflow.

 if new.cohort_key is distinct from
    'she-leads-asia-c1-2027' then

  return new;

 end if;

 perform private.womate_asia_assignment_write_check(

  new.user_id,

  new.cohort_key,

  new.module_id,

  false

 );

 if length(
  coalesce(new.paragraph_response,'')
 )>10000 then

  raise exception
   'Draft exceeds 10000 characters';

 end if;

 if length(coalesce(new.evidence_url,''))>1000
    or length(coalesce(new.speaker_url,''))>1000 then

  raise exception
   'Evidence link is too long';

 end if;

 if btrim(coalesce(new.evidence_url,''))<>''
    and new.evidence_url !~*
        '^https://[^[:space:]]+$' then

  raise exception
   'Practical evidence requires an HTTPS link';

 end if;

 if btrim(coalesce(new.speaker_url,''))<>''
    and new.speaker_url !~*
        '^https://[^[:space:]]+$' then

  raise exception
   'Speaker evidence requires an HTTPS link';

 end if;

 -- Do not allow clients to forge the
 -- draft's last-updated timestamp.

 new.updated_at:=clock_timestamp();

 return new;

end;

$function$;

revoke all on function
 private.womate_asia_draft_write_guard()
from public,anon,authenticated;

drop trigger if exists
 womate_asia_draft_write_guard
 on public.canopy_2027_assignment_drafts;

create trigger womate_asia_draft_write_guard

before insert or update

on public.canopy_2027_assignment_drafts

for each row

execute function
 private.womate_asia_draft_write_guard();

-- ==========================================
-- 4. PROTECT FINAL SUBMISSION STATE
-- ==========================================

create or replace function private.womate_asia_submission_insert_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$

begin

 if new.cohort_key is distinct from
    'she-leads-asia-c1-2027' then

  return new;

 end if;

 perform private.womate_asia_assignment_write_check(

  new.user_id,

  new.cohort_key,

  new.module_id,

  true

 );


 -- Reject alternate inserts that bypass the three-part Asia assessment.
 IF new.status IS DISTINCT FROM 'submitted'
    OR new.score IS NOT NULL OR new.feedback IS NOT NULL
    OR new.reviewed_by IS NOT NULL OR new.reviewed_at IS NOT NULL
    OR new.paragraph_mark IS NOT NULL OR new.practical_mark IS NOT NULL OR new.speaker_mark IS NOT NULL
    OR new.attempt IS DISTINCT FROM (SELECT count(*)::integer+1 FROM public.canopy_2027_submissions s
       WHERE s.cohort_key=new.cohort_key AND s.user_id=new.user_id AND s.module_id=new.module_id)
 THEN RAISE EXCEPTION 'Invalid initial assessment state'; END IF;
 IF new.response IS NULL OR length(new.response)>10000
    OR cardinality(regexp_split_to_array(btrim(new.response),'[[:space:]]+'))<80
 THEN RAISE EXCEPTION 'The paragraph requires at least 80 words'; END IF;
 IF new.evidence_url IS NULL OR length(new.evidence_url)>1000
    OR btrim(new.evidence_url) !~* '^https://[^[:space:]]+$'
    OR new.speaker_url IS NULL OR length(new.speaker_url)>1000
    OR btrim(new.speaker_url) !~* '^https://[^[:space:]]+$'
 THEN RAISE EXCEPTION 'Practical and speaker HTTPS evidence required'; END IF;
 new.created_at:=clock_timestamp();
 return new;

end;

$function$;

revoke all on function
 private.womate_asia_submission_insert_guard()
from public,anon,authenticated;

drop trigger if exists
 womate_asia_submission_insert_guard
 on public.canopy_2027_submissions;

create trigger womate_asia_submission_insert_guard

before insert

on public.canopy_2027_submissions

for each row

execute function
 private.womate_asia_submission_insert_guard();

-- ==========================================
-- 5. RESTRICT INTERNAL ALERT TRIGGER
-- ==========================================

-- The trigger function already qualifies
-- its table references explicitly.
--
-- PostgreSQL trigger execution does not
-- require client roles to invoke the
-- trigger function directly.

alter function
 public.canopy_admin_collaboration_new_alert()

set search_path = '';

revoke all on function
 public.canopy_admin_collaboration_new_alert()
from public,anon,authenticated;

-- ==========================================
-- 6. ASSERT SECURITY POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'public.canopy_admin_collaboration_new_alert()',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous trigger execution remains permitted';

 end if;

 if has_function_privilege(

  'authenticated',

  'public.canopy_admin_collaboration_new_alert()',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated trigger execution remains permitted';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_assignment_write_check(uuid,text,text,boolean)',

  'EXECUTE'

 ) then

  raise exception
   'Internal academic function exposed to clients';

 end if;

 if has_table_privilege(

  'authenticated',

  'public.canopy_2027_submissions',

  'INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Unexpected direct assessment write grants';

 end if;

 if not exists(

  select 1

  from pg_catalog.pg_trigger t

  where t.tgrelid=
   'public.canopy_2027_assignment_drafts'::regclass

  and t.tgname=
   'womate_asia_draft_write_guard'

  and not t.tgisinternal

  and t.tgenabled in ('O','A')

 ) then

  raise exception
   'Academic draft protection trigger missing';

 end if;

 if not exists(

  select 1

  from pg_catalog.pg_trigger t

  where t.tgrelid=
   'public.canopy_2027_submissions'::regclass

  and t.tgname=
   'womate_asia_submission_insert_guard'

  and not t.tgisinternal

  and t.tgenabled in ('O','A')

 ) then

  raise exception
   'Academic submission protection trigger missing';

 end if;

end;

$verify$;


-- The existing draft RPC explicitly checks authenticated identity, membership,
-- cohort year and input. Read its cohort configuration through that guarded RPC.
ALTER FUNCTION public.canopy_27_save_assignment_draft(text,text,text,text,text) SECURITY DEFINER;
ALTER FUNCTION public.canopy_27_save_assignment_draft(text,text,text,text,text) SET search_path='';
REVOKE ALL ON FUNCTION public.canopy_27_save_assignment_draft(text,text,text,text,text) FROM public,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.canopy_27_save_assignment_draft(text,text,text,text,text) TO authenticated;
-- Asia writes must use the guarded RPC. Preserve the other cohorts' RLS rules.
ALTER POLICY "2027 drafts insert own membership" ON public.canopy_2027_assignment_drafts
 WITH CHECK (cohort_key<>'she-leads-asia-c1-2027' AND user_id=(SELECT auth.uid()) AND public.canopy_27_member(cohort_key,(SELECT auth.uid())));
ALTER POLICY "2027 drafts update own membership" ON public.canopy_2027_assignment_drafts
 USING (cohort_key<>'she-leads-asia-c1-2027' AND user_id=(SELECT auth.uid()) AND public.canopy_27_member(cohort_key,(SELECT auth.uid())))
 WITH CHECK (cohort_key<>'she-leads-asia-c1-2027' AND user_id=(SELECT auth.uid()) AND public.canopy_27_member(cohort_key,(SELECT auth.uid())));

COMMIT;
