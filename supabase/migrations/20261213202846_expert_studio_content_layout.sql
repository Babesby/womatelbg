alter table public.womate_course_lessons add column if not exists content_blocks jsonb not null default '[]'::jsonb;
CREATE OR REPLACE FUNCTION public.womate_course_read(p_slug text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  c public.womate_short_course_catalog%rowtype;
  elevated boolean := false;
  unlocked boolean := false;
begin
  if auth.uid() is null then raise exception 'Sign in'; end if;

  select * into c
  from public.womate_short_course_catalog
  where slug=p_slug;

  if not found then raise exception 'Course not found'; end if;

  elevated := (public.womate_course_role()='admin')
              or (c.instructor_id is not null and c.instructor_id=auth.uid());
  unlocked := coalesce(public.womate_course_access(c.id),false);

  if not elevated and not unlocked then
    return jsonb_build_object(
      'title',c.title,
      'summary',c.summary,
      'slug',c.slug,
      'category',c.category,
      'duration_weeks',c.duration_weeks,
      'weeks',coalesce(c.weeks,'[]'::jsonb),
      'completion_output',c.completion_output,
      'publication_status',c.publication_status,
      'enrolment_enabled',c.enrolment_enabled,
      'payment_enabled',c.payment_enabled,
      'proposed_admin_fee_usd',c.proposed_admin_fee_usd,
      'locked',true,
      'message','Registration is not open yet. This overview shows what the course will cover. Full lessons, activities, assessments and credentials become available only after verified enrolment and approved access.'
    );
  end if;

  return jsonb_build_object(
    'course',jsonb_build_object(
      'id',c.id,'title',c.title,'slug',c.slug,'summary',c.summary,'category',c.category,
      'status',c.publication_status,'review',c.expert_review_status,'locked',not unlocked,'preview',not unlocked
    ),
    'lessons',coalesce((
      select jsonb_agg(jsonb_build_object(
        'id',l.id,'module',l.module_number,'number',l.lesson_number,'title',l.title,
        'objective',l.objective,'body',l.body,'activity',l.activity,
        'blocks',l.content_blocks,'resources',l.resource_links,'check',l.knowledge_check,'minutes',l.minutes,'published',l.is_published
      ) order by l.module_number,l.lesson_number)
      from public.womate_course_lessons l
      where l.course_id=c.id and (l.is_published or elevated)
    ),'[]'::jsonb),
    'assessments',coalesce((
      select jsonb_agg(jsonb_build_object(
        'id',a.id,'module',a.module_number,'title',a.title,'instructions',a.instructions,'rubric',a.rubric
      ) order by a.module_number)
      from public.womate_course_assessments a
      where a.course_id=c.id
    ),'[]'::jsonb),
    'progress',coalesce((
      select jsonb_agg(lesson_id)
      from public.womate_course_learner_progress
      where course_id=c.id and user_id=auth.uid()
    ),'[]'::jsonb),
    'submissions',coalesce((
      select jsonb_agg(jsonb_build_object(
        'assessment_id',assessment_id,'status',status,'score',score,
        'reviewer_feedback',reviewer_feedback,'attempt',attempt,'submitted_at',submitted_at
      ))
      from public.womate_course_assessment_submissions
      where user_id=auth.uid()
        and assessment_id in (select id from public.womate_course_assessments where course_id=c.id)
    ),'[]'::jsonb)
  );
end
$function$;
create or replace function public.womate_course_expert_save_layout(p_course uuid,p_module integer,p_number integer,p_title text,p_objective text,p_body text,p_activity text,p_blocks jsonb) returns uuid language plpgsql security definer set search_path='' as $$
declare lid uuid; b jsonb; u text;
begin
 if auth.uid() is null then raise exception 'Sign in'; end if;
 perform 1 from public.womate_short_course_catalog where id=p_course and instructor_id=auth.uid() and expert_review_status in ('draft','changes_requested') for update;
 if not found then raise exception 'Editable owned course required'; end if;
 if jsonb_typeof(p_blocks) is distinct from 'array' or jsonb_array_length(p_blocks)>30 or octet_length(p_blocks::text)>80000 then raise exception 'Invalid lesson layout'; end if;
 for b in select value from jsonb_array_elements(p_blocks) loop
 if jsonb_typeof(b) is distinct from 'object' or coalesce(b->>'type','') not in ('text','image','video','resource') or coalesce(b->>'placement','') not in ('before','after','before_activity','after_activity') or length(coalesce(b->>'label',''))>200 or length(coalesce(b->>'text',''))>5000 then raise exception 'Invalid content block'; end if;
 if b->>'type'<>'text' then u:=b->>'url'; if u is null or length(u)>2000 or u !~ '^https://[^[:space:]]+$' then raise exception 'HTTPS media link required'; end if; end if;
 end loop;
 lid:=public.womate_course_expert_save_lesson(p_course,p_module,p_number,p_title,p_objective,p_body,p_activity);
 update public.womate_course_lessons set content_blocks=p_blocks where id=lid;
 return lid;
end $$;
revoke all on function public.womate_course_expert_save_layout(uuid,integer,integer,text,text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.womate_course_expert_save_layout(uuid,integer,integer,text,text,text,text,jsonb) to authenticated;
