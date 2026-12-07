create or replace function public.canopy_27_opportunity_catalog(p_cohort text,p_kind text)
returns jsonb language plpgsql stable security definer set search_path to '' as $$
begin
if auth.uid() is null or p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') or not coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) then raise exception 'Active cohort membership required'; end if;
if p_kind='opportunities' then return coalesce((select jsonb_agg(to_jsonb(x)) from (select id,title,organization as host,summary,url,deadline_at,country,global,managed_by_womate,min_module_no,requires_spotlight,requires_verified_mission from public.canopy_opportunities where cohort_key=p_cohort and published is true and archived is false and (deadline_at is null or deadline_at>now()) order by featured desc,deadline_at nulls last limit 100) x),'[]'::jsonb);
elsif p_kind='funding' then return coalesce((select jsonb_agg(to_jsonb(x)) from (select id,title,sponsor as host,summary,url,deadline_at,country,global,managed_by_womate,min_module_no,requires_spotlight,requires_verified_mission,amount_text from public.canopy_funding_calls where cohort_key=p_cohort and published is true and archived is false and (deadline_at is null or deadline_at>now()) order by featured desc,deadline_at nulls last limit 100) x),'[]'::jsonb);
else raise exception 'Invalid catalog'; end if;
end $$;
revoke execute on function public.canopy_27_opportunity_catalog(text,text) from public,anon;
grant execute on function public.canopy_27_opportunity_catalog(text,text) to authenticated;
