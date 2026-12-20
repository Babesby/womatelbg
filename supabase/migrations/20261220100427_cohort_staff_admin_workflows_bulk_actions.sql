-- Scope staff workflow reads and operations to active 2027 PM/DPM assignments.
CREATE OR REPLACE FUNCTION public.canopy_27_staff_workflows(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private'
AS $function$
begin
 if not coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false) then raise exception 'Cohort manager permission required'; end if;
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
 from public.canopy_2027_submissions s join public.canopy_profiles p on p.user_id=s.user_id where s.cohort_key=p_cohort),'[]'::jsonb));
end
$function$;

CREATE OR REPLACE FUNCTION public.canopy_admin_cohort_attendance(p_cohort_key text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
  if auth.uid() is null or (not public.canopy_is_womate_admin(auth.uid()) and not coalesce(private.womate_27_staff_operate(p_cohort_key,null,'message'),false)) then
    raise exception 'WOMATE Admin access required.';
  end if;

  return jsonb_build_object(
    'learners',coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'user_id',p.user_id,
          'full_name',coalesce(p.full_name,'Learner'),
          'country',p.country,'status',cm.status
        )
        order by p.full_name
      )
      from public.canopy_cohort_memberships cm
      join public.canopy_profiles p on p.user_id=cm.user_id and p.role='learner'
      where cm.cohort_key=p_cohort_key
        and cm.status not in ('inactive')
    ),'[]'::jsonb),
    'attendance',coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'user_id',a.user_id,
          'module_id',a.module_id,
          'attended',a.attended,
          'marked_at',a.marked_at
        )
      )
      from public.canopy_cohort_live_attendance a
      where a.cohort_key=p_cohort_key
    ),'[]'::jsonb)
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.canopy_27_support_view(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare admin boolean:=coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false);
begin
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027') then raise exception 'Unsupported cohort'; end if;
 if not admin and not private.canopy_27_mission_member(p_cohort,auth.uid()) then
   raise exception 'You do not belong to this cohort'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object(
 'id',a.id,'learner_id',a.learner_id,'learner_name',p.full_name,
 'subject',a.subject,'message',a.message,'action_type',a.action_type,
 'status',a.status,'created_at',a.created_at,'response_message',a.response_message,
 'responded_at',a.responded_at) order by a.created_at desc)
 from public.canopy_manager_actions a
 left join public.canopy_profiles p on p.user_id=a.learner_id
 where a.cohort_key=p_cohort and (admin or a.learner_id=auth.uid())),'[]'::jsonb);
end $function$;

CREATE OR REPLACE FUNCTION public.canopy_27_admin_reply_complaint(p_cohort text, p_id uuid, p_reply text, p_resolved boolean)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare recipient uuid;
begin
 if not coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false) then raise exception 'WOMATE admin only'; end if;
 if length(btrim(coalesce(p_reply,''))) not between 15 and 3000 then raise exception 'A meaningful response is required'; end if;
 update public.canopy_manager_actions
 set response_message=btrim(p_reply),responded_by=auth.uid(),responded_at=now(),
 status=case when p_resolved then 'resolved' else 'open' end,
 resolved_at=case when p_resolved then now() else null end
 where id=p_id and cohort_key=p_cohort and action_type='complaint' returning learner_id into recipient;
 if recipient is null then raise exception 'Complaint not found for selected cohort'; end if;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint)
 values(recipient,'complaint_response',
 'WOMATE has responded to your support request',btrim(p_reply),'/canopy/help',
 '2027-complaint-reply:'||p_id::text)
 on conflict(fingerprint) do update set body=excluded.body,read_at=null,cleared_at=null;
 return true;
end $function$;

