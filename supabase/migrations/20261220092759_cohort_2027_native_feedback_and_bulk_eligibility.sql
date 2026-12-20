-- Bulk eligibility review reuses the existing authoritative individual approval guard.
create or replace function public.canopy_27_bulk_approve_eligibility(p_cohort text,p_users uuid[])
returns jsonb language plpgsql security definer set search_path=public,private,auth,pg_temp as $$
declare uid uuid; approved_count integer:=0; skipped_count integer:=0; failures jsonb:='[]'::jsonb;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 if p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then raise exception 'Select a 2027 cohort';end if;
 if coalesce(cardinality(p_users),0) not between 1 and 2000 then raise exception 'Select 1–2000 learners'; end if;
 perform pg_advisory_xact_lock(hashtextextended('eligibility:'||p_cohort,0));
 for uid in select distinct x from unnest(p_users) x where x is not null loop
  if exists(select 1 from public.canopy_2027_certificate_reviews r where r.cohort_key=p_cohort and r.user_id=uid and r.eligibility_approved) then skipped_count:=skipped_count+1;continue;end if;
  begin
   perform public.canopy_27_admin_approve_certificate(p_cohort,uid,true,'WOMATE administrative bulk eligibility verification.');
   approved_count:=approved_count+1;
  exception when others then
   skipped_count:=skipped_count+1;failures:=failures||jsonb_build_array(jsonb_build_object('user_id',uid,'reason',sqlerrm));
  end;
 end loop;
 return jsonb_build_object('approved',approved_count,'skipped',skipped_count,'failures',failures);
end $$;
revoke all on function public.canopy_27_bulk_approve_eligibility(text,uuid[]) from public,anon;
grant execute on function public.canopy_27_bulk_approve_eligibility(text,uuid[]) to authenticated;

-- Native feedback, isolated by cohort. Historical 2026 feedback is untouched.
create table if not exists private.canopy_graduation_feedback (
 cohort_key text not null references public.canopy_programme_cohorts(cohort_key),
 user_id uuid not null references auth.users(id) on delete cascade,
 satisfaction smallint not null check(satisfaction between 1 and 5),
 relevance smallint not null check(relevance between 1 and 5),
 confidence smallint not null check(confidence between 1 and 5),
 support smallint not null check(support between 1 and 5),
 most_useful text not null check(length(btrim(most_useful)) between 1 and 3000),
 improvements text not null check(length(btrim(improvements)) between 1 and 3000),
 submitted_at timestamptz not null default now(),
 primary key(cohort_key,user_id)
);
alter table private.canopy_graduation_feedback enable row level security;
revoke all on private.canopy_graduation_feedback from public,anon,authenticated;

create or replace function public.canopy_27_feedback_status(p_cohort text)
returns jsonb language plpgsql stable security definer set search_path=public,private,auth,pg_temp as $$
declare opening timestamptz; submitted timestamptz;
begin
 if auth.uid() is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') or not exists(select 1 from public.canopy_cohort_memberships m where m.user_id=auth.uid() and m.cohort_key=p_cohort and m.status in ('active','completed')) then raise exception 'Cohort membership required';end if;
 select ((delivery_rules->>'graduation_date')::date-2)::timestamp at time zone 'UTC' into opening from public.canopy_programme_cohorts where cohort_key=p_cohort;
 select f.submitted_at into submitted from private.canopy_graduation_feedback f where f.cohort_key=p_cohort and f.user_id=auth.uid();
 return jsonb_build_object('opens_at',opening,'required',opening is not null and now()>=opening and submitted is null,'submitted',submitted is not null,'submitted_at',submitted);
end $$;

create or replace function public.canopy_27_submit_feedback(p_cohort text,p_satisfaction int,p_relevance int,p_confidence int,p_support int,p_most_useful text,p_improvements text)
returns jsonb language plpgsql security definer set search_path=public,private,auth,pg_temp as $$
declare v jsonb;
begin
 v:=public.canopy_27_feedback_status(p_cohort);
 if (v->>'submitted')::boolean then return v;end if;
 if not coalesce((v->>'required')::boolean,false) then raise exception 'Feedback has not opened';end if;
 if p_satisfaction is null or p_satisfaction not between 1 and 5 or p_relevance is null or p_relevance not between 1 and 5 or p_confidence is null or p_confidence not between 1 and 5 or p_support is null or p_support not between 1 and 5 or length(btrim(coalesce(p_most_useful,''))) not between 1 and 3000 or length(btrim(coalesce(p_improvements,''))) not between 1 and 3000 then raise exception 'Complete all feedback questions';end if;
 insert into private.canopy_graduation_feedback(cohort_key,user_id,satisfaction,relevance,confidence,support,most_useful,improvements) values(p_cohort,auth.uid(),p_satisfaction,p_relevance,p_confidence,p_support,btrim(p_most_useful),btrim(p_improvements)) on conflict(cohort_key,user_id) do nothing;
 return public.canopy_27_feedback_status(p_cohort);
end $$;
create or replace function public.canopy_27_admin_feedback(p_cohort text)
returns jsonb language plpgsql stable security definer set search_path=public,private,auth,pg_temp as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 if p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then raise exception 'Select a 2027 cohort';end if;
 return coalesce((select jsonb_agg(jsonb_build_object('user_id',m.user_id,'name',p.full_name,'country',p.country,'submitted_at',f.submitted_at,'satisfaction',f.satisfaction,'relevance',f.relevance,'confidence',f.confidence,'support',f.support,'most_useful',f.most_useful,'improvements',f.improvements) order by f.submitted_at desc nulls last,p.full_name) from public.canopy_cohort_memberships m join public.canopy_profiles p on p.user_id=m.user_id left join private.canopy_graduation_feedback f on f.cohort_key=m.cohort_key and f.user_id=m.user_id where m.cohort_key=p_cohort and m.status in ('active','completed')),'[]'::jsonb);
end $$;
revoke all on function public.canopy_27_feedback_status(text),public.canopy_27_submit_feedback(text,int,int,int,int,text,text),public.canopy_27_admin_feedback(text) from public,anon;
grant execute on function public.canopy_27_feedback_status(text),public.canopy_27_submit_feedback(text,int,int,int,int,text,text),public.canopy_27_admin_feedback(text) to authenticated;

