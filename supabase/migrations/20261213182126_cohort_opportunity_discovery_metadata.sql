CREATE OR REPLACE FUNCTION public.canopy_27_opportunity_catalog(p_cohort text, p_kind text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
if auth.uid() is null or p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') or not coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) then raise exception 'Active cohort membership required'; end if;
if p_kind='opportunities' then return coalesce((select jsonb_agg(to_jsonb(x)) from (select id,title,public.canopy_opportunity_matches(auth.uid(),id) as matched,(select jsonb_build_object('status',a.status,'feedback',a.feedback_public) from public.canopy_opportunity_applications a where a.opportunity_id=o.id and a.user_id=auth.uid()) as application,organization as host,opportunity_type,featured,location,compensation,exists(select 1 from public.canopy_opportunity_saves s where s.opportunity_id=o.id and s.user_id=auth.uid()) as saved,summary,url,deadline_at,country,global,managed_by_womate,min_module_no,requires_spotlight,requires_verified_mission from public.canopy_opportunities o where cohort_key=p_cohort and published is true and archived is false and (deadline_at is null or deadline_at>now()) order by featured desc,deadline_at nulls last limit 100) x),'[]'::jsonb);
elsif p_kind='funding' then return coalesce((select jsonb_agg(to_jsonb(x)) from (select id,title,public.canopy_funding_call_matches(auth.uid(),id) as matched,(select jsonb_build_object('status',a.status,'feedback',a.admin_remark) from public.canopy_funding_applications a where a.call_id=c.id and a.user_id=auth.uid()) as application,sponsor as host,featured,summary,url,deadline_at,country,global,managed_by_womate,min_module_no,requires_spotlight,requires_verified_mission,amount_text from public.canopy_funding_calls c where cohort_key=p_cohort and published is true and archived is false and (deadline_at is null or deadline_at>now()) order by featured desc,deadline_at nulls last limit 100) x),'[]'::jsonb);
else raise exception 'Invalid catalog'; end if;
end $function$;
CREATE OR REPLACE FUNCTION public.canopy_toggle_opportunity_save(p_opportunity uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare exists_now boolean;
begin
  if auth.uid() is null then raise exception 'Not signed in.'; end if;
  if not exists(select 1 from public.canopy_profiles p where p.user_id=auth.uid() and p.role='learner') then raise exception 'Learner access required.'; end if;
  if not exists(select 1 from public.canopy_opportunities where id=p_opportunity and (cohort_key='she-leads-climate-c2-2026' or (cohort_key in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') and exists(select 1 from public.canopy_cohort_memberships m where m.cohort_key=canopy_opportunities.cohort_key and m.user_id=auth.uid() and m.status='active'))) and published=true and archived=false and (deadline_at is null or deadline_at>now())) then raise exception 'Opportunity unavailable.'; end if;
  select exists(select 1 from public.canopy_opportunity_saves where opportunity_id=p_opportunity and user_id=auth.uid()) into exists_now;
  if exists_now then delete from public.canopy_opportunity_saves where opportunity_id=p_opportunity and user_id=auth.uid(); return false;
  else insert into public.canopy_opportunity_saves(opportunity_id,user_id) values(p_opportunity,auth.uid()) on conflict do nothing; return true; end if;
end;$function$;
