-- WOMATE Release 08.6J.3C
-- Asia credential verification integrity.
--
-- This migration does not issue, delete,
-- rewrite or automatically revoke credentials.
--
-- Historical 2026 verification remains unchanged.
-- Africa 2027 verification rules remain unchanged.

begin;

-- ==========================================
-- 1. VERIFY DATABASE DEPENDENCIES
-- ==========================================

do $check$

begin

 if to_regprocedure(
  'private.womate_asia_graduation_requirements(text,uuid)'
 ) is null then

  raise exception
   'Asia graduation integrity migration must run first';

 end if;

 if to_regprocedure(
  'public.canopy_27_my_credential(text)'
 ) is null then

  raise exception
   'Private credential retrieval function missing';

 end if;

 if to_regprocedure(
  'public.womate_verify_certificate_2027(text)'
 ) is null then

  raise exception
   '2027 public certificate verification function missing';

 end if;

 if to_regprocedure(
  'public.womate_verify_certificate(text)'
 ) is null then

  raise exception
   'Historical certificate verification function missing';

 end if;

 if to_regclass(
  'private.womate_2027_credentials'
 ) is null then

  raise exception
   '2027 credential register missing';

 end if;

end;

$check$;

-- ==========================================
-- 2. CENTRAL INTERNAL ACADEMIC EVALUATION
-- ==========================================

-- This helper is deliberately inaccessible
-- to anonymous and authenticated client roles.
--
-- It returns only a boolean and does not
-- disclose learner grades or attendance.

create or replace function
 private.womate_asia_credential_academically_valid(

  p_cohort text,

  p_user uuid

 )
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $function$

declare

 v_rules jsonb;

 v_lessons integer;

 v_assignments integer;

 v_attendance integer;

 v_required_lessons integer;

 v_required_assignments integer;

 v_required_attendance integer;

begin

 if p_cohort is distinct from
    'she-leads-asia-c1-2027' then

  return false;

 end if;

 if p_user is null then

  return false;

 end if;

 select c.delivery_rules

 into v_rules

 from public.canopy_programme_cohorts c

 where c.cohort_key=p_cohort
   and c.cohort_year=2027;

 if v_rules is null then

  return false;

 end if;

 v_required_lessons:=coalesce(

  (v_rules->>'certificate_required_lessons')::integer,

  20

 );

 v_required_assignments:=coalesce(

  (v_rules->>'certificate_required_assignments')::integer,

  5

 );

 v_required_attendance:=coalesce(

  (v_rules->>'certificate_required_live_attendance')::integer,

  5

 );

 if v_required_lessons<1

    or v_required_assignments<1

    or v_required_attendance<1

 then

  return false;

 end if;

 select count(distinct l.lesson_id)::integer

 into v_lessons

 from public.canopy_2027_lesson_progress l

 where l.cohort_key=p_cohort
   and l.user_id=p_user
   and l.lesson_id ~ '^0[1-5][.][1-4]

 select count(distinct s.module_id)::integer

 into v_assignments

 from public.canopy_2027_submissions s

 where s.cohort_key=p_cohort

   and s.user_id=p_user

   and s.module_id in(
    '01','02','03','04','05'
   )

   and s.status='approved'

   and s.score between 80 and 100
   and s.paragraph_mark is not null
   and s.practical_mark is not null
   and s.speaker_mark is not null;

 select count(distinct a.module_id)::integer

 into v_attendance

 from public.canopy_cohort_live_attendance a

 where a.cohort_key=p_cohort

   and a.user_id=p_user

   and a.module_id in(
    '01','02','03','04','05'
   )

   and a.attended=true;

 return

  v_lessons>=v_required_lessons

  and v_assignments>=v_required_assignments

  and v_attendance>=v_required_attendance;

end;

$function$;

revoke all on function
 private.womate_asia_credential_academically_valid(
  text,uuid
 )
from public,anon,authenticated;

-- ==========================================
-- 3. HARDEN PRIVATE CREDENTIAL RETRIEVAL
-- ==========================================

-- This retains the existing authentication,
-- membership, approval, revocation and
-- ceremony date checks.
--
-- Asia additionally requires current
-- academic and selection-code eligibility.

