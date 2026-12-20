-- Coordinator role: module communication and candidate nomination, no assessment or attendance mutations.
CREATE OR REPLACE FUNCTION private.womate_27_staff_operate(p_cohort text,p_module text,p_action text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO '' AS $$
 SELECT auth.uid() IS NOT NULL AND p_cohort IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') AND (
 public.canopy_is_womate_admin(auth.uid()) OR EXISTS (
 SELECT 1 FROM public.canopy_cohort_staff_assignments s
 WHERE s.user_id=auth.uid() AND s.cohort_key=p_cohort AND s.status='active' AND (
 s.staff_role IN ('programme_lead','programme_operations') OR
 (p_module IN ('01','02','03','04','05') AND regexp_replace(s.module_id,'^module-','')=p_module AND (
 (s.staff_role='programme_coordinator' AND p_action IN ('module_message','spotlight')) OR
 (s.staff_role='mentor_lead' AND p_action='attendance')
 )))));
$$;
ALTER TABLE public.canopy_manager_actions ADD COLUMN IF NOT EXISTS module_id text CHECK (module_id IS NULL OR module_id IN ('01','02','03','04','05'));
CREATE INDEX IF NOT EXISTS canopy_manager_actions_module_scope_idx ON public.canopy_manager_actions(cohort_key,module_id,created_at DESC) WHERE module_id IS NOT NULL;
CREATE OR REPLACE FUNCTION public.canopy_27_module_communications(p_cohort text,p_module text)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF p_module IS NULL OR p_module NOT IN ('01','02','03','04','05') OR NOT coalesce(private.womate_27_staff_operate(p_cohort,p_module,'module_message'),false) THEN RAISE EXCEPTION 'Module communications access required'; END IF;
 RETURN jsonb_build_object('members',coalesce((SELECT jsonb_agg(jsonb_build_object('user_id',m.user_id,'name',p.full_name,'country',p.country,'status',m.status) ORDER BY p.full_name) FROM public.canopy_cohort_memberships m JOIN public.canopy_profiles p ON p.user_id=m.user_id WHERE m.cohort_key=p_cohort AND m.status='active'),'[]'::jsonb),
 'correspondence',coalesce((SELECT jsonb_agg(jsonb_build_object('id',a.id,'learner_id',a.learner_id,'learner_name',p.full_name,'module_id',a.module_id,'subject',a.subject,'message',a.message,'action_type',a.action_type,'status',a.status,'created_at',a.created_at) ORDER BY a.created_at DESC) FROM public.canopy_manager_actions a LEFT JOIN public.canopy_profiles p ON p.user_id=a.learner_id WHERE a.cohort_key=p_cohort AND a.module_id=p_module AND a.action_type IN ('warning','feedback','reminder')),'[]'::jsonb));
END $$;
CREATE OR REPLACE FUNCTION public.canopy_27_send_module_communication(p_cohort text,p_module text,p_users uuid[],p_kind text,p_subject text,p_message text)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE v_count integer; v_prefix text;
BEGIN
 IF p_module IS NULL OR p_module NOT IN ('01','02','03','04','05') OR NOT coalesce(private.womate_27_staff_operate(p_cohort,p_module,'module_message'),false) THEN RAISE EXCEPTION 'Module communications access required'; END IF;
 IF cardinality(p_users) IS NULL OR cardinality(p_users) NOT BETWEEN 1 AND 2000 OR p_kind IS NULL OR p_kind NOT IN ('warning','feedback','reminder') OR length(btrim(coalesce(p_subject,''))) NOT BETWEEN 8 AND 118 OR length(btrim(coalesce(p_message,''))) NOT BETWEEN 15 AND 4000 THEN RAISE EXCEPTION 'Choose recipients and write a complete subject and message'; END IF;
 IF EXISTS(SELECT 1 FROM unnest(p_users) x WHERE NOT EXISTS(SELECT 1 FROM public.canopy_cohort_memberships m WHERE m.cohort_key=p_cohort AND m.user_id=x AND m.status='active')) THEN RAISE EXCEPTION 'Recipients must be active learners in the assigned cohort'; END IF;
 v_prefix:='Module '||p_module||' · ';
 INSERT INTO public.canopy_manager_actions(cohort_key,module_id,learner_id,action_type,subject,message,status,created_by)
 SELECT p_cohort,p_module,x,p_kind,v_prefix||btrim(p_subject),btrim(p_message),'open',auth.uid() FROM (SELECT DISTINCT unnest(p_users) x) u;
 GET DIAGNOSTICS v_count=ROW_COUNT;
 RETURN v_count;
