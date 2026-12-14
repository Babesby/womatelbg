-- WOMATE Release 08.6J.3A
-- Asia graduation and credential eligibility integrity.
--
-- Scope: She Leads Asia Cohort 1, 2027.
-- Existing Africa and historical 2026 rules preserved.
--
-- No learner records are rewritten.
-- No certificates are issued by this migration.
-- No existing credentials are automatically revoked.

begin;

-- ==========================================
-- 1. VERIFY EXISTING DATABASE FUNCTIONS
-- ==========================================

do $check$

begin

 if to_regprocedure(
  'public.canopy_27_admin_approve_certificate(text,uuid,boolean,text)'
 ) is null then

  raise exception
   'Certificate approval function missing';

 end if;

 if to_regprocedure(
  'public.canopy_27_admin_issue_certificate(text,uuid,text)'
 ) is null then

  raise exception
   'Certificate issuance function missing';

 end if;

 if to_regprocedure(
  'public.canopy_27_graduation_view(text)'
 ) is null then

  raise exception
   'Graduation view function missing';

 end if;

 if to_regprocedure(
  'public.canopy_27_my_credential(text)'
 ) is null then

  raise exception
   'Credential access function missing';

 end if;

 if to_regprocedure(
  'private.canopy_27_has_selection_code(text,uuid)'
 ) is null then

  raise exception
   'Selection code verification function missing';

 end if;

end;

$check$;

-- ==========================================
-- 2. CENTRAL ASIA ACADEMIC ELIGIBILITY CHECK
-- ==========================================

create or replace function
 private.womate_asia_graduation_requirements(

  p_cohort text,

  p_user uuid

 )
returns jsonb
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

 v_selection_code boolean;

 v_member boolean;

 v_ready boolean;

begin

 if p_cohort is distinct from
    'she-leads-asia-c1-2027' then

  raise exception
   'Unsupported graduation eligibility cohort';

 end if;

 if auth.uid() is null then

  raise exception
   'Authentication required';

 end if;

 if auth.uid() is distinct from p_user

 and not coalesce(

  public.canopy_is_womate_admin(auth.uid()),

  false

 ) then

  raise exception
   'Graduation records are private';

 end if;

 v_member:=coalesce(

  public.canopy_27_member(
   p_cohort,
   p_user
  ),

  false

 );

 select c.delivery_rules

 into v_rules

 from public.canopy_programme_cohorts c

 where c.cohort_key=p_cohort
   and c.cohort_year=2027;

 if v_rules is null then

  raise exception
   'Asia programme requirements unavailable';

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

 -- Count distinct completed lesson identifiers.

 select count(distinct l.lesson_id)::integer

 into v_lessons

 from public.canopy_2027_lesson_progress l

 where l.cohort_key=p_cohort
   and l.user_id=p_user
   and l.lesson_id ~ '^0[1-5][.][1-4]

 -- Count only approved assessments with
 -- scores that meet the Asia pass standard.
 --
 -- Duplicate attempts cannot increase the
 -- number of completed modules.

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

 -- Attendance counts distinct programme
 -- modules rather than individual rows.

 select count(distinct a.module_id)::integer

 into v_attendance

 from public.canopy_cohort_live_attendance a

 where a.cohort_key=p_cohort
   and a.user_id=p_user

   and a.module_id in(
    '01','02','03','04','05'
   )

   and a.attended=true;

 v_selection_code:=coalesce(

  private.canopy_27_has_selection_code(

   p_cohort,

   p_user

  ),

  false

 );

 v_ready:=

  v_member

  and v_lessons>=v_required_lessons

  and v_assignments>=v_required_assignments

  and v_attendance>=v_required_attendance

  and v_selection_code;

 return jsonb_build_object(

  'eligible',v_ready,

  'active_membership',v_member,

  'lessons',v_lessons,

  'assignments',v_assignments,

  'attendance',v_attendance,

  'selection_code_verified',v_selection_code,

  'required_lessons',v_required_lessons,

  'required_assignments',v_required_assignments,

  'required_attendance',v_required_attendance,

  'assignment_pass_mark',80

 );

