CREATE OR REPLACE FUNCTION private.womate_27_staff_operate(p_cohort text,p_module text,p_action text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT auth.uid() IS NOT NULL AND p_cohort IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') AND (public.canopy_is_womate_admin(auth.uid()) OR EXISTS(SELECT 1 FROM public.canopy_cohort_staff_assignments s WHERE s.user_id=auth.uid() AND s.cohort_key=p_cohort AND s.status='active' AND (s.staff_role IN ('programme_lead','programme_operations') OR (p_module IN ('01','02','03','04','05') AND regexp_replace(s.module_id,'^module-','')=p_module AND ((s.staff_role='programme_coordinator' AND p_action IN ('attendance','review')) OR (s.staff_role='mentor_lead' AND p_action='attendance'))))));
$$;
REVOKE ALL ON FUNCTION private.womate_27_staff_operate(text,text,text) FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.canopy_27_admin_review_assignment(p_id uuid, p_decision text, p_score integer, p_feedback text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare rec public.canopy_2027_submissions%rowtype;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 if p_decision not in ('approved','needs_revision','rejected') or p_score is null or p_score not between 0 and 100 or length(btrim(coalesce(p_feedback,'')))<20 then raise exception 'Provide decision, score (0-100) and helpful feedback (20+ characters)'; end if;
 select * into rec from public.canopy_2027_submissions where id=p_id for update;
 if not found or not coalesce(private.womate_27_staff_operate(rec.cohort_key,rec.module_id,'review'),false) then raise exception 'Access denied'; end if;
 if rec.status<>'submitted' then raise exception 'Submission no longer awaiting review'; end if;
 update public.canopy_2027_submissions set status=p_decision,score=p_score,feedback=left(btrim(p_feedback),4000),reviewed_by=auth.uid(),reviewed_at=now() where id=p_id;
 insert into public.canopy_notifications(user_id,type,title,body,link,fingerprint)
 values(rec.user_id,'assignment_review','Your She Leads assignment has feedback',
 'Module '||rec.module_id||' has been reviewed. Open your cohort assignments to read feedback and next steps.',
 '/canopy/assignments','cohort27-review:'||rec.id::text)
 on conflict(fingerprint) do update set body=excluded.body,read_at=null,created_at=now();
 return p_decision;
end $function$
;
CREATE OR REPLACE FUNCTION public.canopy_admin_set_cohort_attendance(p_cohort_key text, p_user_id uuid, p_module_id text, p_attended boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
  if auth.uid() is null or (not public.canopy_is_womate_admin(auth.uid()) and not coalesce(private.womate_27_staff_operate(p_cohort_key,p_module_id,'attendance'),false)) then
    raise exception 'WOMATE Admin access required.';
  end if;

  if p_cohort_key in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') and (p_module_id is null or p_module_id not in ('01','02','03','04','05')) then raise exception 'Invalid module'; end if;
  if not exists(
    select 1 from public.canopy_cohort_memberships
    where cohort_key=p_cohort_key and user_id=p_user_id
      and status not in ('inactive')
  ) then
    raise exception 'This learner is not a member of the selected cohort.';
  end if;

  insert into public.canopy_cohort_live_attendance(
    cohort_key,user_id,module_id,attended,marked_by,marked_at
  )
  values(p_cohort_key,p_user_id,p_module_id,coalesce(p_attended,false),auth.uid(),now())
  on conflict(cohort_key,user_id,module_id) do update
  set attended=excluded.attended,marked_by=excluded.marked_by,marked_at=excluded.marked_at;

  return jsonb_build_object(
    'ok',true,'cohort_key',p_cohort_key,'user_id',p_user_id,
    'module_id',p_module_id,'attended',coalesce(p_attended,false)
  );
end;
$function$
;
CREATE OR REPLACE FUNCTION public.canopy_27_admin_send_action(p_cohort text, p_user uuid, p_kind text, p_subject text, p_message text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare ident uuid;
begin
 if not coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false) then raise exception 'Cohort manager permission required'; end if;
 if p_cohort not in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027')
 or not exists(select 1 from public.canopy_cohort_memberships where cohort_key=p_cohort and user_id=p_user and status in ('active','pending')) then
   raise exception 'Select an enrolled learner in this 2027 cohort'; end if;
 if p_kind not in ('warning','feedback','reminder')
 or length(btrim(coalesce(p_subject,''))) not between 8 and 130
 or length(btrim(coalesce(p_message,''))) not between 15 and 4000 then
   raise exception 'Choose an action and write a complete subject and message'; end if;
 insert into public.canopy_manager_actions(cohort_key,learner_id,action_type,subject,message,status,created_by)
 values(p_cohort,p_user,p_kind,btrim(p_subject),btrim(p_message),'open',auth.uid()) returning id into ident;
 return ident;
end $function$
;
CREATE OR REPLACE FUNCTION public.womate_27_staff_records(p_cohort text,p_module text) RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
DECLARE attend boolean; review boolean; message boolean;
BEGIN
 IF p_module IS NULL OR p_module NOT IN ('01','02','03','04','05') THEN RAISE EXCEPTION 'Invalid module'; END IF;
 attend:=coalesce(private.womate_27_staff_operate(p_cohort,p_module,'attendance'),false);
 review:=coalesce(private.womate_27_staff_operate(p_cohort,p_module,'review'),false);
 message:=coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false);
 IF NOT(attend OR review OR message) THEN RAISE EXCEPTION 'Access denied'; END IF;
 RETURN jsonb_build_object('can_attend',attend,'can_review',review,'can_message',message,
 'members',coalesce((SELECT jsonb_agg(jsonb_build_object('user_id',m.user_id,'name',p.full_name,'country',p.country,'attended',a.attended) ORDER BY p.full_name) FROM public.canopy_cohort_memberships m JOIN public.canopy_profiles p ON p.user_id=m.user_id LEFT JOIN public.canopy_cohort_live_attendance a ON a.cohort_key=m.cohort_key AND a.user_id=m.user_id AND a.module_id=p_module WHERE m.cohort_key=p_cohort AND m.status='active'),'[]'::jsonb),
 'submissions',CASE WHEN review THEN coalesce((SELECT jsonb_agg(jsonb_build_object('id',s.id,'name',p.full_name,'response',s.response,'evidence_url',s.evidence_url,'speaker_url',s.speaker_url,'attempt',s.attempt) ORDER BY s.created_at) FROM public.canopy_2027_submissions s JOIN public.canopy_profiles p ON p.user_id=s.user_id JOIN public.canopy_cohort_memberships m ON m.cohort_key=s.cohort_key AND m.user_id=s.user_id AND m.status='active' WHERE s.cohort_key=p_cohort AND s.module_id=p_module AND s.status='submitted'),'[]'::jsonb) ELSE '[]'::jsonb END);
END $$;
REVOKE EXECUTE ON FUNCTION public.womate_27_staff_records(text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.womate_27_staff_records(text,text) TO authenticated;