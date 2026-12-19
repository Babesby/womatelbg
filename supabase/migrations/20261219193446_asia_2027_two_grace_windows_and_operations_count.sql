CREATE OR REPLACE FUNCTION private.womate_asia_assignment_window_open(p_rules jsonb,p_module text,p_at timestamptz)
RETURNS boolean LANGUAGE sql STABLE SET search_path TO '' AS $$
 SELECT COALESCE(p_at <= NULLIF(p_rules->'assignment_due_dates'->>p_module,'')::timestamptz,false)
 OR EXISTS(SELECT 1 FROM pg_catalog.jsonb_array_elements(COALESCE(p_rules->'assignment_grace_windows','[]'::jsonb)) w
 WHERE (w->'modules') ? p_module AND p_at >= (w->>'starts_at')::timestamptz AND p_at < (w->>'ends_at')::timestamptz)
$$;
REVOKE ALL ON FUNCTION private.womate_asia_assignment_window_open(jsonb,text,timestamptz) FROM PUBLIC, anon, authenticated;

UPDATE public.canopy_programme_cohorts
SET delivery_rules=jsonb_set(jsonb_set(delivery_rules,'{assignment_grace_windows}','[{"starts_at":"2027-03-30T00:00:00Z","ends_at":"2027-03-31T00:00:00Z","modules":["01","02"]},{"starts_at":"2027-04-13T00:00:00Z","ends_at":"2027-04-14T00:00:00Z","modules":["01","02","03","04","05"]}]'::jsonb,true),'{assignment_grace_dates}','{"01":"2027-04-14T00:00:00Z","02":"2027-04-14T00:00:00Z","03":"2027-04-14T00:00:00Z","04":"2027-04-14T00:00:00Z","05":"2027-04-14T00:00:00Z"}'::jsonb,true)
WHERE cohort_key='she-leads-asia-c1-2027' AND cohort_year=2027;

