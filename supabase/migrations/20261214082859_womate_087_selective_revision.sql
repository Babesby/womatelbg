ALTER TABLE public.canopy_2027_submissions ADD COLUMN revision_parts text[];
ALTER TABLE public.canopy_2027_submissions ADD CONSTRAINT canopy_asia_revision_parts_valid CHECK (revision_parts IS NULL OR (cohort_key='she-leads-asia-c1-2027' AND status='needs_revision' AND cardinality(revision_parts) BETWEEN 1 AND 3 AND array_position(revision_parts,NULL) IS NULL AND revision_parts <@ ARRAY['paragraph','practical','speaker']::text[]));
CREATE FUNCTION private.womate_asia_retained_marks(p_cohort text,p_user uuid,p_module text,p_attempt integer) RETURNS jsonb LANGUAGE sql STABLE SET search_path='' AS $$ SELECT coalesce((SELECT jsonb_strip_nulls(jsonb_build_object('paragraph',CASE WHEN NOT ('paragraph'=ANY(s.revision_parts)) THEN s.paragraph_mark END,'practical',CASE WHEN NOT ('practical'=ANY(s.revision_parts)) THEN s.practical_mark END,'speaker',CASE WHEN NOT ('speaker'=ANY(s.revision_parts)) THEN s.speaker_mark END)) FROM public.canopy_2027_submissions s WHERE p_cohort='she-leads-asia-c1-2027' AND s.cohort_key=p_cohort AND s.user_id=p_user AND s.module_id=p_module AND s.attempt=p_attempt-1 AND s.status='needs_revision'),'{}'::jsonb) $$;
REVOKE ALL ON FUNCTION private.womate_asia_retained_marks(text,uuid,text,integer) FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.canopy_27_review_asia_assignment(p_id uuid, p_decision text, p_paragraph integer, p_practical integer, p_speaker integer, p_feedback text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare

 rec public.canopy_2027_submissions%rowtype;

 v_score integer;

 v_feedback text;
 v_parts text[];
 v_retained jsonb;
 v_match text[];
 v_note text;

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

 v_match:=regexp_match(coalesce(p_feedback,''),'^\[CANOPY_REVISION:([a-z,]+)\][[:space:]]*');
 v_note:=btrim(regexp_replace(coalesce(p_feedback,''),'^\[CANOPY_REVISION:[a-z,]+\][[:space:]]*',''));
 if p_decision='needs_revision' then
  if v_match is null then raise exception 'Select at least one revision component'; end if;
  v_parts:=string_to_array(v_match[1],',');
  if cardinality(v_parts) not between 1 and 3 or not (v_parts <@ ARRAY['paragraph','practical','speaker']::text[]) or cardinality(v_parts)<>(select count(distinct x) from unnest(v_parts) x) then raise exception 'Invalid revision component selection'; end if;
 end if;
 if length(v_note)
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

 v_retained:=private.womate_asia_retained_marks(rec.cohort_key,rec.user_id,rec.module_id,rec.attempt);
 if (v_retained ? 'paragraph' and p_paragraph<>(v_retained->>'paragraph')::integer) or (v_retained ? 'practical' and p_practical<>(v_retained->>'practical')::integer) or (v_retained ? 'speaker' and p_speaker<>(v_retained->>'speaker')::integer) then raise exception 'Accepted component marks cannot change'; end if;
 if exists(select 1 from unnest(v_parts) x where v_retained ? x) then raise exception 'Accepted components cannot be reopened'; end if;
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
 )||E'\n\n'||v_note;

 update public.canopy_2027_submissions
 set status=p_decision,
     revision_parts=v_parts,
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
$function$
;
CREATE OR REPLACE FUNCTION private.womate_asia_submission_insert_guard()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$