end;

$function$;

revoke all on function
 private.womate_asia_graduation_requirements(
  text,uuid
 )
from public,anon,authenticated;

-- ==========================================
-- 3. ADD ASIA CERTIFICATE APPROVAL CHECK
-- ==========================================

-- Preserve the current production function
-- and add a narrowly scoped Asia check.
--
-- This avoids replacing unrelated Africa
-- certificate approval behaviour.

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_admin_approve_certificate(text,uuid,boolean,text)'::regprocedure

 )

 into v_definition;

 v_anchor:=
  ' rl:=coalesce((rules->>''certificate_required_lessons'')::int,20);';

 if position(

  'WOMATE_ASIA_GRADUATION_APPROVAL_GUARD'

  in v_definition

 )=0 then

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Certificate approval definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_GRADUATION_APPROVAL_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  if p_approve is null then

   raise exception
    'An explicit approval decision is required';

  end if;

  if p_approve and not coalesce(

   (

    private.womate_asia_graduation_requirements(
     p_cohort,
     p_user
    )->>'eligible'

   )::boolean,

   false

  ) then

   raise exception
    'Asia graduation requirements are not satisfied';

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 4. RECHECK ASIA CERTIFICATE ISSUANCE
-- ==========================================

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_admin_issue_certificate(text,uuid,text)'::regprocedure

 )

 into v_definition;

 v_anchor:=
  ' select display_name into cohort_label from public.canopy_programme_cohorts where cohort_key=p_cohort;';

 if position(

  'WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD'

  in v_definition

 )=0 then

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Certificate issuance definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  if p_url is null

   or btrim(p_url)=''

   or p_url !~*
      '^https://(drive|docs)[.]google[.]com/[^[:space:]]+$'

  then

   raise exception
    'A valid Google certificate document URL is required';

  end if;

  if not coalesce(

   (

    private.womate_asia_graduation_requirements(
     p_cohort,
     p_user
    )->>'eligible'

   )::boolean,

   false

  ) then

   raise exception
    'Asia graduation requirements are no longer satisfied';

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 5. RECHECK GRADUATION PORTAL ACCESS
-- ==========================================

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_graduation_view(text)'::regprocedure

 )

 into v_definition;

 v_anchor:=$anchor$
 return jsonb_build_object(
 'graduation_date',released,
$anchor$;

 if position(

  'WOMATE_ASIA_GRADUATION_ACCESS_GUARD'

  in v_definition

 )=0 then

  -- Introduce a separate access check before
  -- the existing return object is built.

  v_anchor:=' return jsonb_build_object(';

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Graduation view definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_GRADUATION_ACCESS_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  entered:=coalesce(entered,false)

   and coalesce(

    (

     private.womate_asia_graduation_requirements(
      p_cohort,
      me
     )->>'eligible'

    )::boolean,

    false

   );

  -- Do not disclose a credential code through
  -- the ceremony interface when entry is denied.

  if not entered then

   credential:='{}'::jsonb;

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 6. EXPOSE VERIFIED READINESS INFORMATION
-- ==========================================

-- Authenticated learners may retrieve only
-- their own academic eligibility details.
--
-- No other learner's user ID is accepted.

create or replace function
 public.womate_asia_my_graduation_readiness()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$

begin

 if auth.uid() is null then

  raise exception
   'Authentication required';

 end if;

 if not coalesce(

  public.canopy_27_member(

   'she-leads-asia-c1-2027',

   auth.uid()

  ),

  false

 ) then

  raise exception
   'Active Asia cohort membership required';

 end if;

 return private.womate_asia_graduation_requirements(

  'she-leads-asia-c1-2027',

  auth.uid()

 );

end;

$function$;

revoke all on function
 public.womate_asia_my_graduation_readiness()
from public,anon,authenticated;

grant execute on function
 public.womate_asia_my_graduation_readiness()
to authenticated;

-- ==========================================
-- 7. VERIFY SECURITY AND INTEGRATION
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'public.womate_asia_my_graduation_readiness()',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous readiness access remains enabled';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.womate_asia_my_graduation_readiness()',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated readiness access is unavailable';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_graduation_requirements(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Private graduation helper is exposed';

 end if;

 if position(

  'WOMATE_ASIA_GRADUATION_APPROVAL_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_admin_approve_certificate(text,uuid,boolean,text)'::regprocedure

  )

 )=0 then

  raise exception
   'Graduation approval safeguard missing';

 end if;

 if position(

  'WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_admin_issue_certificate(text,uuid,text)'::regprocedure

  )

 )=0 then

  raise exception
   'Certificate issuance safeguard missing';

 end if;

 if position(

  'WOMATE_ASIA_GRADUATION_ACCESS_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_graduation_view(text)'::regprocedure

  )

 )=0 then

  raise exception
   'Graduation access safeguard missing';

 end if;

