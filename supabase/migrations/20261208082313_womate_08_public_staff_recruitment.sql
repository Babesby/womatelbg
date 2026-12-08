alter table private.womate_asia_team_applications add column email_verified_at timestamptz;
update private.womate_asia_team_applications set email_verified_at=created_at where cohort_key='she-leads-asia-c1-2027';
alter table private.womate_asia_team_applications alter column email_verified_at set default now();
create function public.womate_asia_team_apply_public(p_role text,p_name text,p_email text,p_country text,p_organization text,p_expertise text,p_availability text,p_profile text,p_module text,p_consent boolean,p_website text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare v_email text:=lower(trim(p_email)); v_count bigint;
begin
 if p_role is null or p_role not in ('speakers','hosts','partners') then raise exception 'This recruitment pathway requires an authorised application'; end if;
 if not coalesce(p_consent,false) or coalesce(p_website,'')<>'' then raise exception 'Complete the application and privacy consent'; end if;
 if not exists(select 1 from private.womate_asia_team_recruitment_settings where role_key=p_role and enabled and (closes_at is null or closes_at>now())) then raise exception 'Recruitment is not currently open'; end if;
 if v_email is null or length(v_email)>254 or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' or length(trim(coalesce(p_name,''))) not between 2 and 120 or length(trim(coalesce(p_country,''))) not between 2 and 100 or length(trim(coalesce(p_organization,''))) not between 2 and 180 or length(trim(coalesce(p_expertise,''))) not between 30 and 3000 or length(trim(coalesce(p_availability,''))) not between 10 and 1000 or (nullif(trim(coalesce(p_profile,'')),'') is not null and (length(p_profile)>500 or p_profile !~ '^https://[^[:space:]]+$')) or (nullif(p_module,'') is not null and p_module not in ('01','02','03','04','05')) then raise exception 'Check required fields and length limits'; end if;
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
end $$;
revoke all on function public.womate_asia_team_apply_public(text,text,text,text,text,text,text,text,text,boolean,text) from public,anon,authenticated;
grant execute on function public.womate_asia_team_apply_public(text,text,text,text,text,text,text,text,text,boolean,text) to anon,authenticated;
create function public.womate_asia_team_confirm_email(p_id uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 update private.womate_asia_team_applications set email_verified_at=now(),reviewed_by=auth.uid(),updated_at=now() where id=p_id and cohort_key='she-leads-asia-c1-2027' and role_key in ('speakers','hosts','partners') and status='received' and email_verified_at is null;
 return found;
end $$;
revoke all on function public.womate_asia_team_confirm_email(uuid) from public,anon,authenticated;
grant execute on function public.womate_asia_team_confirm_email(uuid) to authenticated;
create function private.womate_asia_team_require_confirmed_email() returns trigger language plpgsql set search_path='' as $$
begin
 if new.cohort_key='she-leads-asia-c1-2027' and new.status is distinct from old.status and new.status in ('shortlisted','selected','accepted','appointed') and new.email_verified_at is null then raise exception 'Confirm applicant email ownership before progressing recruitment'; end if;
 return new;
end $$;
revoke all on function private.womate_asia_team_require_confirmed_email() from public,anon,authenticated;
create trigger womate_asia_team_require_confirmed_email before update of status on private.womate_asia_team_applications for each row execute function private.womate_asia_team_require_confirmed_email();