create or replace function
 public.canopy_27_my_credential(
  p_cohort text
 )
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$

 select coalesce(

  (

   select jsonb_build_object(

    'code',v.code,

    'status','issued'

   )

   from private.womate_2027_credentials v

   join public.canopy_certificates c

    on c.id=v.certificate_id

   join public.canopy_2027_certificate_reviews r

    on r.cohort_key=c.cohort_key

    and r.user_id=c.user_id

   join public.canopy_programme_cohorts pc

    on pc.cohort_key=c.cohort_key

   where auth.uid() is not null

     and c.user_id=auth.uid()

     and c.cohort_key=p_cohort

     and public.canopy_27_member(
      p_cohort,
      auth.uid()
     )

     and r.eligibility_approved=true

     and v.revoked_at is null

     and (now() at time zone 'UTC')::date
         >=(pc.delivery_rules->>'graduation_date')::date

     and case

      when p_cohort='she-leads-asia-c1-2027'

      then coalesce(

       (

        private.womate_asia_graduation_requirements(

         p_cohort,

         auth.uid()

        )->>'eligible'

       )::boolean,

       false

      )

      else true

     end

   limit 1

  ),

  '{}'::jsonb

 );

$function$;

revoke all on function
 public.canopy_27_my_credential(text)
from public,anon,authenticated;

grant execute on function
 public.canopy_27_my_credential(text)
to authenticated;

-- ==========================================
-- 4. HARDEN PUBLIC 2027 VERIFICATION
-- ==========================================

-- Public verification does not require
-- the verifier to be a programme member.
--
-- Preserve the existing result structure.
--
-- Do not disclose academic marks, lesson
-- progress, attendance, private selection
-- codes, email addresses or learner UUIDs.

create or replace function
 public.womate_verify_certificate_2027(
  p_code text
 )
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$

 select coalesce(

  (

   select jsonb_build_object(

    'found',true,

    'certificate_id',v.code,

    'recipient_name',v.recipient_name,

    'programme_name',
     'She Leads Climate Mentorship Programme',

    'cohort',c.cohort_name,

    'award_type','completion',

    'issued_at',c.issued_at,

    'status',

     case

      when v.revoked_at is not null

       or not coalesce(
        r.eligibility_approved,
        false
       )

      then 'revoked'

      when c.cohort_key='she-leads-asia-c1-2027'

       and not coalesce(

        private.womate_asia_credential_academically_valid(

         c.cohort_key,

         c.user_id

        ),

        false

       )

      then 'revoked'

      else 'issued'

     end

   )

   from private.womate_2027_credentials v

   join public.canopy_certificates c

    on c.id=v.certificate_id

   join public.canopy_programme_cohorts pc

    on pc.cohort_key=c.cohort_key

   left join public.canopy_2027_certificate_reviews r

    on r.cohort_key=c.cohort_key

    and r.user_id=c.user_id

   where length(
    btrim(coalesce(p_code,''))
   ) between 1 and 128

     and v.code=upper(
      btrim(coalesce(p_code,''))
     )

     and (now() at time zone 'UTC')::date
         >=(pc.delivery_rules->>'graduation_date')::date

  ),

  jsonb_build_object(
   'found',false
  )

 );

$function$;

revoke all on function
 public.womate_verify_certificate_2027(text)
from public,anon,authenticated;

grant execute on function
 public.womate_verify_certificate_2027(text)
to anon,authenticated;

