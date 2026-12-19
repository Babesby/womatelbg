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
perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('application:team:'||p_role||':'||lower(trim(p_email)),0));
insert into private.womate_asia_team_applications(role_key,full_name,email,country,organization,expertise,availability,profile_url,module_id) values(p_role,trim(p_name),lower(trim(p_email)),trim(p_country),trim(p_organization),trim(p_expertise),trim(p_availability),nullif(trim(coalesce(p_profile,'')),''),nullif(p_module,'')) on conflict(cohort_key,role_key,email) do nothing;
return jsonb_build_object('received',true,'message','Application received or already recorded. WOMATE will contact shortlisted applicants.');
end $function$
;
CREATE OR REPLACE FUNCTION public.womate_asia_team_apply_public(p_role text, p_name text, p_email text, p_country text, p_organization text, p_expertise text, p_availability text, p_profile text, p_module text, p_consent boolean, p_website text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_email text:=lower(trim(p_email)); v_count bigint;
begin
 if p_role is null or p_role not in ('speakers','hosts','partners') then raise exception 'This recruitment pathway requires an authorised application'; end if;
 if not coalesce(p_consent,false) or coalesce(p_website,'')<>'' then raise exception 'Complete the application and privacy consent'; end if;
 if not exists(select 1 from private.womate_asia_team_recruitment_settings where role_key=p_role and enabled and (closes_at is null or closes_at>now())) then raise exception 'Recruitment is not currently open'; end if;
 if v_email is null or length(v_email)>254 or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' or length(trim(coalesce(p_name,''))) not between 2 and 120 or length(trim(coalesce(p_country,''))) not between 2 and 100 or length(trim(coalesce(p_organization,''))) not between 2 and 180 or length(trim(coalesce(p_expertise,''))) not between 30 and 3000 or length(trim(coalesce(p_availability,''))) not between 10 and 1000 or (nullif(trim(coalesce(p_profile,'')),'') is not null and (length(p_profile)>500 or p_profile !~ '^https://[^[:space:]]+$')) or (nullif(p_module,'') is not null and p_module not in ('01','02','03','04','05')) then raise exception 'Check required fields and length limits'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('application:team:'||p_role||':'||v_email,0));
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('womate-asia-public-recruitment:'||p_role,0));
 -- Bound anonymous write volume. The existing unique index prevents duplicate emails per pathway.
 select count(*) into v_count from private.womate_asia_team_applications where cohort_key='she-leads-asia-c1-2027' and role_key=p_role and created_at>=now()-interval '1 hour';
 if v_count>=100 then raise exception 'Recruitment is temporarily busy. Please try again later'; end if;
 select count(*) into v_count from private.womate_asia_team_applications where cohort_key='she-leads-asia-c1-2027' and role_key=p_role and created_at>=now()-interval '24 hours';
 if v_count>=400 then raise exception 'Recruitment is temporarily busy. Please try again later'; end if;
 insert into private.womate_asia_team_applications(cohort_key,role_key,full_name,email,country,organization,expertise,availability,profile_url,module_id,email_verified_at)
 values('she-leads-asia-c1-2027',p_role,trim(p_name),v_email,trim(p_country),trim(p_organization),trim(p_expertise),trim(p_availability),nullif(trim(coalesce(p_profile,'')),''),nullif(p_module,''),null)
 on conflict(cohort_key,role_key,email) do nothing;
 return jsonb_build_object('received',true,'message','Thank you. Your application has been received or already recorded. WOMATE may contact you to confirm your email and next steps.');
end $function$
;