-- WOMATE 08.6H.3B
-- Structured Asia 2027 assessment marks.
-- Existing submission records remain unchanged.
-- Historical cohorts retain their existing grading workflow.

alter table public.canopy_2027_submissions
 add column if not exists paragraph_mark integer,
 add column if not exists practical_mark integer,
 add column if not exists speaker_mark integer;


-- Accept historical records with no component marks.
-- New structured records must contain all three valid marks.

alter table public.canopy_2027_submissions
 add constraint canopy_2027_structured_marks_valid
 check (
  (
   paragraph_mark is null
   and practical_mark is null
   and speaker_mark is null
  )
  or
  (
   cohort_key='she-leads-asia-c1-2027'
   and paragraph_mark is not null
   and practical_mark is not null
   and speaker_mark is not null
   and paragraph_mark between 0 and 25
   and practical_mark between 0 and 25
   and speaker_mark between 0 and 50
   and score is not null
   and score=paragraph_mark+practical_mark+speaker_mark
   and (
    (status='approved' and score>=80)
    or
    (status='needs_revision' and score<80 and attempt<3)
    or
    (status='rejected' and score<80)
   )
  )
 );


-- Authoritative Asia review operation.

create or replace function
 public.canopy_27_review_asia_assignment(
  p_id uuid,
  p_decision text,
  p_paragraph integer,
  p_practical integer,
  p_speaker integer,
  p_feedback text
 )
returns text
language plpgsql
security definer
set search_path = ''
as $function$
declare

 rec public.canopy_2027_submissions%rowtype;

 v_score integer;

 v_feedback text;

begin

 if auth.uid() is null then
  raise exception 'Sign in required';
 end if;

 if p_decision is null
 or p_decision not in (
  'approved',
  'needs_revision',
  'rejected'
 ) then

  raise exception 'Invalid assessment decision';

 end if;

 if p_paragraph is null
 or p_paragraph not between 0 and 25
 or p_practical is null
 or p_practical not between 0 and 25
 or p_speaker is null
 or p_speaker not between 0 and 50 then

  raise exception 'Provide valid marks for all three assessment parts';

 end if;

 if length(btrim(coalesce(p_feedback,'')))
 not between 20 and 1200 then

  raise exception 'Provide constructive feedback of 20 to 1200 characters';

 end if;

 select *
 into rec
 from public.canopy_2027_submissions
 where id=p_id
 for update;

 if not found then
  raise exception 'Access denied';
 end if;

 if rec.cohort_key<>'she-leads-asia-c1-2027' then
  raise exception 'This grading operation is for Asia 2027 only';
 end if;

 if not coalesce(
  private.womate_27_staff_operate(
   rec.cohort_key,
   rec.module_id,
   'review'
  ),
  false
 ) then

  raise exception 'Access denied';

 end if;

 if rec.status<>'submitted' then
  raise exception 'Submission no longer awaiting review';
 end if;

 v_score:=p_paragraph+p_practical+p_speaker;

 if p_decision='approved' and v_score<80 then

  raise exception 'Approval requires at least 80 out of 100';

 end if;

 if p_decision in ('needs_revision','rejected')
 and v_score>=80 then

  raise exception 'A passing assessment requires an approval decision';

 end if;

 if p_decision='needs_revision'
 and rec.attempt>=3 then

  raise exception 'All three standard submission attempts have been used';

 end if;

 v_feedback:=format(
  'Paragraph: %s/25 | Practical: %s/25 | Speaker challenge: %s/50.',
  p_paragraph,
  p_practical,
  p_speaker
 )||E'\n\n'||btrim(p_feedback);

 update public.canopy_2027_submissions
 set status=p_decision,
     score=v_score,
     paragraph_mark=p_paragraph,
     practical_mark=p_practical,
     speaker_mark=p_speaker,
     feedback=v_feedback,
     reviewed_by=auth.uid(),
     reviewed_at=now()
 where id=p_id;

 insert into public.canopy_notifications(
  user_id,
  type,
  title,
  body,
  link,
  fingerprint
 )
 values(
  rec.user_id,
  'assignment_review',
  'Your She Leads assignment has feedback',
  'Module '||rec.module_id||
  ' has been reviewed. Open your cohort assignments to read feedback and next steps.',
  '/canopy/assignments',
  'cohort27-review:'||rec.id::text
 )
 on conflict(fingerprint)
 do update set
  body=excluded.body,
  read_at=null,
  created_at=now();

 return p_decision;

end;
$function$;


revoke all on function
 public.canopy_27_review_asia_assignment(
  uuid,text,integer,integer,integer,text
 )
 from public,anon,authenticated;

grant execute on function
 public.canopy_27_review_asia_assignment(
  uuid,text,integer,integer,integer,text
 )
 to authenticated;


-- Preserve the existing Africa and other 2027 review API.
-- Prevent its use to bypass structured Asia grading.

create or replace function
 public.canopy_27_admin_review_assignment(
  p_id uuid,
  p_decision text,
  p_score integer,
  p_feedback text
 )
returns text
language plpgsql
security definer
set search_path = ''
as $function$
declare

 rec public.canopy_2027_submissions%rowtype;

begin

 if auth.uid() is null then
  raise exception 'Sign in required';
 end if;

 if p_decision is null
 or p_decision not in (
  'approved','needs_revision','rejected'
 )
 or p_score is null
 or p_score not between 0 and 100
 or length(btrim(coalesce(p_feedback,'')))<20 then

  raise exception 'Provide decision, score (0-100) and helpful feedback (20+ characters)';

 end if;

 select *
 into rec
 from public.canopy_2027_submissions
 where id=p_id
 for update;

 if not found or not coalesce(
  private.womate_27_staff_operate(
   rec.cohort_key,
   rec.module_id,
   'review'
  ),
  false
 ) then

  raise exception 'Access denied';

 end if;

 if rec.cohort_key='she-leads-asia-c1-2027' then

  raise exception 'Asia assessments require structured component marks';

 end if;

 if rec.status<>'submitted' then

  raise exception 'Submission no longer awaiting review';

 end if;

 update public.canopy_2027_submissions
 set status=p_decision,
     score=p_score,
     feedback=left(btrim(p_feedback),4000),
     reviewed_by=auth.uid(),
     reviewed_at=now()
 where id=p_id;

 insert into public.canopy_notifications(
  user_id,type,title,body,link,fingerprint
 )
 values(
  rec.user_id,
  'assignment_review',
  'Your She Leads assignment has feedback',
  'Module '||rec.module_id||
  ' has been reviewed. Open your cohort assignments to read feedback and next steps.',
  '/canopy/assignments',
  'cohort27-review:'||rec.id::text
 )
 on conflict(fingerprint)
 do update set
  body=excluded.body,
  read_at=null,
  created_at=now();

 return p_decision;

end;
$function$;

revoke all on function
 public.canopy_27_admin_review_assignment(
  uuid,text,integer,text
 )
 from public,anon,authenticated;

grant execute on function
 public.canopy_27_admin_review_assignment(
  uuid,text,integer,text
 )
 to authenticated;