-- ==========================================
-- 5. VERIFY PERMISSION POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'private.womate_asia_credential_academically_valid(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous access to internal academic evaluation';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_credential_academically_valid(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Client access to internal academic evaluation';

 end if;

 if has_function_privilege(

  'anon',

  'public.canopy_27_my_credential(text)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous access to private learner credentials';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.canopy_27_my_credential(text)',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated credential retrieval unavailable';

 end if;

 if not has_function_privilege(

  'anon',

  'public.womate_verify_certificate_2027(text)',

  'EXECUTE'

 ) then

  raise exception
   'Public certificate verification unavailable';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.womate_verify_certificate_2027(text)',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated certificate verification unavailable';

 end if;

 if has_table_privilege(

  'anon',

  'private.womate_2027_credentials',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Anonymous direct credential register access';

 end if;

 if has_table_privilege(

  'authenticated',

  'private.womate_2027_credentials',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Authenticated direct credential register access';

 end if;

end;

$verify$;

commit;
;

 select count(distinct s.module_id)::integer

 into v_assignments

 from public.canopy_2027_submissions s

 where s.cohort_key=p_cohort

   and s.user_id=p_user

   and s.module_id in(
    '01','02','03','04','05'
   )

   and s.status='approved'

   and s.score between 80 and 100;

 select count(distinct a.module_id)::integer

 into v_attendance

 from public.canopy_cohort_live_attendance a

 where a.cohort_key=p_cohort

   and a.user_id=p_user

   and a.module_id in(
    '01','02','03','04','05'
   )

   and a.attended=true;

 return

  v_lessons>=v_required_lessons

  and v_assignments>=v_required_assignments

  and v_attendance>=v_required_attendance;

end;

$function$;

revoke all on function
 private.womate_asia_credential_academically_valid(
  text,uuid
 )
from public,anon,authenticated;

-- ==========================================
-- 3. HARDEN PRIVATE CREDENTIAL RETRIEVAL
-- ==========================================

-- This retains the existing authentication,
-- membership, approval, revocation and
-- ceremony date checks.
--
-- Asia additionally requires current
-- academic and selection-code eligibility.

create or replace function
 public.canopy_27_my_credential(
  p_cohort text
 )
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$

 select coalesce(

  (

   select jsonb_build_object(

    'code',v.code,

    'status','issued'

   )

   from private.womate_2027_credentials v

   join public.canopy_certificates c

    on c.id=v.certificate_id

   join public.canopy_2027_certificate_reviews r

    on r.cohort_key=c.cohort_key

    and r.user_id=c.user_id

   join public.canopy_programme_cohorts pc

    on pc.cohort_key=c.cohort_key

   where auth.uid() is not null

     and c.user_id=auth.uid()

     and c.cohort_key=p_cohort

     and public.canopy_27_member(
      p_cohort,
      auth.uid()
     )

     and r.eligibility_approved=true

     and v.revoked_at is null

     and (now() at time zone 'UTC')::date
         >=(pc.delivery_rules->>'graduation_date')::date

     and case

      when p_cohort='she-leads-asia-c1-2027'

      then coalesce(

       (

        private.womate_asia_graduation_requirements(

         p_cohort,

         auth.uid()

        )->>'eligible'

       )::boolean,

       false

      )

      else true

     end

   limit 1

  ),

  '{}'::jsonb

 );

$function$;

revoke all on function
 public.canopy_27_my_credential(text)
from public,anon,authenticated;

grant execute on function
 public.canopy_27_my_credential(text)
to authenticated;

-- ==========================================
-- 4. HARDEN PUBLIC 2027 VERIFICATION
-- ==========================================

-- Public verification does not require
-- the verifier to be a programme member.
--
-- Preserve the existing result structure.
--
-- Do not disclose academic marks, lesson
-- progress, attendance, private selection
-- codes, email addresses or learner UUIDs.

create or replace function
 public.womate_verify_certificate_2027(
  p_code text
 )
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$

 select coalesce(

  (

   select jsonb_build_object(

    'found',true,

    'certificate_id',v.code,

    'recipient_name',v.recipient_name,

    'programme_name',
     'She Leads Climate Mentorship Programme',

    'cohort',c.cohort_name,

    'award_type','completion',

    'issued_at',c.issued_at,

    'status',

     case

      when v.revoked_at is not null

       or not coalesce(
        r.eligibility_approved,
        false
       )

      then 'revoked'

      when c.cohort_key='she-leads-asia-c1-2027'

       and not coalesce(

        private.womate_asia_credential_academically_valid(

         c.cohort_key,

         c.user_id

        ),

        false

       )

      then 'revoked'

      else 'issued'

     end

   )

   from private.womate_2027_credentials v

   join public.canopy_certificates c

    on c.id=v.certificate_id

   join public.canopy_programme_cohorts pc

    on pc.cohort_key=c.cohort_key

   left join public.canopy_2027_certificate_reviews r

    on r.cohort_key=c.cohort_key

    and r.user_id=c.user_id

   where length(
    btrim(coalesce(p_code,''))
   ) between 1 and 128

     and v.code=upper(
      btrim(coalesce(p_code,''))
     )

     and (now() at time zone 'UTC')::date
         >=(pc.delivery_rules->>'graduation_date')::date

  ),

  jsonb_build_object(
   'found',false
  )

 );

$function$;

revoke all on function
 public.womate_verify_certificate_2027(text)
from public,anon,authenticated;

grant execute on function
 public.womate_verify_certificate_2027(text)
to anon,authenticated;

-- ==========================================
-- 5. VERIFY PERMISSION POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'private.womate_asia_credential_academically_valid(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous access to internal academic evaluation';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_credential_academically_valid(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Client access to internal academic evaluation';

 end if;

 if has_function_privilege(

  'anon',

  'public.canopy_27_my_credential(text)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous access to private learner credentials';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.canopy_27_my_credential(text)',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated credential retrieval unavailable';

 end if;

 if not has_function_privilege(

  'anon',

  'public.womate_verify_certificate_2027(text)',

  'EXECUTE'

 ) then

  raise exception
   'Public certificate verification unavailable';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.womate_verify_certificate_2027(text)',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated certificate verification unavailable';

 end if;

 if has_table_privilege(

  'anon',

  'private.womate_2027_credentials',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Anonymous direct credential register access';

 end if;

 if has_table_privilege(

  'authenticated',

  'private.womate_2027_credentials',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Authenticated direct credential register access';

 end if;

end;

$verify$;

commit;
