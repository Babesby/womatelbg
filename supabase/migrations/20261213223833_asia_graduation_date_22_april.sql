-- WOMATE Release 08.6H.5B
-- Approved 13 December 2026.
-- She Leads Asia Cohort 1 graduation:
-- Thursday, 22 April 2027.
--
-- Preserve all teaching dates, assessment deadlines,
-- grace periods, learner records and other cohorts.

do $migration$
declare

 v_cohort constant text:='she-leads-asia-c1-2027';

 v_previous_date constant text:='2027-04-12';

 v_approved_date constant text:='2027-04-22';

 v_rules jsonb;

 v_updated_rules jsonb;

 v_graduation text;

 v_last_grace timestamptz;

 v_module text;

 v_due timestamptz;

 v_grace timestamptz;

begin

 select delivery_rules
 into v_rules
 from public.canopy_programme_cohorts
 where cohort_key=v_cohort
 and cohort_year=2027
 for update;

 if not found or v_rules is null then

  raise exception 'Asia 2027 operational cohort was not found';

 end if;

 v_graduation:=v_rules->>'graduation_date';

 if v_graduation is null
 or v_graduation not in (
  v_previous_date,
  v_approved_date
 ) then

  raise exception
   'Unexpected existing Asia graduation date: %',
   v_graduation;

 end if;

 -- Verify all five operational assessment windows.

 foreach v_module in array
  array['01','02','03','04','05']
 loop

  v_due:=nullif(
   v_rules->'assignment_due_dates'->>v_module,
   ''
  )::timestamptz;

  v_grace:=nullif(
   v_rules->'assignment_grace_dates'->>v_module,
   ''
  )::timestamptz;

  if v_due is null
  or v_grace is null
  or v_grace<v_due then

   raise exception
    'Invalid existing assignment schedule for module %',
    v_module;

  end if;

  if v_last_grace is null
  or v_grace>v_last_grace then

   v_last_grace:=v_grace;

  end if;

 end loop;

 -- The ceremony must occur after all standard
 -- assignment grace periods have closed.

 if (v_approved_date||'T00:00:00Z')::timestamptz
 <=v_last_grace then

  raise exception
   'Approved graduation date conflicts with the final grace period';

 end if;

 -- Update one JSON field only.

 v_updated_rules:=jsonb_set(
  v_rules,
  '{graduation_date}',
  to_jsonb(v_approved_date),
  true
 );

 -- Verify that no unrelated delivery configuration
 -- has been altered.

 if (v_updated_rules-'graduation_date')
 is distinct from
 (v_rules-'graduation_date') then

  raise exception 'Unexpected delivery configuration change';

 end if;

 if v_graduation=v_approved_date then

  raise notice 'Asia graduation already uses 22 April 2027';

  return;

 end if;

 update public.canopy_programme_cohorts
 set delivery_rules=v_updated_rules
 where cohort_key=v_cohort
 and cohort_year=2027;

 if not found then

  raise exception 'Asia graduation schedule could not be updated';

 end if;

 if not exists(

  select 1
  from public.canopy_programme_cohorts
  where cohort_key=v_cohort
  and cohort_year=2027
  and delivery_rules->>'graduation_date'=v_approved_date

 ) then

  raise exception 'Graduation date verification failed';

 end if;

 raise notice
  'Asia graduation approved for 22 April 2027. All other delivery rules preserved.';

end;
$migration$;

-- No learner submissions, grades, attendance,
-- memberships, certificates or alumni records are modified.
