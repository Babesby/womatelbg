-- Scope admissions to administrators or explicitly assigned programme leads/coordinators.
CREATE OR REPLACE FUNCTION private.womate_can_manage_admissions(p_cohort text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO '' AS $$
SELECT auth.uid() IS NOT NULL AND (
 public.canopy_is_womate_admin(auth.uid()) OR EXISTS (
 SELECT 1 FROM public.canopy_cohort_staff_assignments s
 WHERE s.user_id=auth.uid() AND s.cohort_key=p_cohort AND s.status='active'
 AND s.staff_role IN ('programme_lead','programme_coordinator')
 AND public.canopy_is_manager(auth.uid())
 ))
$$;
REVOKE ALL ON FUNCTION private.womate_can_manage_admissions(text) FROM PUBLIC, anon, authenticated;
CREATE OR REPLACE FUNCTION public.canopy_admin_womate_opportunity_applications(p_opportunity uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
 if auth.uid() is null or not public.canopy_is_manager(auth.uid()) then raise exception 'Manager access required.'; end if;
 return coalesce((select jsonb_agg(to_jsonb(x) order by x.priority_points desc,x.created_at) from (
 select a.*,p.full_name,p.country,public.canopy_mission_priority_points(a.user_id) priority_points
 from public.canopy_opportunity_applications a left join public.canopy_profiles p on p.user_id=a.user_id
 where a.opportunity_id=p_opportunity
 )x),'[]'::jsonb);
end;$function$;
CREATE OR REPLACE FUNCTION public.womate_admin_admissions_analytics(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
 if auth.uid() is null or not private.womate_can_manage_admissions(p_cohort) then raise exception 'Manager access required'; end if;
 return jsonb_build_object(
  'funnel',jsonb_build_object(
    'applications',(select count(*) from public.womate_cohort_applications where cohort_key=p_cohort),
    'under_review',(select count(*) from public.womate_cohort_applications where cohort_key=p_cohort and status='under_review'),
    'selected',(select count(*) from public.womate_cohort_applications where cohort_key=p_cohort and status='selected'),
    'waitlisted',(select count(*) from public.womate_cohort_applications where cohort_key=p_cohort and status='waitlisted'),
    'not_selected',(select count(*) from public.womate_cohort_applications where cohort_key=p_cohort and status='not_selected'),
    'accepted',(select count(*) from public.womate_cohort_applications where cohort_key=p_cohort and status in ('offer_accepted','account_linked','onboarding_complete')),
    'account_linked',(select count(*) from public.womate_cohort_applications where cohort_key=p_cohort and status in ('account_linked','onboarding_complete')),
    'onboarded',(select count(*) from public.womate_cohort_applications where cohort_key=p_cohort and status='onboarding_complete')
  ),
  'countries',coalesce((select jsonb_agg(row_to_json(t)) from (
    select country,count(*)::int as count from public.womate_cohort_applications where cohort_key=p_cohort group by country order by count(*) desc,country
  ) t),'[]'::jsonb),
  'age_ranges',coalesce((select jsonb_agg(row_to_json(t)) from (
    select age_range,count(*)::int as count from public.womate_cohort_applications where cohort_key=p_cohort group by age_range order by count(*) desc
  ) t),'[]'::jsonb),
  'current_status',coalesce((select jsonb_agg(row_to_json(t)) from (
    select current_status,count(*)::int as count from public.womate_cohort_applications where cohort_key=p_cohort group by current_status order by count(*) desc
  ) t),'[]'::jsonb),
  'referral_sources',coalesce((select jsonb_agg(row_to_json(t)) from (
    select heard_about,count(*)::int as count from public.womate_cohort_applications where cohort_key=p_cohort group by heard_about order by count(*) desc
  ) t),'[]'::jsonb),
  'gender',coalesce((select jsonb_agg(row_to_json(t)) from (
    select gender,count(*)::int as count from public.womate_cohort_applications where cohort_key=p_cohort group by gender order by count(*) desc
  ) t),'[]'::jsonb),
  'average_score',(select round(avg(review_score)::numeric,1) from public.womate_cohort_applications where cohort_key=p_cohort and review_score is not null)
 );
end
$function$;
CREATE OR REPLACE FUNCTION public.womate_admin_email_queue_summary(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
 if auth.uid() is null or not private.womate_can_manage_admissions(p_cohort) then raise exception 'Manager access required'; end if;
 return jsonb_build_object(
  'pending',(select count(*) from public.womate_admissions_email_queue where cohort_key=p_cohort and status='pending'),
  'failed',(select count(*) from public.womate_admissions_email_queue where cohort_key=p_cohort and status='failed'),
  'sent',(select count(*) from public.womate_admissions_email_queue where cohort_key=p_cohort and status='sent'),
  'latest',coalesce((select jsonb_agg(row_to_json(t)) from (
     select id,template_key,recipient_email,status,attempts,last_error,created_at,sent_at
     from public.womate_admissions_email_queue where cohort_key=p_cohort
     order by created_at desc limit 30
  ) t),'[]'::jsonb)
 );
end
$function$;
CREATE OR REPLACE FUNCTION public.womate_admin_expire_offers(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare n integer;
begin
 if auth.uid() is null or not private.womate_can_manage_admissions(p_cohort) then raise exception 'Manager access required'; end if;
 update public.womate_cohort_applications
 set status='withdrawn',decision_note_public=coalesce(decision_note_public,'') ||
   case when coalesce(decision_note_public,'')='' then '' else E'\n\n' end ||
   'This offer expired before acceptance. Contact WOMATE if you believe this is an error.',
   updated_at=now()
 where cohort_key=p_cohort and status='selected' and offer_expires_at is not null and offer_expires_at<=now();
 get diagnostics n=row_count;
 return jsonb_build_object('ok',true,'expired',n);
end
$function$;
CREATE OR REPLACE FUNCTION public.womate_admin_list_cohort_applications(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
  if auth.uid() is null or not private.womate_can_manage_admissions(p_cohort) then raise exception 'Manager access required'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
    'id',x.id,'reference',x.application_reference,'full_name',x.full_name,'email',x.email,
    'phone_whatsapp',x.phone_whatsapp,'gender',x.gender,'nationality',x.nationality,
    'country',x.country,'city_region',x.city_region,'age_range',x.age_range,
    'current_status',x.current_status,'university_program',x.university_program,'year_of_study',x.year_of_study,
    'motivation',x.motivation,'hopes_to_gain',x.hopes_to_gain,'commitment',x.commitment,
    'committed_all_sessions',x.committed_all_sessions,'heard_about',x.heard_about,
    'status',x.status,'review_score',x.review_score,'rubric_scores',x.rubric_scores,
    'reviewer_note_private',x.reviewer_note_private,'decision_note_public',x.decision_note_public,
    'reviewed_at',x.reviewed_at,'offer_expires_at',x.offer_expires_at,
    'user_id',x.user_id,'membership_id',x.membership_id,'onboarding_completed_at',x.onboarding_completed_at,
    'decision_email_status',x.decision_email_status,'decision_email_sent_at',x.decision_email_sent_at,
    'submitted_at',x.submitted_at,'updated_at',x.updated_at
  ) order by x.submitted_at desc) from public.womate_cohort_applications x where x.cohort_key=p_cohort),'[]'::jsonb);
end
$function$;
CREATE OR REPLACE FUNCTION public.womate_admin_promote_waitlist(p_application uuid, p_public_note text DEFAULT NULL::text, p_offer_expires_at timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare x public.womate_cohort_applications%rowtype; c public.canopy_programme_cohorts%rowtype;
 v_capacity integer; v_taken integer; v_code text;
begin
 if auth.uid() is null or not public.canopy_is_manager(auth.uid()) then raise exception 'Manager access required'; end if;
 select * into x from public.womate_cohort_applications where id=p_application and private.womate_can_manage_admissions(cohort_key) for update;
 if not found or x.status<>'waitlisted' then raise exception 'Applicant is not currently waitlisted'; end if;
 select * into c from public.canopy_programme_cohorts where cohort_key=x.cohort_key for update;
 v_capacity:=coalesce((c.delivery_rules->'admissions'->>'seat_capacity')::integer,0);
 select count(*) into v_taken from public.womate_cohort_applications
 where cohort_key=x.cohort_key and status in ('selected','offer_accepted','account_linked','onboarding_complete');
 if v_capacity>0 and v_taken>=v_capacity then raise exception 'No seat is currently available; expire or release an existing offer first'; end if;

 v_code:=upper(substr(replace(gen_random_uuid()::text,'-',''),1,12));
 insert into public.womate_selected_card_invites(
   email,full_name,programme_slug,programme_name,cohort_label,code_hash,code_hint,public_code,status,expires_at,created_by,country_name
 ) values (
   lower(x.email),x.full_name,x.cohort_key,'She Leads Climate Mentorship Programme',c.display_name,
   md5(v_code),right(v_code,4),v_code,'active',greatest(coalesce(p_offer_expires_at,now()+interval '30 days'),now()+interval '30 days'),auth.uid(),x.country
 );

 update public.womate_cohort_applications
 set status='selected',decision_note_public=coalesce(nullif(trim(coalesce(p_public_note,'')),''),'A place has become available and WOMATE is pleased to offer you admission.'),
   reviewed_by=auth.uid(),reviewed_at=now(),offer_code_hash=md5(v_code),
   offer_expires_at=greatest(coalesce(p_offer_expires_at,now()+interval '30 days'),now()+interval '30 days'),updated_at=now()
 where id=x.id returning * into x;

 return jsonb_build_object('ok',true,'id',x.id,'reference',x.application_reference,'status',x.status,'offer_code',v_code,'offer_expires_at',x.offer_expires_at);
end
$function$;
CREATE OR REPLACE FUNCTION public.womate_admin_queue_admissions_reminders(p_cohort text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private'
AS $function$
declare x public.womate_cohort_applications%rowtype; n_offer integer:=0; n_onboard integer:=0;
begin
 if auth.uid() is null or not private.womate_can_manage_admissions(p_cohort) then raise exception 'Manager access required'; end if;
 for x in
   select * from public.womate_cohort_applications
   where cohort_key=p_cohort and status='selected'
     and offer_expires_at between now() and now()+interval '48 hours'
 loop
   perform private.womate_queue_admission_email(x,'offer_expiry_reminder',to_char(current_date,'YYYY-MM-DD'));
   n_offer:=n_offer+1;
 end loop;
 for x in
   select * from public.womate_cohort_applications
   where cohort_key=p_cohort and status='account_linked' and onboarding_completed_at is null
 loop
   perform private.womate_queue_admission_email(x,'onboarding_reminder',to_char(current_date,'YYYY-MM-DD'));
   n_onboard:=n_onboard+1;
 end loop;
 return jsonb_build_object('ok',true,'offer_reminders',n_offer,'onboarding_reminders',n_onboard);
end
$function$;
CREATE OR REPLACE FUNCTION public.womate_admin_review_application(p_application uuid, p_status text, p_score integer DEFAULT NULL::integer, p_private_note text DEFAULT NULL::text, p_public_note text DEFAULT NULL::text, p_offer_expires_at timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare
  x public.womate_cohort_applications%rowtype;
  c public.canopy_programme_cohorts%rowtype;
  v_code text;
  v_capacity integer;
  v_taken integer;
  v_default_expiry timestamptz;
begin
  if auth.uid() is null or not public.canopy_is_manager(auth.uid()) then raise exception 'Manager access required'; end if;
  if p_status not in ('under_review','selected','waitlisted','not_selected') then raise exception 'Invalid admissions decision'; end if;
  if p_score is not null and (p_score<0 or p_score>100) then raise exception 'Score must be 0 to 100'; end if;

  select * into x from public.womate_cohort_applications where id=p_application and private.womate_can_manage_admissions(cohort_key) for update;
  if not found then raise exception 'Application not found'; end if;
  if x.status not in ('submitted','under_review','selected','waitlisted','not_selected') then raise exception 'Application is no longer awaiting an admissions decision'; end if;
  select * into c from public.canopy_programme_cohorts where cohort_key=x.cohort_key for update;

  if p_status='selected' and x.status<>'selected' then
    v_capacity:=coalesce((c.delivery_rules->'admissions'->>'seat_capacity')::integer,0);
    select count(*) into v_taken
    from public.womate_cohort_applications
    where cohort_key=x.cohort_key
      and id<>x.id
      and status in ('selected','offer_accepted','account_linked','onboarding_complete');
    if v_capacity>0 and v_taken>=v_capacity then
      raise exception 'Cohort seat capacity has been reached. Move the applicant to waitlist or release an existing offer first';
    end if;

    -- Provisional expiry is safely beyond paced delivery. The mail worker
    -- sets the applicant's final seven-day deadline at successful dispatch.
    v_default_expiry:=now()+interval '30 days';

    v_code:=upper(substr(replace(gen_random_uuid()::text,'-',''),1,12));
    update public.womate_selected_card_invites set status='revoked'
    where lower(email)=lower(x.email)
      and (programme_slug=x.cohort_key or cohort_label=c.display_name)
      and status='active';

    insert into public.womate_selected_card_invites(
      email,full_name,programme_slug,programme_name,cohort_label,
      code_hash,code_hint,public_code,status,expires_at,created_by,country_name
    ) values (
      lower(x.email),x.full_name,x.cohort_key,'She Leads Climate Mentorship Programme',c.display_name,
      md5(v_code),right(v_code,4),v_code,'active',
      greatest(coalesce(p_offer_expires_at,v_default_expiry),v_default_expiry),auth.uid(),x.country
    );
  end if;

  update public.womate_cohort_applications set
    status=p_status,
    review_score=coalesce(p_score,review_score),
    reviewer_note_private=coalesce(nullif(trim(coalesce(p_private_note,'')),''),reviewer_note_private),
    decision_note_public=nullif(trim(coalesce(p_public_note,'')),''),
    reviewed_by=auth.uid(),
    reviewed_at=now(),
    offer_code_hash=case when p_status='selected' and v_code is not null then md5(v_code)
                         when p_status='selected' then offer_code_hash else null end,
    offer_expires_at=case when p_status='selected' and v_code is not null then greatest(coalesce(p_offer_expires_at,v_default_expiry),v_default_expiry)
                          when p_status='selected' then offer_expires_at else null end,
    updated_at=now()
  where id=p_application returning * into x;

  return jsonb_build_object(
    'ok',true,'id',x.id,'reference',x.application_reference,'status',x.status,
    'full_name',x.full_name,'email',x.email,'offer_code',v_code,'offer_expires_at',x.offer_expires_at
  );
end
$function$;
CREATE OR REPLACE FUNCTION public.womate_admin_score_application(p_application uuid, p_motivation integer, p_climate_alignment integer, p_leadership_community integer, p_commitment integer, p_cohort_contribution integer, p_private_note text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
declare x public.womate_cohort_applications%rowtype; total integer;
begin
 if auth.uid() is null or not public.canopy_is_manager(auth.uid()) then raise exception 'Manager access required'; end if;
 if p_motivation not between 0 and 30
 or p_climate_alignment not between 0 and 20
 or p_leadership_community not between 0 and 20
 or p_commitment not between 0 and 20
 or p_cohort_contribution not between 0 and 10 then
   raise exception 'Rubric score is outside the allowed weight';
 end if;
 total:=p_motivation+p_climate_alignment+p_leadership_community+p_commitment+p_cohort_contribution;
 update public.womate_cohort_applications
 set rubric_scores=jsonb_build_object(
   'motivation',p_motivation,
   'climate_alignment',p_climate_alignment,
   'leadership_community',p_leadership_community,
   'commitment',p_commitment,
   'cohort_contribution',p_cohort_contribution
 ),
 review_score=total,
 reviewer_note_private=coalesce(nullif(trim(coalesce(p_private_note,'')),''),reviewer_note_private),
 status=case when status='submitted' then 'under_review' else status end,
 reviewed_by=auth.uid(),reviewed_at=now(),updated_at=now()
 where id=p_application and private.womate_can_manage_admissions(cohort_key) returning * into x;
 if not found then raise exception 'Application not found'; end if;
 return jsonb_build_object('ok',true,'id',x.id,'score',total,'rubric_scores',x.rubric_scores,'status',x.status);
end
$function$;
REVOKE EXECUTE ON FUNCTION public.canopy_admin_womate_opportunity_applications(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.canopy_admin_womate_opportunity_applications(uuid) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.womate_submit_cohort_application(text,text,text,text,text,text,text,text,text,boolean,boolean,text) FROM PUBLIC, anon, authenticated;
-- Prevent direct profile privilege escalation without removing existing staff profile editing.
CREATE OR REPLACE FUNCTION private.womate_guard_profile_role_change()
RETURNS trigger LANGUAGE plpgsql SET search_path TO '' AS $$
BEGIN
 IF NEW.role IS DISTINCT FROM OLD.role AND auth.uid() IS NOT NULL
 AND NOT public.canopy_is_womate_admin(auth.uid()) THEN
 RAISE EXCEPTION 'Only WOMATE administrators may change profile roles';
 END IF;
 RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.womate_guard_profile_role_change() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER womate_guard_profile_role_change BEFORE UPDATE OF role ON public.canopy_profiles
FOR EACH ROW EXECUTE FUNCTION private.womate_guard_profile_role_change();
