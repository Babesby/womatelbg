create table if not exists private.womate_application_receipts (
 scope text not null, token_hash text not null, started_at timestamptz not null default now(), application_id uuid, duplicate boolean not null default false, submitted_at timestamptz, primary key(scope,token_hash)
);
alter table private.womate_application_receipts enable row level security;
revoke all on private.womate_application_receipts from public,anon,authenticated;
create table if not exists private.womate_public_course_proposals (
 id uuid primary key default gen_random_uuid(), email text not null unique, payload jsonb not null, submitted_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
alter table private.womate_public_course_proposals enable row level security;
revoke all on private.womate_public_course_proposals from public,anon,authenticated;
create or replace function public.womate_application_receipt(p_scope text,p_token text,p_action text,p_data jsonb default '{}'::jsonb)
 returns jsonb language plpgsql security definer set search_path='' as $$
declare
 h text; rec private.womate_application_receipts%rowtype; a public.womate_cohort_applications%rowtype; t private.womate_asia_team_applications%rowtype; c private.womate_public_course_proposals%rowtype;
 role_key text; v_email text; v_ref text; v_id uuid; result jsonb; editable boolean:=false; fields jsonb:='{}'; is_learner boolean; is_team boolean;
begin
 if p_scope not in ('instructor','she-leads-asia-c1-2027','she-leads-climate-c3-2027','team:coordinators','team:speakers','team:hosts','team:partners') or p_token is null or p_token !~ '^[a-f0-9]{64}$' or p_action not in ('start','status','submit','edit') then raise exception 'Invalid application request'; end if;
 is_learner:=p_scope like 'she-leads-%'; is_team:=p_scope like 'team:%'; role_key:=split_part(p_scope,':',2);
 if role_key='coordinators' and auth.uid() is null then raise exception 'Sign in with your verified alumni account'; end if;
 h:=encode(sha256(convert_to(p_token,'UTF8')),'hex');
 if p_action='start' then
 insert into private.womate_application_receipts(scope,token_hash) values(p_scope,h) on conflict do nothing;
 end if;
 select * into rec from private.womate_application_receipts r where r.scope=p_scope and r.token_hash=h for update;
 if not found then return jsonb_build_object('started',false,'received',false); end if;
 if p_action in ('submit','edit') then
 if pg_column_size(p_data)>30000 or coalesce(p_data->>'website','')<>'' then raise exception 'Invalid application data'; end if;
 v_email:=lower(trim(coalesce(p_data->>'email','')));
 if length(v_email)>254 or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' then raise exception 'Enter a valid email address'; end if;
 if role_key='coordinators' and (not exists(select 1 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null and lower(u.email)=v_email) or not coalesce(private.womate_is_verified_graduate(auth.uid()),false)) then raise exception 'Verified WOMATE alumni only'; end if;
 perform pg_advisory_xact_lock(hashtextextended('application:'||p_scope||':'||v_email,0));
 if p_action='edit' then
 if rec.application_id is null or rec.duplicate or rec.submitted_at is null or now()>rec.started_at+interval '24 hours' then raise exception 'The 24-hour editing window has closed'; end if;
 elsif rec.submitted_at is not null then
 return jsonb_build_object('received',true,'editable',false,'already_received',true);
 end if;
 if is_learner then
   
  if position('@' in v_email)<2 then raise exception 'Enter a valid email address'; end if;
  if length(trim(coalesce((p_data->>'full_name'),''))) not between 2 and 120 then raise exception 'Enter your full name'; end if;
  if length(trim(coalesce((p_data->>'phone_whatsapp'),''))) not between 6 and 40 then raise exception 'Enter your phone or WhatsApp number'; end if;
  if coalesce((p_data->>'gender'),'') not in ('Female','Male','Other','Prefer not to say') then raise exception 'Choose a valid gender option'; end if;
  if length(trim(coalesce((p_data->>'nationality'),''))) not between 2 and 120 then raise exception 'Enter your nationality'; end if;
  if length(trim(coalesce((p_data->>'country'),''))) not between 2 and 120 then raise exception 'Enter your country of residence'; end if;
  if coalesce((p_data->>'age_range'),'') not in ('18–20','21–25','26–30','31+') then raise exception 'Choose an age range'; end if;
  if length(trim(coalesce((p_data->>'current_status'),'')))<2 then raise exception 'Choose your current status'; end if;
  if length(trim(coalesce((p_data->>'motivation'),'')))<120 then raise exception 'Please expand your motivation'; end if;
  if length(trim(coalesce((p_data->>'hopes_to_gain'),'')))<40 then raise exception 'Tell us what you hope to gain'; end if;
  if length(trim(coalesce((p_data->>'commitment'),'')))<20 then raise exception 'Please confirm how you will commit to the programme'; end if;
  if not coalesce(coalesce((p_data->>'committed_all_sessions')::boolean,false),false) then raise exception 'Applicants must commit to all programme sessions and assignments'; end if;
  if length(trim(coalesce((p_data->>'heard_about'),'')))<2 then raise exception 'Tell us how you heard about the programme'; end if;
  if not coalesce(coalesce((p_data->>'consent')::boolean,false),false) or not coalesce(coalesce((p_data->>'privacy_accepted')::boolean,false),false) or not coalesce(coalesce((p_data->>'accuracy_confirmed')::boolean,false),false) then
    raise exception 'Consent, privacy acknowledgement and applicant declaration are required';
  end if;


 if p_action='edit' then
 select * into a from public.womate_cohort_applications where id=rec.application_id and cohort_key=p_scope for update;
 if not found or a.email<>v_email or a.status<>'submitted' or a.reviewed_at is not null then raise exception 'This application is no longer editable'; end if;
 update public.womate_cohort_applications set full_name=trim(coalesce(p_data->>'full_name','')),phone_whatsapp=trim(coalesce(p_data->>'phone_whatsapp','')),gender=trim(coalesce(p_data->>'gender','')),nationality=trim(coalesce(p_data->>'nationality','')),country=trim(coalesce(p_data->>'country','')),city_region=trim(coalesce(p_data->>'city_region','')),age_range=trim(coalesce(p_data->>'age_range','')),current_status=trim(coalesce(p_data->>'current_status','')),university_program=trim(coalesce(p_data->>'university_program','')),year_of_study=trim(coalesce(p_data->>'year_of_study','')),motivation=trim(coalesce(p_data->>'motivation','')),hopes_to_gain=trim(coalesce(p_data->>'hopes_to_gain','')),commitment=trim(coalesce(p_data->>'commitment','')),heard_about=trim(coalesce(p_data->>'heard_about','')),climate_focus=trim(p_data->>'motivation'),experience=coalesce(nullif(trim(p_data->>'university_program'),''),'Not provided'),updated_at=now() where id=a.id;
 v_id:=a.id;
 else
 select id into v_id from public.womate_cohort_applications where cohort_key=p_scope and lower(email)=v_email and status<>'withdrawn' limit 1;
 if found then rec.duplicate:=true; else
 result:=public.womate_submit_cohort_application_v2(p_scope,coalesce(p_data->>'full_name',''),coalesce(p_data->>'email',''),coalesce(p_data->>'phone_whatsapp',''),coalesce(p_data->>'gender',''),coalesce(p_data->>'nationality',''),coalesce(p_data->>'country',''),coalesce(p_data->>'city_region',''),coalesce(p_data->>'age_range',''),coalesce(p_data->>'current_status',''),coalesce(p_data->>'university_program',''),coalesce(p_data->>'year_of_study',''),coalesce(p_data->>'motivation',''),coalesce(p_data->>'hopes_to_gain',''),coalesce(p_data->>'commitment',''),coalesce((p_data->>'committed_all_sessions')::boolean,false),coalesce(p_data->>'heard_about',''),coalesce((p_data->>'consent')::boolean,false),coalesce((p_data->>'privacy_accepted')::boolean,false),coalesce((p_data->>'accuracy_confirmed')::boolean,false),coalesce(p_data->>'website',''));
 v_id:=(result->>'application_id')::uuid; if v_id is null then raise exception 'Application was not recorded'; end if;
 end if;
 end if;
 elsif is_team then
  if v_email is null or length(v_email)>254 or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' or length(trim(coalesce((p_data->>'name'),''))) not between 2 and 120 or length(trim(coalesce((p_data->>'country'),''))) not between 2 and 100 or length(trim(coalesce((p_data->>'organization'),''))) not between 2 and 180 or length(trim(coalesce((p_data->>'expertise'),''))) not between 30 and 3000 or length(trim(coalesce((p_data->>'availability'),''))) not between 10 and 1000 or (nullif(trim(coalesce((p_data->>'profile'),'')),'') is not null and (length((p_data->>'profile'))>500 or (p_data->>'profile') !~ '^https://[^[:space:]]+$')) or (nullif((p_data->>'module'),'') is not null and (p_data->>'module') not in ('01','02','03','04','05')) then raise exception 'Check required fields and length limits'; end if;

 if not coalesce((p_data->>'consent')::boolean,false) then raise exception 'Consent is required'; end if;
 if role_key<>'partners' and (coalesce(p_data->>'module','') not in ('01','02','03','04','05') or p_data->>'availability'<>'Confirmed available') then raise exception 'Confirm your availability and module'; end if;
 if p_action='edit' then
 select * into t from private.womate_asia_team_applications where id=rec.application_id and cohort_key='she-leads-asia-c1-2027' and womate_asia_team_applications.role_key=split_part(p_scope,':',2) for update;
 if not found or t.email<>v_email or t.status<>'received' or t.reviewed_by is not null or t.module_confirmed_at is not null then raise exception 'This application is no longer editable'; end if;
 update private.womate_asia_team_applications set full_name=trim(p_data->>'name'),country=trim(p_data->>'country'),organization=trim(p_data->>'organization'),expertise=trim(p_data->>'expertise'),availability=trim(p_data->>'availability'),profile_url=nullif(trim(p_data->>'profile'),''),module_id=nullif(p_data->>'module',''),updated_at=now() where id=t.id;
 v_id:=t.id;
 else
 select id into v_id from private.womate_asia_team_applications x where x.cohort_key='she-leads-asia-c1-2027' and x.role_key=split_part(p_scope,':',2) and x.email=v_email;
 if found then rec.duplicate:=true; else
 if role_key='coordinators' then
 result:=public.womate_asia_team_apply(role_key,p_data->>'name',p_data->>'email',p_data->>'country',p_data->>'organization',p_data->>'expertise',p_data->>'availability',p_data->>'profile',p_data->>'module',true,'');
 else result:=public.womate_asia_team_apply_public(role_key,p_data->>'name',p_data->>'email',p_data->>'country',p_data->>'organization',p_data->>'expertise',p_data->>'availability',p_data->>'profile',p_data->>'module',true,''); end if;
 if not coalesce((result->>'received')::boolean,false) then raise exception 'Application not recorded'; end if;
 select id into v_id from private.womate_asia_team_applications x where x.cohort_key='she-leads-asia-c1-2027' and x.role_key=split_part(p_scope,':',2) and x.email=v_email;
 end if;
 end if;
 else
 if not coalesce((p_data->>'consent')::boolean,false) or length(trim(coalesce(p_data->>'name',''))) not between 2 and 120 or length(trim(coalesce(p_data->>'country',''))) not between 2 and 120 or length(trim(coalesce(p_data->>'expertise',''))) not between 2 and 300 or length(trim(coalesce(p_data->>'course_title',''))) not between 2 and 300 or length(trim(coalesce(p_data->>'message',''))) not between 2 and 6000 or length(trim(coalesce(p_data->>'experience',''))) not between 2 and 6000 or (coalesce(p_data->>'portfolio','')<>'' and (length(p_data->>'portfolio')>1000 or p_data->>'portfolio' !~ '^https?://[^[:space:]]+$')) then raise exception 'Complete the required fields and consent'; end if;
 fields:=jsonb_build_object('name',trim(p_data->>'name'),'email',v_email,'country',trim(p_data->>'country'),'expertise',trim(p_data->>'expertise'),'course_title',trim(p_data->>'course_title'),'message',trim(p_data->>'message'),'experience',trim(p_data->>'experience'),'portfolio',coalesce(p_data->>'portfolio',''),'consent',true);
 if p_action='edit' then
 update private.womate_public_course_proposals set payload=fields,updated_at=now() where id=rec.application_id and email=v_email returning id into v_id;
 if not found then raise exception 'This application is no longer editable'; end if;
 else
 insert into private.womate_public_course_proposals(email,payload) values(v_email,fields) on conflict(email) do nothing returning id into v_id;
 if not found then rec.duplicate:=true; end if;
 end if;
 end if;
 update private.womate_application_receipts set application_id=case when rec.duplicate then null else v_id end,duplicate=rec.duplicate,submitted_at=coalesce(rec.submitted_at,now()) where scope=p_scope and token_hash=h returning * into rec;
 end if;
 if rec.submitted_at is not null and not rec.duplicate then
 editable:=now()<=rec.started_at+interval '24 hours';
 if is_learner then
 select * into a from public.womate_cohort_applications where id=rec.application_id; v_ref:=a.application_reference;
 editable:=editable and a.status='submitted' and a.reviewed_at is null;
 if editable then fields:=jsonb_build_object('full_name',a.full_name,'email',a.email,'phone_whatsapp',a.phone_whatsapp,'gender',a.gender,'nationality',a.nationality,'country',a.country,'city_region',a.city_region,'age_range',a.age_range,'current_status',a.current_status,'university_program',a.university_program,'year_of_study',a.year_of_study,'motivation',a.motivation,'hopes_to_gain',a.hopes_to_gain,'commitment',a.commitment,'committed_all_sessions',a.committed_all_sessions,'heard_about',a.heard_about,'consent',a.consent,'privacy_accepted',a.privacy_accepted,'accuracy_confirmed',a.accuracy_confirmed); end if;
 elsif is_team then
 select * into t from private.womate_asia_team_applications where id=rec.application_id;
 if role_key='coordinators' and not exists(select 1 from auth.users where id=auth.uid() and lower(email)=t.email) then raise exception 'Sign in with your application email'; end if;
 editable:=editable and t.status='received' and t.reviewed_by is null and t.module_confirmed_at is null;
 if editable then fields:=jsonb_build_object('name',t.full_name,'email',t.email,'country',t.country,'organization',t.organization,'expertise',t.expertise,'availability',t.availability,'profile',coalesce(t.profile_url,''),'module',coalesce(t.module_id,''),'consent',true); end if;
 else select * into c from private.womate_public_course_proposals where id=rec.application_id; if editable then fields:=c.payload; end if;
 end if;
 end if;
 return jsonb_build_object('started',true,'received',rec.submitted_at is not null,'already_received',rec.duplicate,'editable',coalesce(editable,false),'edit_until',rec.started_at+interval '24 hours','reference',v_ref,'fields',case when editable then fields else '{}'::jsonb end);
end $$;
revoke all on function public.womate_application_receipt(text,text,text,jsonb) from public;
grant execute on function public.womate_application_receipt(text,text,text,jsonb) to anon,authenticated;
create or replace function public.womate_admin_public_course_proposals() returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from public.canopy_profiles where user_id=auth.uid() and role='admin') then raise exception 'Administrator access required'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('id',id,'submitted_at',submitted_at,'updated_at',updated_at,'payload',payload) order by submitted_at desc) from private.womate_public_course_proposals),'[]'::jsonb);
end $$;
revoke all on function public.womate_admin_public_course_proposals() from public,anon;
grant execute on function public.womate_admin_public_course_proposals() to authenticated;