end;

$verify$;

commit;
;

 -- Count only approved assessments with
 -- scores that meet the Asia pass standard.
 --
 -- Duplicate attempts cannot increase the
 -- number of completed modules.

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

 -- Attendance counts distinct programme
 -- modules rather than individual rows.

 select count(distinct a.module_id)::integer

 into v_attendance

 from public.canopy_cohort_live_attendance a

 where a.cohort_key=p_cohort
   and a.user_id=p_user

   and a.module_id in(
    '01','02','03','04','05'
   )

   and a.attended=true;

 v_selection_code:=coalesce(

  private.canopy_27_has_selection_code(

   p_cohort,

   p_user

  ),

  false

 );

 v_ready:=

  v_member

  and v_lessons>=v_required_lessons

  and v_assignments>=v_required_assignments

  and v_attendance>=v_required_attendance

  and v_selection_code;

 return jsonb_build_object(

  'eligible',v_ready,

  'active_membership',v_member,

  'lessons',v_lessons,

  'assignments',v_assignments,

  'attendance',v_attendance,

  'selection_code_verified',v_selection_code,

  'required_lessons',v_required_lessons,

  'required_assignments',v_required_assignments,

  'required_attendance',v_required_attendance,

  'assignment_pass_mark',80

 );

end;

$function$;

revoke all on function
 private.womate_asia_graduation_requirements(
  text,uuid
 )
from public,anon,authenticated;

-- ==========================================
-- 3. ADD ASIA CERTIFICATE APPROVAL CHECK
-- ==========================================

-- Preserve the current production function
-- and add a narrowly scoped Asia check.
--
-- This avoids replacing unrelated Africa
-- certificate approval behaviour.

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_admin_approve_certificate(text,uuid,boolean,text)'::regprocedure

 )

 into v_definition;

 v_anchor:=
  ' rl:=coalesce((rules->>''certificate_required_lessons'')::int,20);';

 if position(

  'WOMATE_ASIA_GRADUATION_APPROVAL_GUARD'

  in v_definition

 )=0 then

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Certificate approval definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_GRADUATION_APPROVAL_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  if p_approve is null then

   raise exception
    'An explicit approval decision is required';

  end if;

  if p_approve and not coalesce(

   (

    private.womate_asia_graduation_requirements(
     p_cohort,
     p_user
    )->>'eligible'

   )::boolean,

   false

  ) then

   raise exception
    'Asia graduation requirements are not satisfied';

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 4. RECHECK ASIA CERTIFICATE ISSUANCE
-- ==========================================

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_admin_issue_certificate(text,uuid,text)'::regprocedure

 )

 into v_definition;

 v_anchor:=
  ' select display_name into cohort_label from public.canopy_programme_cohorts where cohort_key=p_cohort;';

 if position(

  'WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD'

  in v_definition

 )=0 then

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Certificate issuance definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  if p_url is null

   or btrim(p_url)=''

   or p_url !~*
      '^https://(drive|docs)[.]google[.]com/[^[:space:]]+$'

  then

   raise exception
    'A valid Google certificate document URL is required';

  end if;

  if not coalesce(

   (

    private.womate_asia_graduation_requirements(
     p_cohort,
     p_user
    )->>'eligible'

   )::boolean,

   false

  ) then

   raise exception
    'Asia graduation requirements are no longer satisfied';

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 5. RECHECK GRADUATION PORTAL ACCESS
-- ==========================================