END $$;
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
 'id',a.id,'module_id',a.module_id,'learner_id',a.learner_id,'learner_name',p.full_name,
 'subject',a.subject,'message',a.message,'action_type',a.action_type,
 'status',a.status,'created_at',a.created_at,'response_message',a.response_message,
 'responded_at',a.responded_at) order by a.created_at desc)
 from public.canopy_manager_actions a
 left join public.canopy_profiles p on p.user_id=a.learner_id
 where a.cohort_key=p_cohort and (admin or a.learner_id=auth.uid())),'[]'::jsonb);
end $function$;
CREATE OR REPLACE FUNCTION public.canopy_27_spotlight_admin(p_cohort text, p_module text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
if not coalesce(private.womate_27_staff_operate(p_cohort,p_module,'spotlight'),false) then raise exception 'Module Spotlight access required'; end if;
if p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') or p_module is null or p_module !~ '^0[1-5]$' then raise exception 'Invalid cohort/module'; end if;
return coalesce((select jsonb_agg(to_jsonb(q)) from (select s.id,s.module_id,p.full_name,s.score,s.feedback,s.response,s.evidence_url,s.speaker_url, (s.reviewed_by is not null and s.reviewed_at is not null and (coalesce(s.feedback,'') like '%❤%' or coalesce(med.loved,false))) as loved,case when public.canopy_is_womate_admin(auth.uid()) then med.image_url end as image_url,case when public.canopy_is_womate_admin(auth.uid()) then med.media_status end as media_status,case when public.canopy_is_womate_admin(auth.uid()) then med.consent_at end as consent_at,case when public.canopy_is_womate_admin(auth.uid()) then med.review_note end as review_note,n.category,n.note,n.status from public.canopy_2027_submissions s join public.canopy_profiles p on p.user_id=s.user_id left join private.canopy_2027_spotlight n on n.submission_id=s.id left join private.canopy_2027_spotlight_media med on med.submission_id=s.id where s.cohort_key=p_cohort and s.module_id=p_module and s.status='approved' and not exists(select 1 from public.canopy_2027_submissions newer where newer.cohort_key=s.cohort_key and newer.user_id=s.user_id and newer.module_id=s.module_id and newer.attempt>s.attempt) and exists(select 1 from public.canopy_cohort_memberships m where m.user_id=s.user_id and m.cohort_key=p_cohort and m.status='active') order by s.score desc nulls last,s.id limit 1000) q),'[]'::jsonb);
end $function$;
CREATE OR REPLACE FUNCTION public.canopy_27_spotlight_decide(p_cohort text, p_submission uuid, p_status text, p_category text, p_note text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.canopy_2027_submissions%rowtype; is_admin boolean:=coalesce(public.canopy_is_womate_admin(auth.uid()),false);
begin
if auth.uid() is null then raise exception 'Sign in required'; end if;
if p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then raise exception 'Invalid cohort'; end if;
select * into s from public.canopy_2027_submissions where id=p_submission and cohort_key=p_cohort and status='approved';
if s.id is null or not coalesce(private.womate_27_staff_operate(p_cohort,s.module_id,'spotlight'),false) then raise exception 'Module Spotlight access required'; end if;
if not is_admin and (p_status is null or p_status not in ('nominated','shortlisted') or exists(select 1 from public.canopy_2027_submissions n where n.cohort_key=s.cohort_key and n.user_id=s.user_id and n.module_id=s.module_id and n.attempt>s.attempt)) then raise exception 'Only current nomination and shortlist decisions are available to coordinators'; end if;
if not exists(select 1 from public.canopy_cohort_memberships m where m.user_id=s.user_id and m.cohort_key=p_cohort and m.status='active') then raise exception 'Active learner required'; end if;
if p_status is null or p_status not in ('nominated','shortlisted','featured','closed') then raise exception 'Invalid decision'; end if;
perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_cohort||':'||s.module_id,0));
if not is_admin and exists(select 1 from private.canopy_2027_spotlight n where n.submission_id=s.id and n.status in ('featured','closed')) then raise exception 'WOMATE final decisions are protected'; end if;
if p_status='featured' and (select count(*) from private.canopy_2027_spotlight n join public.canopy_2027_submissions a on a.id=n.submission_id where a.cohort_key=p_cohort and a.module_id=s.module_id and n.status='featured' and a.id<>s.id)>=5 then raise exception 'Five weekly Spotlight places already filled'; end if;
if p_status='featured' and exists(select 1 from private.canopy_2027_spotlight n join public.canopy_2027_submissions a on a.id=n.submission_id where a.cohort_key=p_cohort and a.module_id=s.module_id and a.user_id=s.user_id and a.id<>s.id and n.status='featured') then raise exception 'Learner already featured for this module'; end if;
insert into private.canopy_2027_spotlight(submission_id,category,note,status,updated_by) values(s.id,p_category,coalesce(p_note,''),p_status,auth.uid()) on conflict(submission_id) do update set category=excluded.category,note=excluded.note,status=excluded.status,updated_by=excluded.updated_by,updated_at=now();
return true;
end $function$;
CREATE OR REPLACE FUNCTION public.womate_2027_staff_dashboard(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE wide boolean; modules text[];
BEGIN
 IF NOT coalesce(private.womate_27_staff_can(p_cohort,null,'read'),false) THEN RAISE EXCEPTION 'Access denied'; END IF;
 wide:=public.canopy_is_womate_admin(auth.uid()) OR EXISTS (SELECT 1 FROM public.canopy_cohort_staff_assignments WHERE user_id=auth.uid() AND cohort_key=p_cohort AND status='active' AND staff_role IN ('programme_lead','programme_operations'));
 SELECT coalesce(array_agg(DISTINCT regexp_replace(module_id,'^module-','')),'{}'::text[]) INTO modules FROM public.canopy_cohort_staff_assignments WHERE user_id=auth.uid() AND cohort_key=p_cohort AND status='active' AND staff_role IN ('programme_coordinator','mentor_lead') AND regexp_replace(module_id,'^module-','') IN ('01','02','03','04','05');
 RETURN jsonb_build_object('cohort_key',p_cohort,'modules',CASE WHEN wide THEN to_jsonb(ARRAY['01','02','03','04','05']) ELSE to_jsonb(modules) END,
 'can_publish',coalesce(private.womate_27_staff_can(p_cohort,null,'publish'),false),
 'active_learners',CASE WHEN wide THEN (SELECT count(*) FROM public.canopy_cohort_memberships WHERE cohort_key=p_cohort AND status='active') ELSE NULL END,
 'submission_counts',coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT s.module_id,s.status,count(*) AS total FROM public.canopy_2027_submissions s JOIN public.canopy_cohort_memberships m ON m.user_id=s.user_id AND m.cohort_key=s.cohort_key AND m.status='active' WHERE s.cohort_key=p_cohort AND (wide OR (s.module_id=ANY(modules) AND private.womate_27_staff_operate(p_cohort,s.module_id,'attendance'))) GROUP BY s.module_id,s.status) t),'[]'::jsonb),
 'learners',coalesce((SELECT jsonb_agg(jsonb_build_object('name',p.full_name,'country',p.country,'module_id',l.module_id,'completed_lessons',l.total) ORDER BY p.full_name,l.module_id) FROM (SELECT user_id,split_part(lesson_id,'.',1) AS module_id,count(*) AS total FROM public.canopy_2027_lesson_progress WHERE cohort_key=p_cohort GROUP BY user_id,split_part(lesson_id,'.',1)) l JOIN public.canopy_profiles p ON p.user_id=l.user_id JOIN public.canopy_cohort_memberships m ON m.user_id=l.user_id AND m.cohort_key=p_cohort AND m.status='active' WHERE wide OR l.module_id=ANY(modules)),'[]'::jsonb));
