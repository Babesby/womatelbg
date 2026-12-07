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
 return coalesce((o.global or nullif(trim(coalesce(o.country,'')),'') is null or lower(trim(o.country))=lower(trim(coalesce(learner_country,'')))) and completed_modules>=coalesce(o.min_module_no,0) and not coalesce(o.requires_spotlight,false) and (not coalesce(o.requires_verified_mission,false) or mission_ok),false);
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
 return coalesce((c.global or nullif(trim(coalesce(c.country,'')),'') is null or lower(trim(c.country))=lower(trim(coalesce(learner_country,'')))) and completed_modules>=coalesce(c.min_module_no,0) and not coalesce(c.requires_spotlight,false) and (not coalesce(c.requires_verified_mission,false) or mission_ok),false);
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
CREATE OR REPLACE FUNCTION public.canopy_27_opportunity_catalog(p_cohort text, p_kind text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
if auth.uid() is null or p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') or not coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) then raise exception 'Active cohort membership required'; end if;
if p_kind='opportunities' then return coalesce((select jsonb_agg(to_jsonb(x)) from (select id,title,public.canopy_opportunity_matches(auth.uid(),id) as matched,(select jsonb_build_object('status',a.status,'feedback',a.feedback_public) from public.canopy_opportunity_applications a where a.opportunity_id=o.id and a.user_id=auth.uid()) as application,organization as host,summary,url,deadline_at,country,global,managed_by_womate,min_module_no,requires_spotlight,requires_verified_mission from public.canopy_opportunities o where cohort_key=p_cohort and published is true and archived is false and (deadline_at is null or deadline_at>now()) order by featured desc,deadline_at nulls last limit 100) x),'[]'::jsonb);
elsif p_kind='funding' then return coalesce((select jsonb_agg(to_jsonb(x)) from (select id,title,public.canopy_funding_call_matches(auth.uid(),id) as matched,(select jsonb_build_object('status',a.status,'feedback',a.admin_remark) from public.canopy_funding_applications a where a.call_id=c.id and a.user_id=auth.uid()) as application,sponsor as host,summary,url,deadline_at,country,global,managed_by_womate,min_module_no,requires_spotlight,requires_verified_mission,amount_text from public.canopy_funding_calls c where cohort_key=p_cohort and published is true and archived is false and (deadline_at is null or deadline_at>now()) order by featured desc,deadline_at nulls last limit 100) x),'[]'::jsonb);
else raise exception 'Invalid catalog'; end if;
end $function$;
CREATE OR REPLACE FUNCTION public.canopy_talent_completed_modules(p_user uuid)
 RETURNS integer
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
with ranked as(
 select s.week_key,s.assessment_status,row_number() over(partition by s.week_key order by s.submitted_at desc,s.id desc) rn
 from public.canopy_assignment_submissions s where s.user_id=p_user
) select greatest((select count(*)::integer from ranked where rn=1 and assessment_status='completed'),coalesce((select max(n) from (select count(distinct s.module_id)::integer n from public.canopy_2027_submissions s join public.canopy_cohort_memberships m on m.user_id=s.user_id and m.cohort_key=s.cohort_key and m.status='active' where s.user_id=p_user and s.status='approved' and s.cohort_key in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') group by s.cohort_key) q),0));
$function$;
CREATE OR REPLACE FUNCTION public.canopy_apply_womate_opportunity(p_opportunity uuid, p_pitch text, p_plan text, p_evidence_url text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare o public.canopy_opportunities%rowtype; a public.canopy_opportunity_applications%rowtype;
begin
 if auth.uid() is null then raise exception 'Sign in to apply.'; end if;
 if length(coalesce(p_pitch,''))>10000 or length(coalesce(p_plan,''))>10000 or length(coalesce(p_evidence_url,''))>1000 then raise exception 'Application exceeds length limits'; end if;
 select * into o from public.canopy_opportunities where id=p_opportunity and managed_by_womate and published and not archived and (deadline_at is null or deadline_at>now());
 if o.id is null then raise exception 'WOMATE application is closed or unavailable.'; end if;
 if not exists(select 1 from public.canopy_profiles where user_id=auth.uid() and role='learner') then raise exception 'Learner access required.'; end if;
 if not public.canopy_opportunity_matches(auth.uid(),o.id) then raise exception 'Your Canopy eligibility does not match this call.'; end if;
 if length(trim(coalesce(p_pitch,'')))<40 or length(trim(coalesce(p_plan,'')))<40 then raise exception 'Please include at least 40 characters in each response.'; end if;
 if nullif(trim(coalesce(p_evidence_url,'')),'') is not null and p_evidence_url !~* '^https?://' then raise exception 'Invalid evidence URL.'; end if;
 insert into public.canopy_opportunity_applications(opportunity_id,user_id,pitch,plan,evidence_url)
 values(o.id,auth.uid(),trim(p_pitch),trim(p_plan),nullif(trim(coalesce(p_evidence_url,'')),''))
 on conflict(opportunity_id,user_id) do update set pitch=excluded.pitch,plan=excluded.plan,evidence_url=excluded.evidence_url,updated_at=now()
 where canopy_opportunity_applications.status='submitted'
 returning * into a;
 if a.id is null then raise exception 'Application is in review and no longer editable.'; end if;
 return jsonb_build_object('id',a.id,'status',a.status);
end;$function$;
CREATE OR REPLACE FUNCTION public.canopy_submit_funding_application(p_call uuid, p_pitch text, p_plan text, p_evidence_url text DEFAULT NULL::text)
 RETURNS canopy_funding_applications
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare saved public.canopy_funding_applications%rowtype; prior public.canopy_funding_applications%rowtype;
begin
  if auth.uid() is null then raise exception 'Not signed in.'; end if;
 if length(coalesce(p_pitch,''))>10000 or length(coalesce(p_plan,''))>10000 or length(coalesce(p_evidence_url,''))>1000 then raise exception 'Application exceeds length limits'; end if;
  if not exists(select 1 from public.canopy_profiles p where p.user_id=auth.uid() and p.role='learner') then raise exception 'Learner access required.'; end if;
  if not public.canopy_funding_call_matches(auth.uid(),p_call) then raise exception 'Your current Canopy record does not meet this call''s eligibility.'; end if;
  if char_length(trim(coalesce(p_pitch,'')))<40 then raise exception 'Tell WOMATE a little more about why you are a strong fit.'; end if;
  if char_length(trim(coalesce(p_plan,'')))<40 then raise exception 'Add a practical plan for what you would do or deliver.'; end if;
  if nullif(trim(coalesce(p_evidence_url,'')),'') is not null and trim(p_evidence_url)!~* '^https?://' then raise exception 'Use a valid evidence link beginning with http:// or https://.'; end if;
  select * into prior from public.canopy_funding_applications where call_id=p_call and user_id=auth.uid() for update;
  if prior.id is not null and prior.status not in('submitted','withdrawn') then raise exception 'This application is already under WOMATE review and can no longer be edited.'; end if;
  insert into public.canopy_funding_applications(call_id,user_id,pitch,plan,evidence_url,status,updated_at)
  values(p_call,auth.uid(),trim(p_pitch),trim(p_plan),nullif(trim(coalesce(p_evidence_url,'')),''),'submitted',now())
  on conflict(call_id,user_id) do update set pitch=excluded.pitch,plan=excluded.plan,evidence_url=excluded.evidence_url,status='submitted',admin_remark=null,updated_at=now(),reviewed_at=null,reviewed_by=null
  returning * into saved;
  return saved;
end;$function$;
