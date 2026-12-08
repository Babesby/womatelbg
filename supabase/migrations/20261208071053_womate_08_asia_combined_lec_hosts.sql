alter table private.womate_asia_team_applications drop constraint womate_asia_team_applications_role_key_check, add constraint womate_asia_team_applications_role_key_check check(role_key in ('coordinators','speakers','fellows','partners','hosts'));
alter table private.womate_asia_team_recruitment_settings drop constraint womate_asia_team_recruitment_settings_role_key_check, add constraint womate_asia_team_recruitment_settings_role_key_check check(role_key in ('coordinators','speakers','fellows','partners','hosts'));
insert into private.womate_asia_team_recruitment_settings(role_key) values('hosts') on conflict do nothing;
update private.womate_asia_team_recruitment_settings set enabled=false where role_key in ('fellows','coordinators');
create function public.womate_asia_lec_eligible() returns boolean language sql stable security definer set search_path='' as $$ select coalesce(private.womate_is_verified_graduate(auth.uid()),false) $$;
revoke execute on function public.womate_asia_lec_eligible() from public,anon;
grant execute on function public.womate_asia_lec_eligible() to authenticated;
CREATE OR REPLACE FUNCTION public.womate_asia_team_apply(p_role text, p_name text, p_email text, p_country text, p_organization text, p_expertise text, p_availability text, p_profile text, p_module text, p_consent boolean, p_website text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
if auth.uid() is null or not exists(select 1 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null and lower(u.email)=lower(trim(p_email))) then raise exception 'Sign in with your verified application email'; end if;
if p_role is null or p_role not in ('coordinators','speakers','hosts','partners') then raise exception 'Recruitment pathway retired or invalid'; end if;
if p_role='coordinators' and not coalesce(private.womate_is_verified_graduate(auth.uid()),false) then raise exception 'Verified WOMATE alumni only'; end if;
if coalesce(p_website,'')<>'' or not coalesce(p_consent,false) then raise exception 'Complete the application and privacy consent'; end if;
if not exists(select 1 from private.womate_asia_team_recruitment_settings where role_key=p_role and enabled and (closes_at is null or closes_at>now())) then raise exception 'Recruitment is not currently open'; end if;
if p_email is null or length(p_email)>254 or p_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' or length(trim(coalesce(p_name,''))) not between 2 and 120 or length(trim(coalesce(p_country,''))) not between 2 and 100 or length(trim(coalesce(p_organization,''))) not between 2 and 180 or length(trim(coalesce(p_expertise,''))) not between 30 and 3000 or length(trim(coalesce(p_availability,''))) not between 10 and 1000 or (nullif(trim(coalesce(p_profile,'')),'') is not null and (length(p_profile)>500 or p_profile !~ '^https://[^[:space:]]+$')) then raise exception 'Check required fields and length limits'; end if;
if p_role='coordinators' and (p_module is null or p_module not in ('01','02','03','04','05')) then raise exception 'Choose a module'; end if;
insert into private.womate_asia_team_applications(role_key,full_name,email,country,organization,expertise,availability,profile_url,module_id) values(p_role,trim(p_name),lower(trim(p_email)),trim(p_country),trim(p_organization),trim(p_expertise),trim(p_availability),nullif(trim(coalesce(p_profile,'')),''),nullif(p_module,'')) on conflict(cohort_key,role_key,email) do nothing;
return jsonb_build_object('received',true,'message','Application received or already recorded. WOMATE will contact shortlisted applicants.');
end $function$;
CREATE OR REPLACE FUNCTION public.womate_asia_team_settings(p_role text, p_enabled boolean, p_closes timestamp with time zone)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
if p_role='fellows' then raise exception 'Separate fellow recruitment retired'; end if;
update private.womate_asia_team_recruitment_settings set enabled=coalesce(p_enabled,false),closes_at=p_closes where role_key=p_role;
return found;
end $function$;
CREATE OR REPLACE FUNCTION public.womate_2027_create_staff_code(p_cohort text, p_role text, p_module text, p_email text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_code text; v_id uuid;
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF p_cohort IS NULL OR p_cohort NOT IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') THEN RAISE EXCEPTION 'Unsupported cohort'; END IF;
 IF p_cohort='she-leads-asia-c1-2027' AND p_role='mentor_lead' THEN RAISE EXCEPTION 'Use Learning Experience Coordinator for new Asia appointments'; END IF;
 IF p_email IS NULL OR position('@' in trim(p_email))<2 THEN RAISE EXCEPTION 'Enter intended staff email'; END IF;
 v_code:='W27-'||upper(replace(gen_random_uuid()::text,'-',''))||upper(replace(gen_random_uuid()::text,'-',''));
 INSERT INTO private.womate_2027_staff_codes(cohort_key,staff_role,module_id,intended_email,code_hash,created_by,expires_at)
 VALUES(p_cohort,p_role,p_module,lower(trim(p_email)),encode(sha256(convert_to(v_code,'UTF8')),'hex'),auth.uid(),now()+interval '14 days') RETURNING id INTO v_id;
 RETURN jsonb_build_object('id',v_id,'access_code',v_code,'cohort_key',p_cohort,'staff_role',p_role,'module_id',p_module);
END $function$;
CREATE OR REPLACE FUNCTION public.womate_2027_activate_staff_code(p_code text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE c private.womate_2027_staff_codes%rowtype; v_region text; v_email text;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in first'; END IF;
 SELECT lower(email) INTO v_email FROM auth.users WHERE id=auth.uid() AND email_confirmed_at IS NOT NULL;
 IF v_email IS NULL THEN RAISE EXCEPTION 'Verify your email first'; END IF;
 SELECT * INTO c FROM private.womate_2027_staff_codes WHERE code_hash=encode(sha256(convert_to(upper(trim(p_code)),'UTF8')),'hex') FOR UPDATE;
 IF NOT FOUND OR c.intended_email<>v_email OR c.revoked_at IS NOT NULL OR c.redeemed_at IS NOT NULL OR c.expires_at<=now() THEN RAISE EXCEPTION 'Invalid or expired staff code'; END IF;
 IF c.cohort_key='she-leads-asia-c1-2027' AND c.staff_role='mentor_lead' THEN RAISE EXCEPTION 'Contact WOMATE for a combined coordinator appointment'; END IF;
 SELECT region INTO v_region FROM public.canopy_programme_cohorts WHERE cohort_key=c.cohort_key;
 INSERT INTO public.canopy_cohort_staff_assignments(cohort_key,user_id,staff_role,region_scope,module_id,status)
 VALUES(c.cohort_key,auth.uid(),c.staff_role,v_region,c.module_id,'active')
 ON CONFLICT(cohort_key,user_id,staff_role) DO NOTHING;
 IF NOT FOUND THEN RAISE EXCEPTION 'Existing staff assignment; contact administrator'; END IF;
 UPDATE private.womate_2027_staff_codes SET redeemed_by=auth.uid(),redeemed_at=now() WHERE id=c.id;
 RETURN jsonb_build_object('cohort_key',c.cohort_key,'staff_role',c.staff_role,'module_id',c.module_id);
END $function$;