do $patch$

declare

 v_definition text;

 v_anchor text;

 v_replacement text;

begin

 select pg_get_functiondef(

  'public.canopy_27_graduation_view(text)'::regprocedure

 )

 into v_definition;

 v_anchor:=$anchor$
 return jsonb_build_object(
 'graduation_date',released,
$anchor$;

 if position(

  'WOMATE_ASIA_GRADUATION_ACCESS_GUARD'

  in v_definition

 )=0 then

  -- Introduce a separate access check before
  -- the existing return object is built.

  v_anchor:=' return jsonb_build_object(';

  if position(v_anchor in v_definition)=0 then

   raise exception
    'Graduation view definition changed; review required';

  end if;

  v_replacement:=$replacement$

 -- WOMATE_ASIA_GRADUATION_ACCESS_GUARD

 if p_cohort='she-leads-asia-c1-2027' then

  entered:=coalesce(entered,false)

   and coalesce(

    (

     private.womate_asia_graduation_requirements(
      p_cohort,
      me
     )->>'eligible'

    )::boolean,

    false

   );

  -- Do not disclose a credential code through
  -- the ceremony interface when entry is denied.

  if not entered then

   credential:='{}'::jsonb;

  end if;

 end if;

$replacement$||v_anchor;

  execute replace(

   v_definition,

   v_anchor,

   v_replacement

  );

 end if;

end;

$patch$;

-- ==========================================
-- 6. EXPOSE VERIFIED READINESS INFORMATION
-- ==========================================

-- Authenticated learners may retrieve only
-- their own academic eligibility details.
--
-- No other learner's user ID is accepted.

create or replace function
 public.womate_asia_my_graduation_readiness()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$

begin

 if auth.uid() is null then

  raise exception
   'Authentication required';

 end if;

 if not coalesce(

  public.canopy_27_member(

   'she-leads-asia-c1-2027',

   auth.uid()

  ),

  false

 ) then

  raise exception
   'Active Asia cohort membership required';

 end if;

 return private.womate_asia_graduation_requirements(

  'she-leads-asia-c1-2027',

  auth.uid()

 );

end;

$function$;

revoke all on function
 public.womate_asia_my_graduation_readiness()
from public,anon,authenticated;

grant execute on function
 public.womate_asia_my_graduation_readiness()
to authenticated;

-- ==========================================
-- 7. VERIFY SECURITY AND INTEGRATION
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'public.womate_asia_my_graduation_readiness()',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous readiness access remains enabled';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.womate_asia_my_graduation_readiness()',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated readiness access is unavailable';

 end if;

 if has_function_privilege(

  'authenticated',

  'private.womate_asia_graduation_requirements(text,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Private graduation helper is exposed';

 end if;

 if position(

  'WOMATE_ASIA_GRADUATION_APPROVAL_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_admin_approve_certificate(text,uuid,boolean,text)'::regprocedure

  )

 )=0 then

  raise exception
   'Graduation approval safeguard missing';

 end if;

 if position(

  'WOMATE_ASIA_CERTIFICATE_ISSUANCE_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_admin_issue_certificate(text,uuid,text)'::regprocedure

  )

 )=0 then

  raise exception
   'Certificate issuance safeguard missing';

 end if;

 if position(

  'WOMATE_ASIA_GRADUATION_ACCESS_GUARD'

  in pg_get_functiondef(

   'public.canopy_27_graduation_view(text)'::regprocedure

  )

 )=0 then

  raise exception
   'Graduation access safeguard missing';

 end if;

end;

$verify$;

commit;