CREATE OR REPLACE FUNCTION private.womate_asia_assignment_write_check(p_user uuid, p_cohort text, p_module text, p_submission boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$

declare

 v_rules jsonb;

 v_due timestamptz;

 v_grace timestamptz;

 v_speaker timestamptz;

 v_attempts integer;

 v_status text;

begin

 -- Deliberately isolate this safeguard
 -- to Asia Cohort 1, 2027.

 if p_cohort is distinct from
    'she-leads-asia-c1-2027' then

  raise exception
   'Unsupported academic safeguard cohort';

 end if;

 if auth.uid() is null
    or p_user is distinct from auth.uid() then

  raise exception
   'Assignment ownership required';

 end if;

 if not coalesce(
  public.canopy_27_member(
   p_cohort,
   p_user
  ),
  false
 ) then

  raise exception
   'Active cohort membership required';

 end if;

 if p_module is null
    or p_module !~ '^0[1-5]$' then

  raise exception
   'Invalid module';

 end if;

 if not coalesce(
  private.canopy_27_module_open(
   p_cohort,
   p_module
  ),
  false
 ) then

  raise exception
   'This module is not yet open';

 end if;

 select c.delivery_rules

 into v_rules

 from public.canopy_programme_cohorts c

 where c.cohort_key=p_cohort
   and c.cohort_year=2027;

 if v_rules is null then

  raise exception
   'Academic schedule unavailable';

 end if;

 v_due:=nullif(
  v_rules->'assignment_due_dates'->>p_module,
  ''
 )::timestamptz;

 v_grace:=nullif(
  v_rules->'assignment_grace_dates'->>p_module,
  ''
 )::timestamptz;

 v_speaker:=nullif(
  v_rules->'speaker_unlock_dates'->>p_module,
  ''
 )::timestamptz;

 if v_due is null then

  raise exception
   'Assignment deadline has not been published';

 end if;

 -- Match the existing submission lock key
 -- to serialize concurrent assignment operations.

 perform pg_catalog.pg_advisory_xact_lock(
  pg_catalog.hashtextextended(
   p_user::text||p_cohort||p_module,
   0
  )
 );

 if (coalesce(p_submission,false) and not private.womate_asia_assignment_window_open(v_rules,p_module,clock_timestamp()))
    or (not coalesce(p_submission,false) and clock_timestamp()>=coalesce(v_grace,v_due+interval '1 microsecond')) then

  raise exception
   'Assignment submission is closed outside the scheduled grace windows';

 end if;

 -- Learners can prepare paragraph and practical
 -- work before the speaker challenge opens.
 --
 -- Actual submission still requires speaker
 -- challenge availability.

 if coalesce(p_submission,false) then

  if v_speaker is null
     or clock_timestamp()<v_speaker then

   raise exception
    'Speaker challenge is not open yet';

  end if;

 end if;

 -- Count attempts and identify the latest
 -- reviewed submission.

 select count(*)::integer

 into v_attempts

 from public.canopy_2027_submissions s

 where s.user_id=p_user
   and s.cohort_key=p_cohort
   and s.module_id=p_module;

 select s.status

 into v_status

 from public.canopy_2027_submissions s

 where s.user_id=p_user
   and s.cohort_key=p_cohort
   and s.module_id=p_module

 order by s.attempt desc

 limit 1;

 if exists(

  select 1

  from public.canopy_2027_submissions s

  where s.user_id=p_user
    and s.cohort_key=p_cohort
    and s.module_id=p_module
    and s.status='approved'

 ) then

  raise exception
   'This assignment has already been approved';

 end if;

 if v_status='submitted' then

  raise exception
   'Your assignment is awaiting WOMATE review';

 end if;

 if v_status='rejected' then

  raise exception
   'This assignment has been finally rejected';

 end if;

 if v_attempts>=3 then

  raise exception
   'Maximum of three assignment attempts reached';

 end if;

 if v_attempts>0
    and v_status is distinct from
        'needs_revision' then

  raise exception
   'The assignment is not available for revision';

 end if;

end;

$function$;

CREATE OR REPLACE FUNCTION public.canopy_27_submit_assignment_v2(p_cohort text, p_module text, p_response text, p_evidence text, p_speaker text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare attempts integer; next_id uuid; v_rules jsonb; v_speaker_at timestamptz; v_due_at timestamptz;
begin
 if auth.uid() is null or not coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) then raise exception 'Cohort membership required'; end if;
 if p_module is null or p_module !~ '^0[1-5]$' then raise exception 'Invalid module'; end if;
 if not coalesce(private.canopy_27_module_open(p_cohort,p_module),false) then raise exception 'This module is not yet open'; end if;
 select delivery_rules into v_rules from public.canopy_programme_cohorts
 where cohort_key=p_cohort and cohort_year=2027;
 if v_rules is null then raise exception 'Unknown 2027 cohort'; end if;
 -- Mirrors Cohort 2's published three-part workflow, not invented session timing.
 if nullif(v_rules->'speaker_unlock_dates'->>p_module,'') is null or
    nullif(v_rules->'assignment_due_dates'->>p_module,'') is null then
    raise exception 'The speaker challenge and submission deadline have not been published for this week';
 end if;
 v_speaker_at:=(v_rules->'speaker_unlock_dates'->>p_module)::timestamptz;
 v_due_at:=(v_rules->'assignment_due_dates'->>p_module)::timestamptz;
 if now()<v_speaker_at then raise exception 'Speaker challenge is not open yet'; end if;
 if p_cohort='she-leads-asia-c1-2027' then
   if not private.womate_asia_assignment_window_open(v_rules,p_module,clock_timestamp()) then raise exception 'Assignment submission is closed outside the scheduled grace windows'; end if;
 elsif now()>coalesce(nullif(v_rules->'assignment_grace_dates'->>p_module,'')::timestamptz,v_due_at) then raise exception 'The submission deadline and any approved grace period have passed'; end if;
 if p_response is null or cardinality(regexp_split_to_array(btrim(p_response),'[[:space:]]+'))<80 or length(p_response)>10000 then raise exception 'The paragraph requires at least 80 words (maximum 10000 characters)'; end if;
 if p_evidence is null or btrim(p_evidence) !~* '^https://[^[:space:]]+$' or length(p_evidence)>1000 then
   raise exception 'Provide a viewable HTTPS link to your practical evidence';
 end if;
 if p_speaker is null or btrim(p_speaker) !~* '^https://[^[:space:]]+$' or length(p_speaker)>1000 then
   raise exception 'Provide a valid HTTPS link for your speaker challenge evidence';
 end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text||p_cohort||p_module,0));
 if exists(select 1 from public.canopy_2027_submissions
   where user_id=auth.uid() and cohort_key=p_cohort and module_id=p_module and status='approved') then
   raise exception 'This module has already been approved';
 end if;
 if exists(select 1 from public.canopy_2027_submissions
   where user_id=auth.uid() and cohort_key=p_cohort and module_id=p_module and status='submitted') then
   raise exception 'Your latest response is awaiting WOMATE review';
 end if;
 select count(*) into attempts from public.canopy_2027_submissions
 where user_id=auth.uid() and cohort_key=p_cohort and module_id=p_module;
 if attempts>=3 then raise exception 'Maximum of three assignment attempts reached; contact WOMATE'; end if;
 insert into public.canopy_2027_submissions(cohort_key,user_id,module_id,response,evidence_url,speaker_url,attempt)
 values(p_cohort,auth.uid(),p_module,btrim(p_response),btrim(p_evidence),btrim(p_speaker),attempts+1)
 returning id into next_id;
 return next_id;
end $function$;

