create function public.canopy_27_spotlight_admin(p_cohort text,p_module text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
if p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') or p_module is null or p_module !~ '^0[1-5]$' then raise exception 'Invalid cohort/module'; end if;
return coalesce((select jsonb_agg(to_jsonb(q)) from (select s.id,s.module_id,p.full_name,s.score,s.feedback,s.response,s.evidence_url,s.speaker_url,n.category,n.note,n.status from public.canopy_2027_submissions s join public.canopy_profiles p on p.user_id=s.user_id left join private.canopy_2027_spotlight n on n.submission_id=s.id where s.cohort_key=p_cohort and s.module_id=p_module and s.status='approved' and exists(select 1 from public.canopy_cohort_memberships m where m.user_id=s.user_id and m.cohort_key=p_cohort and m.status='active') order by s.score desc nulls last,s.id limit 1000) q),'[]'::jsonb);
end $$;
create function public.canopy_27_spotlight_decide(p_cohort text,p_submission uuid,p_status text,p_category text,p_note text)
returns boolean language plpgsql security definer set search_path='' as $$
declare s public.canopy_2027_submissions%rowtype;
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
if p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then raise exception 'Invalid cohort'; end if;
select * into s from public.canopy_2027_submissions where id=p_submission and cohort_key=p_cohort and status='approved';
if s.id is null then raise exception 'Approved cohort submission required'; end if;
if not exists(select 1 from public.canopy_cohort_memberships m where m.user_id=s.user_id and m.cohort_key=p_cohort and m.status='active') then raise exception 'Active learner required'; end if;
if p_status is null or p_status not in ('nominated','shortlisted','featured','closed') then raise exception 'Invalid decision'; end if;
perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_cohort||':'||s.module_id,0));
if p_status='featured' and (select count(*) from private.canopy_2027_spotlight n join public.canopy_2027_submissions a on a.id=n.submission_id where a.cohort_key=p_cohort and a.module_id=s.module_id and n.status='featured' and a.id<>s.id)>=5 then raise exception 'Five weekly Spotlight places already filled'; end if;
if p_status='featured' and exists(select 1 from private.canopy_2027_spotlight n join public.canopy_2027_submissions a on a.id=n.submission_id where a.cohort_key=p_cohort and a.module_id=s.module_id and a.user_id=s.user_id and a.id<>s.id and n.status='featured') then raise exception 'Learner already featured for this module'; end if;
insert into private.canopy_2027_spotlight(submission_id,category,note,status,updated_by) values(s.id,p_category,coalesce(p_note,''),p_status,auth.uid()) on conflict(submission_id) do update set category=excluded.category,note=excluded.note,status=excluded.status,updated_by=excluded.updated_by,updated_at=now();
return true;
end $$;
revoke execute on function public.canopy_27_spotlight_admin(text,text),public.canopy_27_spotlight_decide(text,uuid,text,text,text) from public,anon;
grant execute on function public.canopy_27_spotlight_admin(text,text),public.canopy_27_spotlight_decide(text,uuid,text,text,text) to authenticated;
