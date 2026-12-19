-- Independent WOMATE Courses workspace; no cohort data or membership lookups.
-- Existing review and certification write RPCs remain authoritative.
create or replace function private.womate_course_admin_workspace(
 p_section text default 'overview', p_query text default '', p_status text default 'all',
 p_country text default 'all', p_course uuid default null, p_from date default null,
 p_to date default null, p_page integer default 0
) returns jsonb language plpgsql stable security definer set search_path='' as $fn$
declare result jsonb; q text:=lower(btrim(left(coalesce(p_query,''),250))); page_no integer:=greatest(0,least(coalesce(p_page,0),100000));
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'WOMATE Admin only' using errcode='42501'; end if;
 if p_section is null or p_section not in ('overview','applications','proposals','catalog','masterclasses','assessments','learners','certificates','reports','settings') then raise exception 'Unknown course workspace section'; end if;
 if p_from is not null and p_to is not null and p_to<p_from then raise exception 'End date must be on or after start date'; end if;
 if p_section='overview' then
 return jsonb_build_object('metrics',jsonb_build_object(
 'instructors',(select count(*) from public.womate_course_instructors),
 'pending_instructors',(select count(*) from public.womate_course_instructors where status='pending'),
 'proposals',(select count(*) from private.womate_public_course_proposals),
 'courses',(select count(*) from public.womate_short_course_catalog where slug not in ('climate-innovation-digital-growth','gender-responsive-adaptation-finance')),
 'submitted_courses',(select count(*) from public.womate_short_course_catalog where expert_review_status='submitted'),
 'published_courses',(select count(*) from public.womate_short_course_catalog where publication_status='enrolling' and slug not in ('climate-innovation-digital-growth','gender-responsive-adaptation-finance')),
 'pending_assessments',(select count(*) from public.womate_course_assessment_submissions where status='submitted'),
 'active_learners',(select count(distinct user_id) from public.womate_short_course_enrolments where status='active' and access_granted_at is not null),
 'certificates_issued',(select count(*) from public.womate_course_certificate_reviews where certificate_id is not null)));
 end if;
 with base as materialized (
 select i.user_id::text as key,i.display_name as title,i.headline as subtitle,
 coalesce(nullif(btrim(p.country),''),'Not recorded') as country,i.status,i.created_at as record_date,null::uuid as course_id,
 concat_ws(' ',i.display_name,i.headline,i.bio,p.country,i.public_profile_url) as search_text,
 jsonb_build_object('user_id',i.user_id,'bio',i.bio,'portfolio_url',i.public_profile_url,'review_note',i.review_note,'reviewed_at',i.reviewed_at) as detail
 from public.womate_course_instructors i left join public.canopy_profiles p on p.user_id=i.user_id
 where p_section='applications'
 union all
 select x.id::text,coalesce(nullif(x.payload->>'course_title',''),'Course proposal'),coalesce(x.payload->>'name',x.payload->>'full_name',''),
 coalesce(nullif(btrim(x.payload->>'country'),''),'Not recorded'),'received',x.submitted_at,null::uuid,
 concat_ws(' ',x.payload->>'course_title',x.payload->>'name',x.payload->>'full_name',x.email,x.payload->>'country',x.payload->>'expertise',x.payload->>'message'),
 jsonb_build_object('id',x.id,'email',x.email,'payload',x.payload,'updated_at',x.updated_at)
 from private.womate_public_course_proposals x where p_section='proposals'
 union all
 select c.id::text,c.title,coalesce(i.display_name,'WOMATE'),'Not recorded',
 case when c.slug in ('climate-innovation-digital-growth','gender-responsive-adaptation-finance') then 'archived' when p_section='masterclasses' then c.expert_review_status else c.publication_status end,c.created_at,c.id,
 concat_ws(' ',c.title,c.summary,c.category,i.display_name,c.slug),
 jsonb_build_object('id',c.id,'slug',c.slug,'summary',c.summary,'category',c.category,'review_status',c.expert_review_status,'publication_status',c.publication_status,'review_note',c.review_note,'reviewed_at',c.reviewed_at,'enrolment_enabled',c.enrolment_enabled,'payment_enabled',c.payment_enabled,'price',c.expert_price_usd,'duration_weeks',c.duration_weeks,
 'lesson_count',(select count(*) from public.womate_course_lessons l where l.course_id=c.id),
 'assessment_count',(select count(*) from public.womate_course_assessments a where a.course_id=c.id and a.required),
 'enrolments',(select count(*) from public.womate_short_course_enrolments e where e.course_id=c.id),
 'active_enrolments',(select count(*) from public.womate_short_course_enrolments e where e.course_id=c.id and e.status='active' and e.access_granted_at is not null),
 'completed_enrolments',(select count(*) from public.womate_short_course_enrolments e where e.course_id=c.id and e.status='completed'),
 'pending_assessments',(select count(*) from public.womate_course_assessment_submissions s join public.womate_course_assessments a on a.id=s.assessment_id where a.course_id=c.id and s.status='submitted'),
 'certificates_issued',(select count(*) from public.womate_course_certificate_reviews v where v.course_id=c.id and v.certificate_id is not null))
 from public.womate_short_course_catalog c left join public.womate_course_instructors i on i.user_id=c.instructor_id
 where p_section in ('catalog','reports','settings') or (p_section='masterclasses' and c.instructor_id is not null)
 union all
 select s.id::text,coalesce(p.full_name,'Learner'),c.title||' · '||a.title,coalesce(nullif(btrim(p.country),''),'Not recorded'),s.status,s.submitted_at,c.id,
 concat_ws(' ',p.full_name,p.country,c.title,a.title,s.response_text),
 jsonb_build_object('id',s.id,'course',c.title,'assessment',a.title,'response',s.response_text,'evidence_url',s.evidence_url,'attempt',s.attempt,'score',s.score,'feedback',s.reviewer_feedback,'reviewed_at',s.reviewed_at)
 from public.womate_course_assessment_submissions s join public.womate_course_assessments a on a.id=s.assessment_id join public.womate_short_course_catalog c on c.id=a.course_id left join public.canopy_profiles p on p.user_id=s.user_id where p_section='assessments'
 union all
 select e.id::text,coalesce(p.full_name,'Learner'),c.title,coalesce(nullif(btrim(p.country),''),'Not recorded'),e.status,e.created_at,c.id,
 concat_ws(' ',p.full_name,p.country,c.title),
 jsonb_build_object('id',e.id,'user_id',e.user_id,'course',c.title,'access_granted_at',e.access_granted_at,'payment_verified_at',e.payment_verified_at,'completed_at',e.completed_at)
 from public.womate_short_course_enrolments e join public.womate_short_course_catalog c on c.id=e.course_id left join public.canopy_profiles p on p.user_id=e.user_id where p_section='learners'
 union all
 select e.id::text,coalesce(p.full_name,'Learner'),c.title,coalesce(nullif(btrim(p.country),''),'Not recorded'),
 case when v.certificate_id is not null then 'issued' when v.approved then 'approved' when counts.lessons_total>=3 and counts.assessments_total>=1 and counts.lessons_complete>=counts.lessons_total and counts.assessments_approved>=counts.assessments_total and e.access_granted_at is not null and (coalesce(c.proposed_admin_fee_usd,0)=0 or e.payment_verified_at is not null) then 'ready' else 'incomplete' end,
 e.created_at,c.id,concat_ws(' ',p.full_name,p.country,c.title),
 jsonb_build_object('course_id',c.id,'user_id',e.user_id,'course',c.title,'certificate_id',v.certificate_id,'certificate_approved',coalesce(v.approved,false),'review_note',v.review_note,'lessons_complete',counts.lessons_complete,'lessons_total',counts.lessons_total,'assessments_approved',counts.assessments_approved,'assessments_total',counts.assessments_total,'access_verified',e.access_granted_at is not null and (coalesce(c.proposed_admin_fee_usd,0)=0 or e.payment_verified_at is not null))
 from public.womate_short_course_enrolments e join public.womate_short_course_catalog c on c.id=e.course_id left join public.canopy_profiles p on p.user_id=e.user_id left join public.womate_course_certificate_reviews v on v.course_id=e.course_id and v.user_id=e.user_id
 cross join lateral (select
 (select count(*) from public.womate_course_lessons l where l.course_id=c.id and l.is_published) lessons_total,
 (select count(*) from public.womate_course_learner_progress l join public.womate_course_lessons cl on cl.id=l.lesson_id and cl.course_id=c.id and cl.is_published where l.course_id=c.id and l.user_id=e.user_id) lessons_complete,
 (select count(*) from public.womate_course_assessments a where a.course_id=c.id and a.required) assessments_total,
 (select count(distinct a.id) from public.womate_course_assessments a join public.womate_course_assessment_submissions s on s.assessment_id=a.id where a.course_id=c.id and a.required and s.user_id=e.user_id and s.status='approved') assessments_approved) counts
 where p_section='certificates' and e.status in ('active','completed')
 ), scoped as materialized (
 select * from base where (q='' or strpos(lower(coalesce(search_text,'')),q)>0)
 and (coalesce(p_country,'all')='all' or country=p_country)
 and (p_course is null or course_id=p_course)
 and (p_from is null or record_date >= p_from::timestamp at time zone 'UTC')
 and (p_to is null or record_date < (p_to+1)::timestamp at time zone 'UTC')
 ), filtered as materialized (
 select * from scoped where coalesce(p_status,'all')='all' or status=p_status
 ), page_rows as (
 select * from filtered order by record_date desc nulls last,key offset page_no*10 limit 10
 )
 select jsonb_build_object(
 'rows',coalesce((select jsonb_agg(jsonb_build_object('key',key,'title',title,'subtitle',subtitle,'country',country,'status',status,'record_date',record_date,'course_id',course_id,'detail',detail) order by record_date desc nulls last,key) from page_rows),'[]'::jsonb),
 'total',(select count(*) from filtered),'overall_total',(select count(*) from base),
 'status_counts',coalesce((select jsonb_object_agg(status,cnt) from (select status,count(*) cnt from scoped where status is not null group by status) s),'{}'::jsonb),
 'countries',coalesce((select jsonb_agg(country order by country) from (select distinct country from base) c),'[]'::jsonb),
 'courses',case when p_section in ('masterclasses','assessments','learners','certificates','catalog','reports','settings') then coalesce((select jsonb_agg(jsonb_build_object('id',id,'title',title) order by title) from public.womate_short_course_catalog),'[]'::jsonb) else '[]'::jsonb end
 ) into result;
 return result;
end $fn$;
revoke all on function private.womate_course_admin_workspace(text,text,text,text,uuid,date,date,integer) from public,anon,authenticated;
grant execute on function private.womate_course_admin_workspace(text,text,text,text,uuid,date,date,integer) to authenticated;
create or replace function public.womate_course_admin_workspace(
 p_section text default 'overview', p_query text default '', p_status text default 'all',
 p_country text default 'all', p_course uuid default null, p_from date default null,
 p_to date default null, p_page integer default 0
) returns jsonb language sql stable security invoker set search_path='' as $fn$
 select private.womate_course_admin_workspace(p_section,p_query,p_status,p_country,p_course,p_from,p_to,p_page);
$fn$;
revoke all on function public.womate_course_admin_workspace(text,text,text,text,uuid,date,date,integer) from public,anon,authenticated;
grant execute on function public.womate_course_admin_workspace(text,text,text,text,uuid,date,date,integer) to authenticated;
