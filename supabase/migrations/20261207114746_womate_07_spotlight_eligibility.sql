CREATE OR REPLACE FUNCTION public.canopy_funding_call_matches(p_user uuid, p_call uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  c public.canopy_funding_calls%rowtype;
  learner_country text;
  completed_modules integer:=0;
  spotlight_count integer:=0;
  mission_ok boolean:=false;
begin
  select * into c from public.canopy_funding_calls where id=p_call and published=true and archived=false;
  if c.id is null then return false; end if;
 if c.deadline_at is not null and c.deadline_at<=now() then return false; end if;
 if c.cohort_key in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then
 if not exists(select 1 from public.canopy_cohort_memberships where user_id=p_user and cohort_key=c.cohort_key and status='active') then return false; end if;
 select country into learner_country from public.canopy_profiles where user_id=p_user;
 select count(distinct module_id) into completed_modules from public.canopy_2027_submissions where user_id=p_user and cohort_key=c.cohort_key and status='approved';
 select exists(select 1 from public.canopy_mission_completions mc join public.canopy_mission_groups g on g.id=mc.group_id where mc.user_id=p_user and mc.status='completed' and g.cohort_key=c.cohort_key and g.status='verified') into mission_ok;
 return coalesce((c.global or nullif(trim(coalesce(c.country,'')),'') is null or lower(trim(c.country))=lower(trim(coalesce(learner_country,'')))) and completed_modules>=coalesce(c.min_module_no,0) and (not coalesce(c.requires_spotlight,false) or exists(select 1 from private.canopy_2027_spotlight n join public.canopy_2027_submissions a on a.id=n.submission_id where a.cohort_key=c.cohort_key and a.user_id=p_user and a.status='approved' and n.status='featured')) and (not coalesce(c.requires_verified_mission,false) or mission_ok),false);
 end if;
  if c.deadline_at is not null and c.deadline_at<=now() then return false; end if;
  select country into learner_country from public.canopy_profiles where user_id=p_user;
  with ranked as (
    select s.week_key,s.assessment_status,row_number() over(partition by s.week_key order by s.submitted_at desc,s.id desc) rn
    from public.canopy_assignment_submissions s where s.user_id=p_user
  ) select count(*) into completed_modules from ranked where rn=1 and assessment_status='completed';
  select count(*) into spotlight_count
  from public.canopy_spotlight_nominations n join public.canopy_assignment_submissions s on s.id=n.submission_id
  where s.user_id=p_user and n.status='featured';
  mission_ok:=public.canopy_has_completed_mission(p_user);
  return (c.global or nullif(trim(coalesce(c.country,'')),'') is null or lower(trim(c.country))=lower(trim(coalesce(learner_country,''))))
    and completed_modules>=coalesce(c.min_module_no,0)
    and (not c.requires_spotlight or spotlight_count>0)
    and (not c.requires_verified_mission or mission_ok);
end;
$function$;
CREATE OR REPLACE FUNCTION public.canopy_opportunity_matches(p_user uuid, p_opportunity uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  o public.canopy_opportunities%rowtype;
  learner_country text;
  completed_modules integer:=0;
  spotlight_count integer:=0;
  mission_ok boolean:=false;
begin
  select * into o from public.canopy_opportunities where id=p_opportunity and published=true and archived=false;
  if o.id is null then return false; end if;
 if o.deadline_at is not null and o.deadline_at<=now() then return false; end if;
 if o.cohort_key in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then
 if not exists(select 1 from public.canopy_cohort_memberships where user_id=p_user and cohort_key=o.cohort_key and status='active') then return false; end if;
 select country into learner_country from public.canopy_profiles where user_id=p_user;
 select count(distinct module_id) into completed_modules from public.canopy_2027_submissions where user_id=p_user and cohort_key=o.cohort_key and status='approved';
 select exists(select 1 from public.canopy_mission_completions mc join public.canopy_mission_groups g on g.id=mc.group_id where mc.user_id=p_user and mc.status='completed' and g.cohort_key=o.cohort_key and g.status='verified') into mission_ok;
 return coalesce((o.global or nullif(trim(coalesce(o.country,'')),'') is null or lower(trim(o.country))=lower(trim(coalesce(learner_country,'')))) and completed_modules>=coalesce(o.min_module_no,0) and (not coalesce(o.requires_spotlight,false) or exists(select 1 from private.canopy_2027_spotlight n join public.canopy_2027_submissions a on a.id=n.submission_id where a.cohort_key=o.cohort_key and a.user_id=p_user and a.status='approved' and n.status='featured')) and (not coalesce(o.requires_verified_mission,false) or mission_ok),false);
 end if;
  select country into learner_country from public.canopy_profiles where user_id=p_user;
  with ranked as (
    select s.week_key,s.assessment_status,row_number() over(partition by s.week_key order by s.submitted_at desc,s.id desc) rn
    from public.canopy_assignment_submissions s where s.user_id=p_user
  ) select count(*) into completed_modules from ranked where rn=1 and assessment_status='completed';
  select count(*) into spotlight_count
  from public.canopy_spotlight_nominations n join public.canopy_assignment_submissions s on s.id=n.submission_id
  where s.user_id=p_user and n.status='featured';
  mission_ok:=public.canopy_has_completed_mission(p_user);
  return (o.global or nullif(trim(coalesce(o.country,'')),'') is null or lower(trim(o.country))=lower(trim(coalesce(learner_country,''))))
    and completed_modules>=coalesce(o.min_module_no,0)
    and (not o.requires_spotlight or spotlight_count>0)
    and (not o.requires_verified_mission or mission_ok);
end;
$function$;