CREATE OR REPLACE FUNCTION public.canopy_27_mission_publish(p_cohort text, p_deadline timestamp with time zone)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
begin
 if not coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false) then raise exception 'Admin only'; end if;
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027')
 or p_deadline<=now()+interval '24 hours' then raise exception 'Select a 2027 cohort and a future deadline'; end if;
 if p_cohort='she-leads-asia-c1-2027' and p_deadline is distinct from '2027-04-14T00:00:00Z'::timestamptz then raise exception 'Asia Mission final deadline is 14 April 2027, 00:00 UTC'; end if;
 update public.canopy_programme_cohorts
 set delivery_rules=jsonb_set(coalesce(delivery_rules,'{}'::jsonb),'{mission_deadline}',to_jsonb(to_char(p_deadline at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS"Z"')),true)
 where cohort_key=p_cohort and cohort_year=2027;
 return found;
end $function$;

CREATE OR REPLACE FUNCTION public.canopy_27_mission_form_teams(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare deadline timestamptz; g_id uuid; bucket uuid[]:=array[]::uuid[]; names text[]:=array[]::text[];
 c record; formed int:=0; seat int;
begin
 if not coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false) then raise exception 'Admin only'; end if;
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027') then raise exception 'Unsupported cohort'; end if;
 select nullif(delivery_rules->>'mission_deadline','')::timestamptz into deadline from public.canopy_programme_cohorts where cohort_key=p_cohort;
 if deadline is null or deadline<=now() then raise exception 'Publish a future Mission deadline first'; end if;
 if p_cohort='she-leads-asia-c1-2027' then return private.asia_mission_match(); end if;
 perform pg_advisory_xact_lock(hashtextextended(p_cohort||':mission-formation',0));
 for c in select m.user_id,coalesce(nullif(p.country,''),'Not recorded') country
 from public.canopy_cohort_memberships m join public.canopy_profiles p on p.user_id=m.user_id
 where m.cohort_key=p_cohort and m.status='active'
 and private.canopy_27_mission_eligible(p_cohort,m.user_id)
 and not exists(select 1 from public.canopy_mission_group_members x
 join public.canopy_mission_groups g on g.id=x.group_id
 where x.user_id=m.user_id and g.cohort_key=p_cohort and x.invitation_status in ('invited','accepted'))
 order by md5(m.user_id::text||p_cohort)
 loop
  bucket:=array_append(bucket,c.user_id);
  names:=array_append(names,c.country);
  if cardinality(bucket)=5 then
   insert into public.canopy_mission_groups(cohort_key,deadline_at,name,status)
   values(p_cohort,deadline,'Cross-country climate mission','inviting') returning id into g_id;
   for seat in 1..5 loop
    insert into public.canopy_mission_group_members(group_id,user_id,country,seat_no,mission_no,invitation_status)
    values(g_id,bucket[seat],names[seat],seat,seat,'invited');
    insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint)
    values(bucket[seat],'mission_invite','Your 2027 WOMATE Mission invitation',
    'Your cross-country Mission team invitation is ready. Open Canopy to respond.','/canopy/opportunities',
    'mission-2027-invite:'||g_id||':'||bucket[seat]) on conflict(fingerprint) do nothing;
   end loop;
   formed:=formed+1;bucket:=array[]::uuid[];names:=array[]::text[];
  end if;
 end loop;
 return jsonb_build_object('teams_formed',formed,'awaiting_team_assignment',cardinality(bucket));
end $function$;

CREATE OR REPLACE FUNCTION public.canopy_admin_cohort_mission_groups(p_cohort_key text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
  if auth.uid() is null or (not public.canopy_is_womate_admin(auth.uid()) and not coalesce(private.womate_27_staff_operate(p_cohort_key,null,'message'),false)) then raise exception 'Programme Manager access required.'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
    'id',g.id,'name',g.name,'mission_choice',g.mission_choice,'custom_brief',g.custom_brief,'status',g.status,
    'deadline_at',g.deadline_at,'evidence_folder_url',g.evidence_folder_url,'submitted_at',g.submitted_at,
    'verified_at',g.verified_at,'verification_remark',g.verification_remark,
    'members',(select coalesce(jsonb_agg(jsonb_build_object(
      'user_id',m.user_id,'name',coalesce(p.full_name,'Learner'),'country',m.country,
      'mission_no',m.mission_no,'status',m.invitation_status
    ) order by m.seat_no),'[]'::jsonb)
      from public.canopy_mission_group_members m
      left join public.canopy_profiles p on p.user_id=m.user_id
      where m.group_id=g.id and m.invitation_status<>'replaced'),
    'reports',(select coalesce(jsonb_agg(jsonb_build_object(
      'review',(select jsonb_build_object('decision',v.decision,'reason',v.reason,'reviewed_at',v.reviewed_at) from public.canopy_mission_contribution_reviews v where v.group_id=r.group_id and v.user_id=r.user_id),
      'id',r.id,'user_id',r.user_id,'mission_no',r.mission_no,'name',coalesce(p.full_name,'Learner'),
      'country',coalesce(p.country,''),'summary',r.summary,'proof_url',r.proof_url,
      'submitted_at',r.submitted_at,'updated_at',r.updated_at
    ) order by r.submitted_at desc),'[]'::jsonb)
      from public.canopy_mission_reports r
      left join public.canopy_profiles p on p.user_id=r.user_id
      where r.group_id=g.id),
    'completions',(select coalesce(jsonb_agg(to_jsonb(c) order by c.approved_at desc nulls last),'[]'::jsonb)
      from public.canopy_mission_completions c where c.group_id=g.id)
  ) order by
    case g.status when 'submitted' then 0 when 'active' then 1 when 'inviting' then 2 when 'verified' then 3 else 4 end,
    coalesce(g.submitted_at,g.updated_at,g.created_at) desc
  ) from public.canopy_mission_groups g where g.cohort_key=p_cohort_key),'[]'::jsonb);
