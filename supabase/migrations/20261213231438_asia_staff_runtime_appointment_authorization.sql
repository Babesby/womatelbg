-- WOMATE Release 08.6J.3D
-- Runtime appointment-bound staff authorization.
--
-- Asia Cohort 1, 2027.
-- Recruitment-bound coordinator access.
--
-- No staff records are deleted.
-- No historical appointments are rewritten.
-- No administrative permissions are granted.

begin;

-- ==========================================
-- 1. VERIFY REQUIRED DATABASE STRUCTURE
-- ==========================================

do $check$

begin

 if to_regclass(
  'private.womate_asia_team_applications'
 ) is null then

  raise exception
   'Asia team applications table missing';

 end if;

 if to_regclass(
  'private.womate_asia_staff_offers'
 ) is null then

  raise exception
   'Asia staff offer register missing';

 end if;

 if to_regclass(
  'public.canopy_cohort_staff_assignments'
 ) is null then

  raise exception
   'Cohort staff assignment register missing';

 end if;

 if to_regprocedure(
  'private.womate_27_staff_operate(text,text,text)'
 ) is null then

  raise exception
   'Existing staff authorization function missing';

 end if;

end;

$check$;

-- ==========================================
-- 2. VERIFY CURRENT APPOINTMENT IDENTITY
-- ==========================================

create or replace function
 private.womate_asia_coordinator_appointment_valid(

  p_user uuid,

  p_cohort text,

  p_module text

 )
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$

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

   join private.womate_asia_staff_offers o

    on o.application_id=a.id

   where u.id=p_user

    and u.email_confirmed_at is not null

    and u.deleted_at is null

    and a.cohort_key=p_cohort

    and a.role_key='coordinators'

    and a.status='appointed'

    and a.email_verified_at is not null

    and a.module_id=p_module
    and a.module_confirmed_at is not null
    and a.module_confirmed_by is not null

    and o.accepted_at is not null

    and o.declined_at is null

  );

$function$;

revoke all on function
 private.womate_asia_coordinator_appointment_valid(
  uuid,text,text
 )
from public,anon,authenticated;

-- ==========================================
-- 3. PRESERVE EXISTING STAFF AUTHORIZATION
--    AND ADD ASIA APPOINTMENT VERIFICATION
-- ==========================================

create or replace function
 private.womate_27_staff_operate(

  p_cohort text,

  p_module text,

  p_action text

 )
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$

 select

  auth.uid() is not null

  and p_cohort in(

   'she-leads-asia-c1-2027',

   'she-leads-climate-c3-2027'

  )

  and (

   -- Preserve existing WOMATE administrator
   -- authorization.

   public.canopy_is_womate_admin(
    auth.uid()
   )

   or exists(

    select 1

    from public.canopy_cohort_staff_assignments s

    where s.user_id=auth.uid()

     and s.cohort_key=p_cohort

     and s.status='active'

     and (

      -- Existing cohort-wide operational
      -- permissions remain unchanged.

      s.staff_role in(

       'programme_lead',

       'programme_operations'

      )

      or (

       p_module in(
        '01','02','03','04','05'
       )

       and regexp_replace(

        s.module_id,

        '^module-',

        ''

       )=p_module

       and (

        (

         s.staff_role='programme_coordinator'

         and p_action in(
          'attendance',
          'review'
         )

         and case

          when p_cohort=
           'she-leads-asia-c1-2027'

          then coalesce(

           private.womate_asia_coordinator_appointment_valid(

            auth.uid(),

            p_cohort,

            p_module

           ),

           false

          )

          else true

         end

        )

        or (

         s.staff_role='mentor_lead'

         and p_action='attendance'

        )

       )

      )

     )

   )

  );

$function$;

-- Preserve the existing function's grants.
-- This migration does not add client access
-- to the private staff authorization function.

-- ==========================================
-- 4. VERIFY PERMISSION POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'private.womate_asia_coordinator_appointment_valid(uuid,text,text)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous appointment validation access detected';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_coordinator_appointment_valid(uuid,text,text)',

  'EXECUTE'

 ) then

  raise exception
   'Private appointment validation exposed to clients';

 end if;

 if has_table_privilege(

  'anon',

  'private.womate_asia_team_applications',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Anonymous recruitment table access detected';

 end if;

 if has_table_privilege(

  'authenticated',

  'private.womate_asia_team_applications',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Authenticated direct recruitment table access detected';

 end if;

 if has_table_privilege(

  'authenticated',

  'private.womate_asia_staff_offers',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Authenticated direct staff offer access detected';

 end if;

 if position(

  'womate_asia_coordinator_appointment_valid'

  in pg_get_functiondef(

   'private.womate_27_staff_operate(text,text,text)'::regprocedure

  )

 )=0 then

  raise exception
   'Runtime appointment authorization safeguard missing';

 end if;

end;

$verify$;

commit;
