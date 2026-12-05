create or replace function private.womate_is_verified_graduate(p_user uuid)
returns boolean language sql stable security definer set search_path to '' as $$
select p_user is not null and (
exists(select 1 from public.canopy_graduation_2026_approvals x where x.user_id=p_user and x.graduated=true)
or exists(select 1 from public.womate_c2_graduation_release x where x.user_id=p_user)
or exists(select 1 from public.canopy_certificates c where c.user_id=p_user and (c.cohort_key='she-leads-climate-c2-2026' or (c.course_slug='she-leads' and c.cohort_name='Cohort 2 · 2026')))
or exists(select 1 from public.canopy_certificates c
join private.womate_2027_credentials v on v.certificate_id=c.id
join public.canopy_2027_certificate_reviews r on r.cohort_key=c.cohort_key and r.user_id=c.user_id
join public.canopy_programme_cohorts pc on pc.cohort_key=c.cohort_key
join public.canopy_cohort_memberships m on m.cohort_key=c.cohort_key and m.user_id=c.user_id
where c.user_id=p_user and c.cohort_key in ('she-leads-climate-c3-2027','she-leads-asia-c1-2027') and pc.cohort_year=2027 and m.status='active' and r.eligibility_approved is true and v.revoked_at is null and (now() at time zone 'UTC')::date >= (pc.delivery_rules->>'graduation_date')::date)
);
$$;
create or replace function public.womate_my_alumni_status()
returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare v_eligible boolean := false; v_latest public.womate_alumni_checkins%rowtype;
begin
if auth.uid() is null then return jsonb_build_object('eligible',false); end if;
v_eligible := private.womate_is_verified_graduate(auth.uid());
if v_eligible then select * into v_latest from public.womate_alumni_checkins where user_id=auth.uid() order by submitted_at desc,updated_at desc limit 1; end if;
return jsonb_build_object('eligible',v_eligible,'latest_period',case when v_latest.id is null then null else v_latest.period end,'latest_submitted_at',case when v_latest.id is null then null else v_latest.submitted_at end);
end;
$$;