declare v_prior public.canopy_2027_submissions%rowtype;
begin

 if new.cohort_key is distinct from
    'she-leads-asia-c1-2027' then

  return new;

 end if;

 perform private.womate_asia_assignment_write_check(

  new.user_id,

  new.cohort_key,

  new.module_id,

  true

 );


 -- Reject alternate inserts that bypass the three-part Asia assessment.
 IF new.status IS DISTINCT FROM 'submitted'
    OR new.score IS NOT NULL OR new.feedback IS NOT NULL
    OR new.reviewed_by IS NOT NULL OR new.reviewed_at IS NOT NULL
    OR new.paragraph_mark IS NOT NULL OR new.practical_mark IS NOT NULL OR new.speaker_mark IS NOT NULL
    OR new.attempt IS DISTINCT FROM (SELECT count(*)::integer+1 FROM public.canopy_2027_submissions s
       WHERE s.cohort_key=new.cohort_key AND s.user_id=new.user_id AND s.module_id=new.module_id)
 THEN RAISE EXCEPTION 'Invalid initial assessment state'; END IF;
 IF new.response IS NULL OR length(new.response)>10000
    OR cardinality(regexp_split_to_array(btrim(new.response),'[[:space:]]+'))<80
 THEN RAISE EXCEPTION 'The paragraph requires at least 80 words'; END IF;
 IF new.evidence_url IS NULL OR length(new.evidence_url)>1000
    OR btrim(new.evidence_url) !~* '^https://[^[:space:]]+$'
    OR new.speaker_url IS NULL OR length(new.speaker_url)>1000
    OR btrim(new.speaker_url) !~* '^https://[^[:space:]]+$'
 THEN RAISE EXCEPTION 'Practical and speaker HTTPS evidence required'; END IF;
 SELECT * INTO v_prior FROM public.canopy_2027_submissions WHERE cohort_key=new.cohort_key AND user_id=new.user_id AND module_id=new.module_id ORDER BY attempt DESC LIMIT 1;
 IF v_prior.status='needs_revision' AND v_prior.revision_parts IS NOT NULL THEN
 IF (NOT ('paragraph'=ANY(v_prior.revision_parts)) AND btrim(new.response) IS DISTINCT FROM btrim(v_prior.response)) OR (NOT ('practical'=ANY(v_prior.revision_parts)) AND btrim(new.evidence_url) IS DISTINCT FROM btrim(v_prior.evidence_url)) OR (NOT ('speaker'=ANY(v_prior.revision_parts)) AND btrim(new.speaker_url) IS DISTINCT FROM btrim(v_prior.speaker_url)) THEN RAISE EXCEPTION 'Previously accepted assignment components cannot change'; END IF;
 END IF;
 IF new.revision_parts IS NOT NULL THEN RAISE EXCEPTION 'Only reviewers select revision components'; END IF;
 new.created_at:=clock_timestamp();
 return new;

end;

$function$
;
CREATE OR REPLACE FUNCTION private.womate_asia_draft_write_guard()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$

declare v_prior public.canopy_2027_submissions%rowtype;
begin

 -- Stop attempts to move an existing Asia
 -- draft into another user, module or cohort.
 --
 -- Also prevent moving another cohort's draft
 -- into the Asia academic workspace.

 if tg_op='UPDATE' then

  if (

   old.cohort_key='she-leads-asia-c1-2027'

   or

   new.cohort_key='she-leads-asia-c1-2027'

  ) and (

   old.cohort_key is distinct from new.cohort_key

   or

   old.user_id is distinct from new.user_id

   or

   old.module_id is distinct from new.module_id

  ) then

   raise exception
    'Assignment draft identity cannot be changed';

  end if;

 end if;

 -- Other cohorts retain their existing workflow.

 if new.cohort_key is distinct from
    'she-leads-asia-c1-2027' then

  return new;

 end if;

 perform private.womate_asia_assignment_write_check(

  new.user_id,

  new.cohort_key,

  new.module_id,

  false

 );

 if length(
  coalesce(new.paragraph_response,'')
 )>10000 then

  raise exception
   'Draft exceeds 10000 characters';

 end if;

 if length(coalesce(new.evidence_url,''))>1000
    or length(coalesce(new.speaker_url,''))>1000 then

  raise exception
   'Evidence link is too long';

 end if;

 if btrim(coalesce(new.evidence_url,''))<>''
    and new.evidence_url !~*
        '^https://[^[:space:]]+$' then

  raise exception
   'Practical evidence requires an HTTPS link';

 end if;

 if btrim(coalesce(new.speaker_url,''))<>''
    and new.speaker_url !~*
        '^https://[^[:space:]]+$' then

  raise exception
   'Speaker evidence requires an HTTPS link';

 end if;

 -- Do not allow clients to forge the
 -- draft's last-updated timestamp.

 SELECT * INTO v_prior FROM public.canopy_2027_submissions WHERE cohort_key=new.cohort_key AND user_id=new.user_id AND module_id=new.module_id ORDER BY attempt DESC LIMIT 1;
 IF v_prior.status='needs_revision' AND v_prior.revision_parts IS NOT NULL THEN
 IF (NOT ('paragraph'=ANY(v_prior.revision_parts)) AND btrim(new.paragraph_response) IS DISTINCT FROM btrim(v_prior.response)) OR (NOT ('practical'=ANY(v_prior.revision_parts)) AND btrim(new.evidence_url) IS DISTINCT FROM btrim(v_prior.evidence_url)) OR (NOT ('speaker'=ANY(v_prior.revision_parts)) AND btrim(new.speaker_url) IS DISTINCT FROM btrim(v_prior.speaker_url)) THEN RAISE EXCEPTION 'Previously accepted assignment components cannot change'; END IF;
 END IF;
 
 new.updated_at:=clock_timestamp();

 return new;

end;