CREATE OR REPLACE FUNCTION public.canopy_27_module_schedule(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare rules jsonb;
begin
 if auth.uid() is null or (not public.canopy_is_womate_admin(auth.uid()) and not public.canopy_27_member(p_cohort,auth.uid()) and not coalesce(private.womate_27_staff_can(p_cohort,null,'read'),false) and not (p_cohort in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') and public.canopy_graduation_2026_tester_account(auth.uid()))) then raise exception 'Cohort membership or WOMATE admin access required'; end if;
 select delivery_rules into rules from public.canopy_programme_cohorts where cohort_key=p_cohort and cohort_year=2027;
 if rules is null then raise exception 'Not a 2027 cohort'; end if;
 return jsonb_build_object('programme_open_date',rules->>'programme_open_date','graduation_date',rules->>'graduation_date','module_release_dates',coalesce(rules->'module_release_dates','{}'::jsonb),'live_sessions',coalesce(rules->'live_sessions','{}'::jsonb),'speaker_unlock_dates',coalesce(rules->'speaker_unlock_dates','{}'::jsonb),'assignment_due_dates',coalesce(rules->'assignment_due_dates','{}'::jsonb),'assignment_grace_dates',coalesce(rules->'assignment_grace_dates','{}'::jsonb),'assignment_grace_windows',coalesce(rules->'assignment_grace_windows','[]'::jsonb));
end $function$;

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
   'assignment_grace_windows',coalesce(c.delivery_rules->'assignment_grace_windows','[]'::jsonb),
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
$function$;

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
 'open_actions',(select count(*) from public.canopy_manager_actions a where a.cohort_key=p_cohort and a.status='open'),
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
$function$;

CREATE OR REPLACE FUNCTION public.canopy_27_admin_publish_module_schedule(p_cohort text, p_module text, p_live timestamp with time zone, p_speaker_unlock timestamp with time zone, p_due timestamp with time zone, p_speaker_name text, p_speaker_role text, p_live_url text, p_poster text DEFAULT NULL::text, p_grace timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare rules jsonb; release_at date; graduation date;
begin
 if not coalesce(private.womate_27_staff_can(p_cohort,p_module,'publish'),false) then raise exception 'Cohort schedule permission required'; end if;
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027')
 or p_module not in ('01','02','03','04','05') then raise exception 'Unsupported cohort or module'; end if;
 select delivery_rules into rules from public.canopy_programme_cohorts where cohort_key=p_cohort and cohort_year=2027 for update;
 if rules is null then raise exception 'Cohort not configured'; end if;
 release_at:=nullif(rules->'module_release_dates'->>p_module,'')::date;
 graduation:=nullif(rules->>'graduation_date','')::date;
 if release_at is null or graduation is null then raise exception 'Module schedule is not configured'; end if;
 if p_live is null or p_speaker_unlock is null or p_due is null
 or p_live::date<release_at or p_due<p_speaker_unlock or p_speaker_unlock<p_live
 or p_due::date>graduation+interval '7 days'
 or (p_grace is not null and (p_grace<p_due or p_grace::date>graduation+interval '14 days')) then
   raise exception 'Live session, speaker release, deadline or optional grace is inconsistent with published module dates'; end if;
 if length(btrim(coalesce(p_speaker_name,''))) not between 2 and 160 or
 length(btrim(coalesce(p_speaker_role,'')))>240 then raise exception 'Speaker name is required'; end if;
 if p_live_url is null or p_live_url !~* '^https://[^[:space:]]+$' or length(p_live_url)>1000 then raise exception 'Provide an HTTPS live-session URL'; end if;
 if nullif(p_poster,'') is not null and (p_poster !~* '^https://[^[:space:]]+$' or length(p_poster)>1000) then raise exception 'Speaker artwork must be an HTTPS image URL'; end if;
 rules:=jsonb_set(rules,array['live_sessions',p_module],
 jsonb_build_object('module_id',p_module,'starts_at',to_char(p_live at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"'),
 'speaker_name',btrim(p_speaker_name),'speaker_role',btrim(coalesce(p_speaker_role,'')),
 'url',btrim(p_live_url),'poster',nullif(btrim(coalesce(p_poster,'')),'')),true);
 rules:=jsonb_set(rules,array['speaker_unlock_dates',p_module],to_jsonb(to_char(p_speaker_unlock at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"')),true);
 rules:=jsonb_set(rules,array['assignment_due_dates',p_module],to_jsonb(to_char(p_due at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"')),true);
 if p_cohort='she-leads-asia-c1-2027' then
   -- The two approved 24-hour windows are cohort policy, not editable per module.
   if p_due >= (case when p_module in ('01','02','03') then '2027-03-30T00:00:00Z' else '2027-04-13T00:00:00Z' end)::timestamptz then
     raise exception 'The deadline must precede the corresponding cohort grace window';
   end if;
 elsif p_grace is not null then
   rules:=jsonb_set(rules,array['assignment_grace_dates',p_module],to_jsonb(to_char(p_grace at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"')),true);
 else
   rules:=rules #- array['assignment_grace_dates',p_module];
 end if;
 update public.canopy_programme_cohorts set delivery_rules=rules where cohort_key=p_cohort;
 return true;
end $function$;