END $function$;
CREATE OR REPLACE FUNCTION public.canopy_27_admin_workspace_scope(p_cohort text,p_view text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if p_view is null or p_view not in ('overview','access','reviews','certificates','registry','graduation','reports','communications','inactivity') then raise exception 'Invalid workspace view'; end if;
 if auth.uid() is null or not (public.canopy_is_womate_admin(auth.uid()) or (p_view in ('reviews','communications') and coalesce(private.womate_27_staff_operate(p_cohort,null,'message'),false))) then raise exception 'Access denied'; end if;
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
 'submissions',CASE WHEN p_view='reviews' THEN coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'user_id',s.user_id,'name',p.full_name,'module_id',s.module_id,'response',s.response,'evidence_url',s.evidence_url,'speaker_url',s.speaker_url,'attempt',s.attempt,'revision_parts',s.revision_parts,'retained_marks',private.womate_asia_retained_marks(s.cohort_key,s.user_id,s.module_id,s.attempt),'status',s.status,'score',s.score,'feedback',s.feedback,'created_at',s.created_at) order by s.created_at desc)
 from public.canopy_2027_submissions s join public.canopy_profiles p on p.user_id=s.user_id where s.cohort_key=p_cohort),'[]'::jsonb)
 WHEN p_view in ('overview','reports','communications') THEN coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'user_id',s.user_id,'module_id',s.module_id,'status',s.status,'attempt',s.attempt)) from public.canopy_2027_submissions s where s.cohort_key=p_cohort),'[]'::jsonb) ELSE '[]'::jsonb END,
 'progress',CASE WHEN p_view in ('overview','certificates','registry','graduation','reports') THEN coalesce((select jsonb_agg(jsonb_build_object('user_id',m.user_id,'name',p.full_name,
 'lessons',(select count(*) from public.canopy_2027_lesson_progress l where l.cohort_key=m.cohort_key and l.user_id=m.user_id),
 'approved_assignments',(select count(distinct module_id) from public.canopy_2027_submissions s where s.cohort_key=m.cohort_key and s.user_id=m.user_id and s.status='approved'),
 'attendance',(select count(*) from public.canopy_cohort_live_attendance a where a.cohort_key=m.cohort_key and a.user_id=m.user_id and a.attended=true),
 'selection_code',private.canopy_27_has_selection_code(m.cohort_key,m.user_id),
 'approved_certificate',coalesce((select eligibility_approved from public.canopy_2027_certificate_reviews c where c.cohort_key=m.cohort_key and c.user_id=m.user_id),false),
 'credential_code',(select v.code from private.womate_2027_credentials v join public.canopy_certificates c on c.id=v.certificate_id where c.cohort_key=m.cohort_key and c.user_id=m.user_id limit 1),
 'certificate_url',(select drive_url from public.canopy_certificates c where c.cohort_key=m.cohort_key and c.user_id=m.user_id order by issued_at desc limit 1)) order by p.full_name)
 from public.canopy_cohort_memberships m join public.canopy_profiles p on p.user_id=m.user_id where m.cohort_key=p_cohort),'[]'::jsonb) ELSE '[]'::jsonb END);
end
$function$;
REVOKE ALL ON FUNCTION public.canopy_27_module_communications(text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.canopy_27_module_communications(text,text) TO authenticated;
REVOKE ALL ON FUNCTION public.canopy_27_send_module_communication(text,text,uuid[],text,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.canopy_27_send_module_communication(text,text,uuid[],text,text,text) TO authenticated;
REVOKE ALL ON FUNCTION public.canopy_27_admin_workspace_scope(text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.canopy_27_admin_workspace_scope(text,text) TO authenticated;
REVOKE ALL ON FUNCTION public.canopy_27_spotlight_admin(text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.canopy_27_spotlight_admin(text,text) TO authenticated;
REVOKE ALL ON FUNCTION public.canopy_27_spotlight_decide(text,uuid,text,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.canopy_27_spotlight_decide(text,uuid,text,text,text) TO authenticated;
REVOKE ALL ON FUNCTION public.canopy_27_support_view(text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.canopy_27_support_view(text) TO authenticated;
REVOKE ALL ON FUNCTION public.womate_2027_staff_dashboard(text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.womate_2027_staff_dashboard(text) TO authenticated;