$function$
;
CREATE OR REPLACE FUNCTION public.canopy_27_my_workspace(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private'
AS $function$
declare
  v_user uuid:=auth.uid();
  v_open_date date;
  v_graduation_date date;
begin
 if v_user is null or not public.canopy_27_member(p_cohort,v_user) then raise exception 'You are not an active member of this cohort'; end if;

 select
   nullif(c.delivery_rules->>'programme_open_date','')::date,
   nullif(c.delivery_rules->>'graduation_date','')::date
 into v_open_date,v_graduation_date
 from public.canopy_programme_cohorts c
 where c.cohort_key=p_cohort;

 return jsonb_build_object(
 'programme_open',case when v_open_date is null then false else current_date>=v_open_date end,
 'schedule',coalesce((select jsonb_build_object(
   'programme_open_date',c.delivery_rules->>'programme_open_date',
   'module_release_dates',coalesce(c.delivery_rules->'module_release_dates','{}'::jsonb),
   'live_sessions',coalesce(c.delivery_rules->'live_sessions','{}'::jsonb),
   'assignment_grace_dates',coalesce(c.delivery_rules->'assignment_grace_dates','{}'::jsonb),
   'speaker_unlock_dates',coalesce(c.delivery_rules->'speaker_unlock_dates','{}'::jsonb),
   'assignment_due_dates',coalesce(c.delivery_rules->'assignment_due_dates','{}'::jsonb),
   'graduation_date',c.delivery_rules->>'graduation_date'
 ) from public.canopy_programme_cohorts c where c.cohort_key=p_cohort),'{}'::jsonb),
 'open_modules',coalesce((select jsonb_agg(x.module_id order by x.module_id)
   from (values('01'),('02'),('03'),('04'),('05')) x(module_id)
   where private.canopy_27_module_open(p_cohort,x.module_id)),'[]'::jsonb),
 'lessons',coalesce((select jsonb_agg(lesson_id order by lesson_id) from public.canopy_2027_lesson_progress where cohort_key=p_cohort and user_id=v_user),'[]'::jsonb),
 'submissions',coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'module_id',s.module_id,'attempt',s.attempt,'revision_parts',s.revision_parts,'retained_marks',private.womate_asia_retained_marks(s.cohort_key,s.user_id,s.module_id,s.attempt),'status',s.status,'score',s.score,'paragraph_mark',s.paragraph_mark,'practical_mark',s.practical_mark,'speaker_mark',s.speaker_mark,'feedback',s.feedback,'response',s.response,'evidence_url',s.evidence_url,'speaker_url',s.speaker_url,'created_at',s.created_at) order by s.created_at desc)
 from public.canopy_2027_submissions s where s.cohort_key=p_cohort and s.user_id=v_user),'[]'::jsonb),
 'attendance',coalesce((select jsonb_agg(module_id order by module_id) from public.canopy_cohort_live_attendance where cohort_key=p_cohort and user_id=v_user and attended=true),'[]'::jsonb),
 'certificate_approved',coalesce((select eligibility_approved from public.canopy_2027_certificate_reviews where cohort_key=p_cohort and user_id=v_user),false),
 'certificate',coalesce((select jsonb_build_object('title',title,'drive_url',drive_url,'issued_at',issued_at,'credential_code',public.canopy_27_my_credential(p_cohort)->>'code') from public.canopy_certificates where cohort_key=p_cohort and user_id=v_user and public.canopy_27_my_credential(p_cohort) ? 'code' order by issued_at desc limit 1),'null'::jsonb));
