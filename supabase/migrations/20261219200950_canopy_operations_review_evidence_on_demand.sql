create or replace function public.canopy_manager_operations_snapshot(p_view text)
returns jsonb language plpgsql stable security invoker set search_path = '' as $$
declare
  result jsonb := jsonb_build_object('profiles','[]'::jsonb,'enrollments','[]'::jsonb,'progress','[]'::jsonb,'submissions','[]'::jsonb,'actions','[]'::jsonb,'certificates','[]'::jsonb);
  rows jsonb;
  tester_ids uuid[];
begin
  if auth.uid() is null or not public.canopy_is_manager(auth.uid()) then
    raise exception 'Manager access required' using errcode='42501';
  end if;
  if p_view not in ('overview','access','reviews','spotlight','communications','reminders','certificates','reports','attendance') then
    raise exception 'Unknown operations view';
  end if;
  select coalesce(array_agg(p.user_id),'{}'::uuid[]) into tester_ids from public.canopy_profiles p where p.role='tester';

  if p_view='overview' then
    return result || jsonb_build_object('stats', jsonb_build_object(
      'learners',(select count(*) from public.canopy_profiles p where p.role='learner'),
      'active',(select count(*) from public.canopy_enrollments e where e.status='active' and not(e.user_id=any(tester_ids))),
      'submissions',(select count(*) from public.canopy_manager_weekly_submissions() s where not(s.user_id=any(tester_ids))),
      'open_actions',(select count(*) from public.canopy_manager_actions a where a.status='open' and not(a.learner_id=any(tester_ids)))
    ));
  end if;
  if p_view='attendance' then return result; end if;

  select coalesce(jsonb_agg(jsonb_build_object('user_id',p.user_id,'full_name',p.full_name,'country',p.country,'role',p.role) order by p.full_name,p.user_id),'[]'::jsonb)
  into rows from public.canopy_profiles p where not(p.user_id=any(tester_ids));
  result:=result||jsonb_build_object('profiles',rows);
  if p_view in ('access','reports') then
    select coalesce(jsonb_agg(to_jsonb(e) order by e.created_at,e.id),'[]'::jsonb) into rows
    from public.canopy_enrollments e where not(e.user_id=any(tester_ids));
    result:=result||jsonb_build_object('enrollments',rows);
  end if;
  if p_view in ('certificates','reports') then
    select coalesce(jsonb_agg(jsonb_build_object('user_id',p.user_id,'lesson_id',p.lesson_id,'module_id',p.module_id,'completed',p.completed)),'[]'::jsonb) into rows
    from public.canopy_lesson_progress p where p.completed and not(p.user_id=any(tester_ids));
    result:=result||jsonb_build_object('progress',rows);
    select coalesce(jsonb_agg(to_jsonb(c) order by c.issued_at desc,c.id),'[]'::jsonb) into rows
    from public.canopy_certificates c where not(c.user_id=any(tester_ids));
    result:=result||jsonb_build_object('certificates',rows);
  end if;
  if p_view in ('reviews','spotlight') then
    select coalesce(jsonb_agg((to_jsonb(s)-'paragraph_response') || case when p_view='spotlight' then jsonb_build_object('paragraph_response',left(s.paragraph_response,181)) else '{}'::jsonb end order by s.submitted_at desc,s.id),'[]'::jsonb) into rows
    from public.canopy_manager_weekly_submissions() s where not(s.user_id=any(tester_ids));
    result:=result||jsonb_build_object('submissions',rows);
  elsif p_view in ('communications','reminders','certificates','reports') then
    select coalesce(jsonb_agg(jsonb_build_object('id',s.id,'user_id',s.user_id,'week_key',s.week_key,'submitted_at',s.submitted_at,'assessment_status',s.assessment_status) order by s.submitted_at desc,s.id),'[]'::jsonb) into rows
    from public.canopy_manager_weekly_submissions() s where not(s.user_id=any(tester_ids));
    result:=result||jsonb_build_object('submissions',rows);
  end if;
  if p_view in ('communications','reminders','reports') then
    select coalesce(jsonb_agg(to_jsonb(a) order by a.created_at desc,a.id),'[]'::jsonb) into rows
    from public.canopy_manager_actions a where not(a.learner_id=any(tester_ids))
      and ((p_view='communications' and a.action_type in ('warning','feedback','complaint')) or (p_view='reminders' and a.action_type='reminder') or (p_view='reports' and a.action_type='complaint'));
    result:=result||jsonb_build_object('actions',rows);
  end if;
  return result;
end;
$$;
revoke all on function public.canopy_manager_operations_snapshot(text) from public,anon;
grant execute on function public.canopy_manager_operations_snapshot(text) to authenticated;

create or replace function public.canopy_manager_review_paragraphs(p_ids uuid[])
returns jsonb language plpgsql stable security invoker set search_path='' as $$
begin
  if auth.uid() is null or not public.canopy_is_manager(auth.uid()) then raise exception 'Manager access required' using errcode='42501'; end if;
  if coalesce(cardinality(p_ids),0)>100 then raise exception 'Request up to 100 submissions at a time'; end if;
  return coalesce((select jsonb_object_agg(s.id::text,coalesce(s.paragraph_response,'')) from public.canopy_manager_weekly_submissions() s where s.id=any(p_ids) and not exists(select 1 from public.canopy_profiles p where p.user_id=s.user_id and p.role='tester')),'{}'::jsonb);
end;
$$;
revoke all on function public.canopy_manager_review_paragraphs(uuid[]) from public,anon;
grant execute on function public.canopy_manager_review_paragraphs(uuid[]) to authenticated;

