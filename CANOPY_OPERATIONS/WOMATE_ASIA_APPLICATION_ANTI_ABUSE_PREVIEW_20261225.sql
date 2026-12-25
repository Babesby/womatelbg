-- PREVIEW ONLY. Do not run on production without explicit approval, a backup,
-- isolated database regression testing and confirmation of all legacy consumers.
-- Source: production function definitions inspected read-only on 25 Dec 2026.
-- This does not implement email verification or change any application deadlines.
begin;

create table if not exists private.womate_asia_application_rate_secret (
 singleton boolean primary key default true check (singleton),
 secret bytea not null
);
alter table private.womate_asia_application_rate_secret enable row level security;
revoke all on private.womate_asia_application_rate_secret from public, anon, authenticated;
insert into private.womate_asia_application_rate_secret(singleton,secret)
values (true,extensions.gen_random_bytes(32)) on conflict(singleton) do nothing;

create table if not exists private.womate_asia_application_rate_buckets (
 dimension text not null check(dimension in ('global','receipt','network_signal')),
 bucket_start timestamptz not null,
 key_hash text not null,
 attempts integer not null default 0 check(attempts between 0 and 1000000),
 primary key(dimension,bucket_start,key_hash)
);
alter table private.womate_asia_application_rate_buckets enable row level security;
revoke all on private.womate_asia_application_rate_buckets from public, anon, authenticated;
create index if not exists womate_asia_application_rate_buckets_age_idx
on private.womate_asia_application_rate_buckets(bucket_start);

create or replace function private.womate_asia_application_rate_bump(
 p_dimension text,p_bucket timestamptz,p_value text
) returns integer language plpgsql security invoker set search_path='' as $$
declare v_count integer; v_secret bytea;
begin
 select secret into strict v_secret from private.womate_asia_application_rate_secret where singleton;
 insert into private.womate_asia_application_rate_buckets as b(dimension,bucket_start,key_hash,attempts)
 values(p_dimension,p_bucket,encode(extensions.hmac(convert_to(p_dimension||'|'||extract(epoch from p_bucket)::bigint::text||'|'||p_value,'UTF8'),v_secret,'sha256'),'hex'),1)
 on conflict(dimension,bucket_start,key_hash) do update
 set attempts=least(b.attempts+1,1000000)
 returning attempts into v_count;
 return v_count;
end $$;
revoke all on function private.womate_asia_application_rate_bump(text,timestamptz,text) from public,anon,authenticated;

-- IP-like request metadata is advisory ONLY, may be absent or spoofed, and never denies an application.
-- No raw network address, email or receipt token is stored in a rate bucket.
create or replace function private.womate_asia_application_rate_check(p_token text)
returns boolean language plpgsql security invoker set search_path='' as $$
declare
 v_bucket timestamptz:=date_bin(interval '10 minutes',clock_timestamp(),'2000-01-01 00:00:00+00'::timestamptz);
 v_headers jsonb; v_network text; v_global integer; v_receipt integer;
begin
 -- Prune once per active bucket instead of repeating cleanup on every submission.
 v_global:=private.womate_asia_application_rate_bump('global',v_bucket,'all');
 if v_global=1 then delete from private.womate_asia_application_rate_buckets where bucket_start<clock_timestamp()-interval '48 hours'; end if;
 if v_global>5000 then return false; end if;
 v_receipt:=private.womate_asia_application_rate_bump('receipt',v_bucket,p_token);
 begin
  v_headers:=coalesce(nullif(current_setting('request.headers',true),''),'{}')::jsonb;
  v_network:=host(trim(split_part(coalesce(v_headers->>'cf-connecting-ip',v_headers->>'x-forwarded-for',''),',',1))::inet);
 exception when others then v_network:=null;
 end;
 if v_network is not null then perform private.womate_asia_application_rate_bump('network_signal',v_bucket,v_network); end if;
 return v_receipt<=8;
end $$;
revoke all on function private.womate_asia_application_rate_check(text) from public,anon,authenticated;