end
$function$
;
CREATE OR REPLACE FUNCTION public.canopy_27_admin_workspace(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin only'; end if;
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027') then raise exception 'Unsupported cohort'; end if;
 return jsonb_build_object(
 'graduation_requirements',(select jsonb_build_object(
 'lessons',coalesce((delivery_rules->>'certificate_required_lessons')::int,20),
 'approved_assignments',coalesce((delivery_rules->>'certificate_required_assignments')::int,5),
 'attendance',coalesce((delivery_rules->>'certificate_required_live_attendance')::int,5),
 'selection_code',true) from public.canopy_programme_cohorts where cohort_key=p_cohort),
 'members',coalesce((select jsonb_agg(jsonb_build_object('user_id',m.user_id,'status',m.status,'name',p.full_name,'country',p.country) order by p.full_name)
 from public.canopy_cohort_memberships m join public.canopy_profiles p on p.user_id=m.user_id where m.cohort_key=p_cohort),'[]'::jsonb),
 'submissions',coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'user_id',s.user_id,'name',p.full_name,'module_id',s.module_id,'response',s.response,'evidence_url',s.evidence_url,'speaker_url',s.speaker_url,'attempt',s.attempt,'revision_parts',s.revision_parts,'retained_marks',private.womate_asia_retained_marks(s.cohort_key,s.user_id,s.module_id,s.attempt),'status',s.status,'score',s.score,'feedback',s.feedback,'created_at',s.created_at) order by s.created_at desc)
 from public.canopy_2027_submissions s join public.canopy_profiles p on p.user_id=s.user_id where s.cohort_key=p_cohort),'[]'::jsonb),
 'progress',coalesce((select jsonb_agg(jsonb_build_object('user_id',m.user_id,'name',p.full_name,
 'lessons',(select count(*) from public.canopy_2027_lesson_progress l where l.cohort_key=m.cohort_key and l.user_id=m.user_id),
 'approved_assignments',(select count(distinct module_id) from public.canopy_2027_submissions s where s.cohort_key=m.cohort_key and s.user_id=m.user_id and s.status='approved'),
 'attendance',(select count(*) from public.canopy_cohort_live_attendance a where a.cohort_key=m.cohort_key and a.user_id=m.user_id and a.attended=true),
 'selection_code',private.canopy_27_has_selection_code(m.cohort_key,m.user_id),
 'approved_certificate',coalesce((select eligibility_approved from public.canopy_2027_certificate_reviews c where c.cohort_key=m.cohort_key and c.user_id=m.user_id),false),
 'credential_code',(select v.code from private.womate_2027_credentials v join public.canopy_certificates c on c.id=v.certificate_id where c.cohort_key=m.cohort_key and c.user_id=m.user_id limit 1),
 'certificate_url',(select drive_url from public.canopy_certificates c where c.cohort_key=m.cohort_key and c.user_id=m.user_id order by issued_at desc limit 1)) order by p.full_name)
 from public.canopy_cohort_memberships m join public.canopy_profiles p on p.user_id=m.user_id where m.cohort_key=p_cohort),'[]'::jsonb));
end
$function$
;
CREATE OR REPLACE FUNCTION public.womate_27_staff_records(p_cohort text, p_module text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE attend boolean; review boolean; message boolean;
BEGIN
 IF p_module IS NULL OR p_module NOT IN ('01','02','03','04','05') THEN RAISE EXCEPTION 'Invalid module'; END IF;
 attend:=coalesce(private.womate_27_staff_operate(p_cohort,p_module,'attendance'),false);
 review:=coalesce(private.womate_27_staff_operate(p_cohort,p_module,'review'),false);
 message:=coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false);
 IF NOT(attend OR review OR message) THEN RAISE EXCEPTION 'Access denied'; END IF;
 RETURN jsonb_build_object('can_attend',attend,'can_review',review,'can_message',message,
 'members',coalesce((SELECT jsonb_agg(jsonb_build_object('user_id',m.user_id,'name',p.full_name,'country',p.country,'attended',a.attended) ORDER BY p.full_name) FROM public.canopy_cohort_memberships m JOIN public.canopy_profiles p ON p.user_id=m.user_id LEFT JOIN public.canopy_cohort_live_attendance a ON a.cohort_key=m.cohort_key AND a.user_id=m.user_id AND a.module_id=p_module WHERE m.cohort_key=p_cohort AND m.status='active'),'[]'::jsonb),
 'submissions',CASE WHEN review THEN coalesce((SELECT jsonb_agg(jsonb_build_object('id',s.id,'name',p.full_name,'response',s.response,'evidence_url',s.evidence_url,'speaker_url',s.speaker_url,'attempt',s.attempt,'revision_parts',s.revision_parts,'retained_marks',private.womate_asia_retained_marks(s.cohort_key,s.user_id,s.module_id,s.attempt)) ORDER BY s.created_at) FROM public.canopy_2027_submissions s JOIN public.canopy_profiles p ON p.user_id=s.user_id JOIN public.canopy_cohort_memberships m ON m.cohort_key=s.cohort_key AND m.user_id=s.user_id AND m.status='active' WHERE s.cohort_key=p_cohort AND s.module_id=p_module AND s.status='submitted'),'[]'::jsonb) ELSE '[]'::jsonb END);
END $function$
;
DO $$ BEGIN IF EXISTS(SELECT 1 FROM public.canopy_2027_submissions WHERE cohort_key='she-leads-asia-c1-2027') THEN RAISE EXCEPTION 'Unexpected existing Asia submissions; migration halted for review'; END IF; IF private.womate_asia_retained_marks('she-leads-climate-c3-2027',NULL,'01',2)<>'{}'::jsonb THEN RAISE EXCEPTION 'Cohort isolation failed'; END IF; IF has_function_privilege('anon','private.womate_asia_retained_marks(text,uuid,text,integer)','EXECUTE') OR has_function_privilege('authenticated','private.womate_asia_retained_marks(text,uuid,text,integer)','EXECUTE') THEN RAISE EXCEPTION 'Internal helper permission failure'; END IF; END $$;