end;
$function$;

CREATE OR REPLACE FUNCTION public.canopy_admin_cohort_mission_stats(p_cohort_key text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
  if auth.uid() is null or (not public.canopy_is_womate_admin(auth.uid()) and not coalesce(private.womate_27_staff_operate(p_cohort_key,null,'message'),false)) then
    raise exception 'WOMATE Admin access required.';
  end if;

  return jsonb_build_object(
    'eligible',(
      select count(*) from public.canopy_cohort_memberships cm
      where cm.cohort_key=p_cohort_key
        and cm.status not in ('inactive','withdrawn')
        and (case when p_cohort_key in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then private.canopy_27_mission_eligible(p_cohort_key,cm.user_id) else public.canopy_module1_mission_eligible(cm.user_id) end)
    ),
    'groups_formed',(select count(*) from public.canopy_mission_groups where cohort_key=p_cohort_key),
    'invited',(
      select count(*) from public.canopy_mission_group_members m
      join public.canopy_mission_groups g on g.id=m.group_id
      where g.cohort_key=p_cohort_key and m.invitation_status='invited'
    ),
    'accepted',(
      select count(*) from public.canopy_mission_group_members m
      join public.canopy_mission_groups g on g.id=m.group_id
      where g.cohort_key=p_cohort_key and m.invitation_status='accepted'
    ),
    'submitted',(select count(*) from public.canopy_mission_groups where cohort_key=p_cohort_key and status='submitted'),
    'verified',(select count(*) from public.canopy_mission_groups where cohort_key=p_cohort_key and status='verified'),
    'updated_at',now()
  );
end;
$function$;

CREATE OR REPLACE FUNCTION private.womate_can_review_mission_group(p_group uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=''
AS $$ SELECT auth.uid() IS NOT NULL AND EXISTS (SELECT 1 FROM public.canopy_mission_groups g WHERE g.id=p_group AND (CASE WHEN g.cohort_key IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') THEN coalesce(private.womate_27_staff_operate(g.cohort_key,null,'message'),false) ELSE public.canopy_is_manager(auth.uid()) END)) $$;

CREATE OR REPLACE FUNCTION public.canopy_admin_review_mission_group(p_group uuid, p_decision text, p_remark text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare decision text:=lower(coalesce(p_decision,''));
begin
  if not coalesce(private.womate_can_review_mission_group(p_group),false) then raise exception 'Programme Manager access required.'; end if;
  if decision not in('verified','revision_required') then raise exception 'Decision must be verified or revision_required.'; end if;
  if decision='verified' then
    update public.canopy_mission_groups set status='verified',verified_at=now(),verified_by=auth.uid(),verification_remark=nullif(trim(p_remark),''),updated_at=now() where id=p_group and status='submitted';
  else
    update public.canopy_mission_groups set status='active',verified_at=null,verified_by=auth.uid(),verification_remark=nullif(trim(p_remark),''),updated_at=now() where id=p_group and status='submitted';
  end if;
  insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint)
  select m.user_id,'mission_review',
    case when decision='verified' then 'Your team Mission evidence is WOMATE verified' else 'Your Mission team needs one more update' end,
    case when decision='verified'
      then 'WOMATE verified your team''s final Mission evidence. Individual Mission Completed recognition is awarded separately after WOMATE reviews each contributor''s individual report.'
      else 'WOMATE reviewed your group Mission and requested an update. Open your private Mission group to review the note and resubmit.'
    end || case when nullif(trim(p_remark),'') is not null then ' Note: '||trim(p_remark) else '' end,
    '/canopy/opportunities',
    'mission-review-v2:'||p_group::text||':'||m.user_id::text||':'||decision
  from public.canopy_mission_group_members m
  where m.group_id=p_group and m.invitation_status='accepted'
  on conflict(fingerprint) do update set body=excluded.body,title=excluded.title,link=excluded.link,read_at=null;
  return case when (select cohort_key from public.canopy_mission_groups where id=p_group) in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then public.canopy_admin_cohort_mission_groups((select cohort_key from public.canopy_mission_groups where id=p_group)) else public.canopy_admin_mission_groups() end;
end;
$function$;

CREATE OR REPLACE FUNCTION public.canopy_admin_review_mission_contributor(p_group uuid, p_user uuid, p_decision text, p_remark text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  decision text:=lower(trim(coalesce(p_decision,'')));
  report_row public.canopy_mission_reports%rowtype;
begin
  if not coalesce(private.womate_can_review_mission_group(p_group),false) then raise exception 'Programme Manager access required.'; end if;
  if decision not in('completed','revoked') then raise exception 'Decision must be completed or revoked.'; end if;
  if not exists(select 1 from public.canopy_mission_group_members m where m.group_id=p_group and m.user_id=p_user and m.invitation_status='accepted')
    then raise exception 'This learner is not an accepted member of this Mission team.'; end if;

  select * into report_row from public.canopy_mission_reports
  where group_id=p_group and user_id=p_user
  order by updated_at desc,submitted_at desc limit 1;

  if decision='completed' and report_row.id is null then
    raise exception 'Review the learner''s individual Mission report before awarding Mission Completed.';
  end if;

  insert into public.canopy_mission_completions(group_id,user_id,report_id,status,remark,approved_by,approved_at,updated_at)
  values(p_group,p_user,report_row.id,decision,nullif(trim(coalesce(p_remark,'')),''),auth.uid(),case when decision='completed' then now() else null end,now())
  on conflict(group_id,user_id) do update
  set report_id=excluded.report_id,status=excluded.status,remark=excluded.remark,approved_by=excluded.approved_by,
      approved_at=excluded.approved_at,updated_at=now();

  insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint)
  values(
    p_user,
    'mission_completion',
    case when decision='completed' then 'Mission Completed · WOMATE verified' else 'Your Mission completion record was updated' end,
    case when decision='completed'
      then 'WOMATE reviewed your individual Mission contribution and approved it as Mission Completed. Your Impact Profile now carries the WOMATE-verified Mission Completed recognition. This recognition can be used as a priority signal for WOMATE opportunities and funding calls that require verified Mission experience.'
      else 'WOMATE updated your Mission completion record. The Mission Completed recognition is no longer active on your Impact Profile.'
    end || case when nullif(trim(coalesce(p_remark,'')),'') is not null then ' Note: '||trim(p_remark) else '' end,
    '/canopy/portfolio',
    'mission-contributor-review:'||p_group::text||':'||p_user::text||':'||decision
  )
  on conflict(fingerprint) do update
  set title=excluded.title,body=excluded.body,link=excluded.link,type=excluded.type,read_at=null;

  return case when (select cohort_key from public.canopy_mission_groups where id=p_group) in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then public.canopy_admin_cohort_mission_groups((select cohort_key from public.canopy_mission_groups where id=p_group)) else public.canopy_admin_mission_groups() end;
end;
$function$;

CREATE OR REPLACE FUNCTION public.canopy_admin_review_mission_contribution_v2(p_group uuid, p_user uuid, p_decision text, p_remark text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  v_decision text := lower(trim(coalesce(p_decision,'')));
  v_remark text := nullif(trim(coalesce(p_remark,'')),'');
  v_proof text;
  v_report uuid;
begin
 if not coalesce(private.womate_can_review_mission_group(p_group),false) then raise exception 'Manager access required'; end if;
 if v_decision not in ('approved','revision_required','rejected') then raise exception 'Unsupported decision'; end if;
 if v_decision <> 'approved' and length(coalesce(v_remark,'')) < 12 then raise exception 'Explain the revision or rejection (12+ characters)'; end if;
 select id,proof_url into v_report,v_proof from public.canopy_mission_reports
 where group_id=p_group and user_id=p_user order by submitted_at desc limit 1;
 if v_report is null then raise exception 'An individual report is required'; end if;
 if v_decision='approved' and (v_proof is null or length(trim(v_proof)) < 12) then raise exception 'The individual report needs its own evidence link before approval'; end if;
 if v_decision='approved' then
   perform public.canopy_admin_review_mission_contributor(p_group,p_user,'completed',v_remark);
 else
   if exists(select 1 from public.canopy_mission_completions where group_id=p_group and user_id=p_user and status='completed') then
     perform public.canopy_admin_review_mission_contributor(p_group,p_user,'revoked',v_remark);
   end if;
 end if;
 insert into public.canopy_mission_contribution_reviews(group_id,user_id,decision,reason,reviewer_id,reviewed_at)
 values(p_group,p_user,v_decision,v_remark,auth.uid(),now())
 on conflict(group_id,user_id) do update set decision=excluded.decision,reason=excluded.reason,reviewer_id=excluded.reviewer_id,reviewed_at=now();
 if v_decision <> 'approved' then
   insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint)
   values(p_user,'mission_review',
      case when v_decision='revision_required' then 'Mission contribution: revision requested' else 'Mission contribution: review not approved' end,
      coalesce(v_remark,'Please review your contribution.'),'/canopy/opportunities',
      'mission-review-v2:'||p_group||':'||p_user||':'||extract(epoch from now())::bigint);
 end if;
 return jsonb_build_object('decision',v_decision,'group_id',p_group,'user_id',p_user,'reviewed_at',now());
end $function$;

CREATE OR REPLACE FUNCTION public.canopy_admin_mission_groups()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
  if not public.canopy_is_manager(auth.uid()) then raise exception 'Programme Manager access required.'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
    'id',g.id,'name',g.name,'mission_choice',g.mission_choice,'custom_brief',g.custom_brief,'status',g.status,
    'deadline_at',g.deadline_at,'evidence_folder_url',g.evidence_folder_url,'submitted_at',g.submitted_at,
    'verified_at',g.verified_at,'verification_remark',g.verification_remark,
    'members',(select coalesce(jsonb_agg(jsonb_build_object(
      'user_id',m.user_id,'name',coalesce(p.full_name,'Learner'),'country',m.country,
      'mission_no',m.mission_no,'status',m.invitation_status
    ) order by m.seat_no),'[]'::jsonb)
      from public.canopy_mission_group_members m
      left join public.canopy_profiles p on p.user_id=m.user_id
      where m.group_id=g.id and m.invitation_status<>'replaced'),
    'reports',(select coalesce(jsonb_agg(jsonb_build_object(
      'review',(select jsonb_build_object('decision',v.decision,'reason',v.reason,'reviewed_at',v.reviewed_at) from public.canopy_mission_contribution_reviews v where v.group_id=r.group_id and v.user_id=r.user_id),
      'id',r.id,'user_id',r.user_id,'mission_no',r.mission_no,'name',coalesce(p.full_name,'Learner'),
      'country',coalesce(p.country,''),'summary',r.summary,'proof_url',r.proof_url,
      'submitted_at',r.submitted_at,'updated_at',r.updated_at
    ) order by r.submitted_at desc),'[]'::jsonb)
      from public.canopy_mission_reports r
      left join public.canopy_profiles p on p.user_id=r.user_id
      where r.group_id=g.id),
    'completions',(select coalesce(jsonb_agg(to_jsonb(c) order by c.approved_at desc nulls last),'[]'::jsonb)
      from public.canopy_mission_completions c where c.group_id=g.id)
  ) order by
    case g.status when 'submitted' then 0 when 'active' then 1 when 'inviting' then 2 when 'verified' then 3 else 4 end,
    coalesce(g.submitted_at,g.updated_at,g.created_at) desc
  ) from public.canopy_mission_groups g where public.canopy_is_womate_admin(auth.uid()) or g.cohort_key not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027')),'[]'::jsonb);
end;
$function$;

CREATE OR REPLACE FUNCTION public.canopy_27_bulk_staff_message(p_cohort text,p_users uuid[],p_kind text,p_subject text,p_message text)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE v_user uuid; v_count integer:=0;
BEGIN
 IF NOT coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false) THEN RAISE EXCEPTION 'Cohort manager permission required'; END IF;
 IF cardinality(p_users) IS NULL OR cardinality(p_users) NOT BETWEEN 1 AND 2000 THEN RAISE EXCEPTION 'Select 1–2000 learners'; END IF;
 IF EXISTS (SELECT 1 FROM unnest(p_users) x WHERE NOT EXISTS (SELECT 1 FROM public.canopy_cohort_memberships m WHERE m.cohort_key=p_cohort AND m.user_id=x AND m.status='active')) THEN RAISE EXCEPTION 'All recipients must be active learners in the selected cohort'; END IF;
 FOR v_user IN SELECT DISTINCT unnest(p_users) LOOP
  PERFORM public.canopy_27_admin_send_action(p_cohort,v_user,p_kind,p_subject,p_message);
  v_count:=v_count+1;
 END LOOP;
 RETURN v_count;
END $$;

CREATE OR REPLACE FUNCTION public.canopy_27_bulk_staff_attendance(p_cohort text,p_users uuid[],p_module text,p_attended boolean)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE v_user uuid; v_count integer:=0;
BEGIN
 IF NOT coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false) THEN RAISE EXCEPTION 'Cohort manager permission required'; END IF;
 IF cardinality(p_users) IS NULL OR cardinality(p_users) NOT BETWEEN 1 AND 2000 OR p_module IS NULL OR p_module NOT IN ('01','02','03','04','05') OR p_attended IS NULL THEN RAISE EXCEPTION 'Select learners, module and attendance status'; END IF;
 IF EXISTS (SELECT 1 FROM unnest(p_users) x WHERE NOT EXISTS (SELECT 1 FROM public.canopy_cohort_memberships m WHERE m.cohort_key=p_cohort AND m.user_id=x AND m.status='active')) THEN RAISE EXCEPTION 'All selected learners must be active in the cohort'; END IF;
 FOR v_user IN SELECT DISTINCT unnest(p_users) LOOP
  PERFORM public.canopy_admin_set_cohort_attendance(p_cohort,v_user,p_module,p_attended);
  v_count:=v_count+1;
 END LOOP;
 RETURN v_count;
END $$;

REVOKE ALL ON FUNCTION public.canopy_27_staff_workflows(text) FROM PUBLIC, anon; GRANT EXECUTE ON FUNCTION public.canopy_27_staff_workflows(text) TO authenticated;

REVOKE ALL ON FUNCTION public.canopy_27_bulk_staff_message(text,uuid[],text,text,text) FROM PUBLIC, anon; GRANT EXECUTE ON FUNCTION public.canopy_27_bulk_staff_message(text,uuid[],text,text,text) TO authenticated;

REVOKE ALL ON FUNCTION public.canopy_27_bulk_staff_attendance(text,uuid[],text,boolean) FROM PUBLIC, anon; GRANT EXECUTE ON FUNCTION public.canopy_27_bulk_staff_attendance(text,uuid[],text,boolean) TO authenticated;

REVOKE ALL ON FUNCTION private.womate_can_review_mission_group(uuid) FROM PUBLIC, anon, authenticated;


