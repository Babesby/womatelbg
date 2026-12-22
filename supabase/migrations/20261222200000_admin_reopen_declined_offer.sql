-- Staged only. Do not apply before the worker's 24-hour delivery handling is deployed.
create or replace function public.womate_admin_reopen_declined_offer(p_application uuid)
returns jsonb language plpgsql security definer
set search_path to 'public','private','auth','pg_temp'
as $function$
declare
  x public.womate_cohort_applications%rowtype;
  c public.canopy_programme_cohorts%rowtype;
  v_code text;
  v_capacity integer;
  v_taken integer;
  v_queue uuid;
begin
  if auth.uid() is null or not public.canopy_is_manager(auth.uid()) then
    raise exception 'Manager access required';
  end if;
  select * into x from public.womate_cohort_applications
  where id=p_application and private.womate_can_manage_admissions(cohort_key)
  for update;
  if not found or x.status<>'offer_declined' then
    raise exception 'Only a declined offer can be reopened';
  end if;
  if x.cohort_key not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') then
    raise exception 'Unsupported cohort';
  end if;
  select * into c from public.canopy_programme_cohorts where cohort_key=x.cohort_key for update;
  if not found then raise exception 'Cohort unavailable'; end if;
  v_capacity:=coalesce((c.delivery_rules->'admissions'->>'seat_capacity')::integer,0);
  select count(*) into v_taken from public.womate_cohort_applications
  where cohort_key=x.cohort_key and id<>x.id
    and status in ('selected','offer_accepted','account_linked','onboarding_complete');
  if v_capacity>0 and v_taken>=v_capacity then
    raise exception 'No available cohort seat; do not reopen this offer';
  end if;
  if exists(select 1 from public.womate_admissions_email_queue
    where application_id=x.id and template_key='selected' and status in ('pending','sending','failed')) then
    raise exception 'A selection email is already awaiting delivery';
  end if;
  -- Revoke every previously delivered scratch token for this application.
  -- A reopened offer must never be reachable through an old selection email.
  delete from private.womate_selection_scratch_links where application_id=x.id;
  v_code:=upper(substr(replace(gen_random_uuid()::text,'-',''),1,12));
  update public.womate_selected_card_invites set status='revoked'
    where lower(email)=lower(x.email) and programme_slug=x.cohort_key and status='active';
  insert into public.womate_selected_card_invites
    (email,full_name,programme_slug,programme_name,cohort_label,code_hash,code_hint,public_code,status,expires_at,created_by,country_name)
  values (lower(x.email),x.full_name,x.cohort_key,'She Leads Climate Mentorship Programme',
    c.display_name,md5(v_code),right(v_code,4),v_code,'active',now()+interval '30 days',auth.uid(),x.country);
  update public.womate_cohort_applications set
    status='selected',offer_code_hash=md5(v_code),
    offer_expires_at=now()+interval '30 days',
    offer_accepted_at=null,offer_declined_at=null,
    reviewed_by=auth.uid(),reviewed_at=now(),updated_at=now(),
    decision_email_status='pending',decision_email_sent_at=null
  where id=x.id;
  insert into public.womate_admissions_email_queue
    (application_id,cohort_key,recipient_email,recipient_name,template_key,subject,payload,event_key,status)
  values (x.id,x.cohort_key,lower(x.email),x.full_name,'selected',
    'Your WOMATE admission offer has been reopened',
    jsonb_build_object('reopened_offer',true,'decision_note','Your admission offer has been reopened. You have 24 hours from email delivery to accept.'),
    'reopen_declined:'||x.id::text||':'||gen_random_uuid()::text,'pending')
  returning id into v_queue;
  return jsonb_build_object('ok',true,'queue_id',v_queue,'status','selected','email_status','pending');
end;
$function$;
revoke all on function public.womate_admin_reopen_declined_offer(uuid) from public,anon;
grant execute on function public.womate_admin_reopen_declined_offer(uuid) to authenticated;