-- Syntax validation only: permit personal, institutional and work domains, including punycode.
-- No DNS, SMTP, email verification, provider allowlist or external request.
create or replace function private.womate_asia_valid_email(p_email text)
returns boolean language sql immutable security invoker set search_path='' as $valid_email$
 select coalesce(
  length(trim(p_email)) between 3 and 254
  and length(split_part(trim(p_email),'@',1)) between 1 and 64
  and trim(p_email) ~ $email$^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+([.][A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?([.][A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*[.]([A-Za-z]{2,63}|[xX][nN]--[A-Za-z0-9]([A-Za-z0-9-]{0,57}[A-Za-z0-9])?)$$email$,
  false
 );
$valid_email$;
revoke all on function private.womate_asia_valid_email(text) from public,anon,authenticated;

-- Match all three independently provided details: name, phone, city/region. Country is never a duplicate signal.
create or replace function private.womate_asia_identity_name(p_value text)
returns text language sql immutable security invoker set search_path='' as $$
 select lower(trim(regexp_replace(coalesce(p_value,''),'[[:space:]]+',' ','g')));
$$;
create or replace function private.womate_asia_identity_phone(p_value text)
returns text language sql immutable security invoker set search_path='' as $$
 select regexp_replace(regexp_replace(coalesce(p_value,''),'[^0-9]','','g'),'^00','');
$$;
revoke all on function private.womate_asia_identity_name(text) from public,anon,authenticated;
revoke all on function private.womate_asia_identity_phone(text) from public,anon,authenticated;

-- Nonunique expression index: preserves historical records, and makes exact match lookup inexpensive.
create index if not exists womate_asia_active_identity_city_idx
 on public.womate_cohort_applications(
  private.womate_asia_identity_name(full_name),
  private.womate_asia_identity_phone(phone_whatsapp),
  private.womate_asia_identity_name(city_region))
 where cohort_key='she-leads-asia-c1-2027' and status<>'withdrawn';

create or replace function private.womate_asia_guard_matching_application(
 p_name text,p_phone text,p_city text,p_exclude uuid default null
) returns void language plpgsql security invoker set search_path='' as $$
declare
 v_name text:=private.womate_asia_identity_name(p_name);
 v_phone text:=private.womate_asia_identity_phone(p_phone);
 v_city text:=private.womate_asia_identity_name(p_city);
begin
 -- An applicant editing other fields on an existing receipt must not be locked out by a legacy match.
 if p_exclude is not null and exists (
  select 1 from public.womate_cohort_applications x where x.id=p_exclude
  and private.womate_asia_identity_name(x.full_name)=v_name
  and private.womate_asia_identity_phone(x.phone_whatsapp)=v_phone
  and private.womate_asia_identity_name(x.city_region)=v_city
 ) then return; end if;
 if length(v_phone)<7 then raise exception 'Enter a valid phone or WhatsApp number'; end if;
 if length(v_name)<2 or length(v_city)<1 then raise exception 'Enter your full name and city or region'; end if;
 perform pg_advisory_xact_lock(hashtextextended('asia-application-identity:'||jsonb_build_array(v_name,v_phone,v_city)::text,0));
 if exists (
  select 1 from public.womate_cohort_applications x
  where x.cohort_key='she-leads-asia-c1-2027' and x.status<>'withdrawn'
  and (p_exclude is null or x.id<>p_exclude)
  and private.womate_asia_identity_name(x.full_name)=v_name
  and private.womate_asia_identity_phone(x.phone_whatsapp)=v_phone
  and private.womate_asia_identity_name(x.city_region)=v_city
 ) then raise exception 'Possible duplicate application: please use your original application or contact WOMATE if this is your first submission.'; end if;
end $$;
revoke all on function private.womate_asia_guard_matching_application(text,text,text,uuid) from public,anon,authenticated;

-- Keep existing business logic; private implementations are not executable by public clients.
CREATE OR REPLACE FUNCTION private.womate_asia_submit_inner(p_cohort text, p_full_name text, p_email text, p_phone_whatsapp text, p_gender text, p_nationality text, p_country text, p_city_region text, p_age_range text, p_current_status text, p_university_program text, p_year_of_study text, p_motivation text, p_hopes_to_gain text, p_commitment text, p_committed_all_sessions boolean, p_heard_about text, p_consent boolean, p_privacy_accepted boolean, p_accuracy_confirmed boolean, p_website text DEFAULT ''::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  c public.canopy_programme_cohorts%rowtype;
  a jsonb; v_email text; v_ref text; v_id uuid;
begin
  if length(trim(coalesce(p_website,'')))>0 then
    return jsonb_build_object('ok',true,'message','Application received.');
  end if;

  select * into c from public.canopy_programme_cohorts where cohort_key=p_cohort;
  if not found or c.cohort_year<2027 then raise exception 'Applications are unavailable for this cohort'; end if;

  a:=coalesce(c.delivery_rules->'admissions','{}'::jsonb);
  if not coalesce((a->>'is_open')::boolean,false) then raise exception 'Applications are not open for this cohort'; end if;
  if nullif(a->>'application_opens_at','') is not null and now() < (a->>'application_opens_at')::timestamptz then raise exception 'Applications have not opened yet'; end if;
  if nullif(a->>'application_closes_at','') is not null and now() > (a->>'application_closes_at')::timestamptz then raise exception 'Applications are closed'; end if;

  v_email:=lower(trim(coalesce(p_email,'')));
  if position('@' in v_email)<2 then raise exception 'Enter a valid email address'; end if;
  if p_cohort='she-leads-asia-c1-2027' and not private.womate_asia_valid_email(v_email) then raise exception 'Enter a valid personal or work email address'; end if;
  if length(trim(coalesce(p_full_name,''))) not between 2 and 120 then raise exception 'Enter your full name'; end if;
  if length(trim(coalesce(p_phone_whatsapp,''))) not between 6 and 40 then raise exception 'Enter your phone or WhatsApp number'; end if;
  if coalesce(p_gender,'') not in ('Female','Male','Other','Prefer not to say') then raise exception 'Choose a valid gender option'; end if;
  if length(trim(coalesce(p_nationality,''))) not between 2 and 120 then raise exception 'Enter your nationality'; end if;
  if length(trim(coalesce(p_country,''))) not between 2 and 120 then raise exception 'Enter your country of residence'; end if;
  if coalesce(p_age_range,'') not in ('18–20','21–25','26–30','31+') then raise exception 'Choose an age range'; end if;
  if length(trim(coalesce(p_current_status,'')))<2 then raise exception 'Choose your current status'; end if;
  if length(trim(coalesce(p_motivation,'')))<120 then raise exception 'Please expand your motivation'; end if;
  if length(trim(coalesce(p_hopes_to_gain,'')))<40 then raise exception 'Tell us what you hope to gain'; end if;
  if length(trim(coalesce(p_commitment,'')))<20 then raise exception 'Please confirm how you will commit to the programme'; end if;
  if not coalesce(p_committed_all_sessions,false) then raise exception 'Applicants must commit to all programme sessions and assignments'; end if;
  if length(trim(coalesce(p_heard_about,'')))<2 then raise exception 'Tell us how you heard about the programme'; end if;
  if not coalesce(p_consent,false) or not coalesce(p_privacy_accepted,false) or not coalesce(p_accuracy_confirmed,false) then
    raise exception 'Consent, privacy acknowledgement and applicant declaration are required';
  end if;

  if exists(
    select 1 from public.womate_cohort_applications x
    where x.cohort_key=p_cohort and lower(x.email)=v_email and x.status<>'withdrawn'
  ) then raise exception 'An application for this email has already been received'; end if;

  if p_cohort='she-leads-asia-c1-2027' then perform private.womate_asia_guard_matching_application(p_full_name,p_phone_whatsapp,p_city_region,null); end if;
  v_ref:='WOM-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,10));

  insert into public.womate_cohort_applications(
    application_reference,cohort_key,full_name,email,phone_whatsapp,gender,nationality,
    country,city_region,age_range,current_status,university_program,year_of_study,
    climate_focus,motivation,experience,hopes_to_gain,commitment,committed_all_sessions,
    heard_about,consent,privacy_accepted,accuracy_confirmed
  ) values (
    v_ref,p_cohort,trim(p_full_name),v_email,trim(p_phone_whatsapp),p_gender,trim(p_nationality),
    trim(p_country),nullif(trim(coalesce(p_city_region,'')),''),
    p_age_range,trim(p_current_status),nullif(trim(coalesce(p_university_program,'')),''),
    nullif(trim(coalesce(p_year_of_study,'')),''),
    trim(p_motivation),trim(p_motivation),
    coalesce(nullif(trim(coalesce(p_university_program,'')),''),'Not provided'),
    trim(p_hopes_to_gain),trim(p_commitment),true,trim(p_heard_about),true,true,true
  ) returning id into v_id;

  return jsonb_build_object('ok',true,'application_id',v_id,'reference',v_ref,'status','submitted','message','Application received.');
end
$function$;
revoke all on function private.womate_asia_submit_inner(text,text,text,text,text,text,text,text,text,text,text,text,text,text,text,boolean,text,boolean,boolean,boolean,text) from public,anon,authenticated;

CREATE OR REPLACE FUNCTION private.womate_asia_receipt_inner(p_scope text, p_token text, p_action text, p_data jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
 if p_scope='she-leads-asia-c1-2027' and not private.womate_asia_valid_email(v_email) then raise exception 'Enter a valid personal or work email address'; end if;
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
 if p_scope='she-leads-asia-c1-2027' then perform private.womate_asia_guard_matching_application(p_data->>'full_name',p_data->>'phone_whatsapp',p_data->>'city_region',a.id); end if;
 update public.womate_cohort_applications set full_name=trim(coalesce(p_data->>'full_name','')),phone_whatsapp=trim(coalesce(p_data->>'phone_whatsapp','')),gender=trim(coalesce(p_data->>'gender','')),nationality=trim(coalesce(p_data->>'nationality','')),country=trim(coalesce(p_data->>'country','')),city_region=trim(coalesce(p_data->>'city_region','')),age_range=trim(coalesce(p_data->>'age_range','')),current_status=trim(coalesce(p_data->>'current_status','')),university_program=trim(coalesce(p_data->>'university_program','')),year_of_study=trim(coalesce(p_data->>'year_of_study','')),motivation=trim(coalesce(p_data->>'motivation','')),hopes_to_gain=trim(coalesce(p_data->>'hopes_to_gain','')),commitment=trim(coalesce(p_data->>'commitment','')),heard_about=trim(coalesce(p_data->>'heard_about','')),climate_focus=trim(p_data->>'motivation'),experience=coalesce(nullif(trim(p_data->>'university_program'),''),'Not provided'),updated_at=now() where id=a.id;
 v_id:=a.id;
 else
 select id into v_id from public.womate_cohort_applications where cohort_key=p_scope and lower(email)=v_email and status<>'withdrawn' limit 1;
 if found then rec.duplicate:=true; else
 result:=private.womate_asia_submit_inner(p_scope,coalesce(p_data->>'full_name',''),coalesce(p_data->>'email',''),coalesce(p_data->>'phone_whatsapp',''),coalesce(p_data->>'gender',''),coalesce(p_data->>'nationality',''),coalesce(p_data->>'country',''),coalesce(p_data->>'city_region',''),coalesce(p_data->>'age_range',''),coalesce(p_data->>'current_status',''),coalesce(p_data->>'university_program',''),coalesce(p_data->>'year_of_study',''),coalesce(p_data->>'motivation',''),coalesce(p_data->>'hopes_to_gain',''),coalesce(p_data->>'commitment',''),coalesce((p_data->>'committed_all_sessions')::boolean,false),coalesce(p_data->>'heard_about',''),coalesce((p_data->>'consent')::boolean,false),coalesce((p_data->>'privacy_accepted')::boolean,false),coalesce((p_data->>'accuracy_confirmed')::boolean,false),coalesce(p_data->>'website',''));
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
end $function$;
revoke all on function private.womate_asia_receipt_inner(text,text,text,jsonb) from public,anon,authenticated;

-- Preserve direct legacy behaviour for other cohorts; Asia must use its receipt workflow.
create or replace function public.womate_submit_cohort_application_v2(p_cohort text, p_full_name text, p_email text, p_phone_whatsapp text, p_gender text, p_nationality text, p_country text, p_city_region text, p_age_range text, p_current_status text, p_university_program text, p_year_of_study text, p_motivation text, p_hopes_to_gain text, p_commitment text, p_committed_all_sessions boolean, p_heard_about text, p_consent boolean, p_privacy_accepted boolean, p_accuracy_confirmed boolean, p_website text DEFAULT ''::text)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if p_cohort='she-leads-asia-c1-2027' then
  raise exception 'Please submit through the Asia programme application form.';
 end if;
 return private.womate_asia_submit_inner(p_cohort,p_full_name,p_email,p_phone_whatsapp,p_gender,p_nationality,p_country,p_city_region,p_age_range,p_current_status,p_university_program,p_year_of_study,p_motivation,p_hopes_to_gain,p_commitment,p_committed_all_sessions,p_heard_about,p_consent,p_privacy_accepted,p_accuracy_confirmed,p_website);
end $$;
revoke all on function public.womate_submit_cohort_application_v2(text,text,text,text,text,text,text,text,text,text,text,text,text,text,text,boolean,text,boolean,boolean,boolean,text) from public;
grant execute on function public.womate_submit_cohort_application_v2(text,text,text,text,text,text,text,text,text,text,text,text,text,text,text,boolean,text,boolean,boolean,boolean,text) to anon,authenticated;

-- Preserve current status, start, edit window, and all other pathways.
-- Catch business errors in a subtransaction so a denied/invalid submission still counts.
create or replace function public.womate_application_receipt(p_scope text,p_token text,p_action text,p_data jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if p_scope='she-leads-asia-c1-2027' and p_action in ('submit','edit') then
  if p_token is null or p_token !~ '^[a-f0-9]{64}$' then return jsonb_build_object('application_error','Invalid application request'); end if;
  if not private.womate_asia_application_rate_check(p_token) then
   return jsonb_build_object('application_error','Too many attempts. Please wait a few minutes and try again.');
  end if;
  begin
   return private.womate_asia_receipt_inner(p_scope,p_token,p_action,p_data);
  exception when raise_exception then
   return jsonb_build_object('application_error',sqlerrm);
  when others then
   return jsonb_build_object('application_error','Unable to complete the application. Please try again.');
  end;
 end if;
 return private.womate_asia_receipt_inner(p_scope,p_token,p_action,p_data);
end $$;
revoke all on function public.womate_application_receipt(text,text,text,jsonb) from public;
grant execute on function public.womate_application_receipt(text,text,text,jsonb) to anon,authenticated;
commit;
