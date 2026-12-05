create table private.womate_2027_credentials(
 certificate_id uuid primary key references public.canopy_certificates(id) on delete restrict,
 code text not null unique,
 recipient_name text not null check(length(recipient_name) between 2 and 180),
 revoked_at timestamptz,
 created_at timestamptz not null default now()
);
alter table private.womate_2027_credentials enable row level security;
revoke all on private.womate_2027_credentials from public,anon,authenticated;
create function private.womate_2027_register_credential() returns trigger language plpgsql security definer set search_path='' as $$
declare nm text; prefix text; rules jsonb; l int; a int; att int;
begin
 if new.cohort_key not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') or new.course_slug<>'she-leads' then return new; end if;
 if auth.uid() is null or not coalesce(public.canopy_is_womate_admin(auth.uid()),false) then raise exception 'Admin required'; end if;
 if not exists(select 1 from public.canopy_2027_certificate_reviews r where r.cohort_key=new.cohort_key and r.user_id=new.user_id and r.eligibility_approved) then raise exception 'Eligibility approval required'; end if;
 if not coalesce(public.canopy_27_member(new.cohort_key,new.user_id),false) then raise exception 'Active cohort membership required'; end if;
 select delivery_rules into rules from public.canopy_programme_cohorts where cohort_key=new.cohort_key and cohort_year=2027;
 select count(distinct lesson_id) into l from public.canopy_2027_lesson_progress where cohort_key=new.cohort_key and user_id=new.user_id and lesson_id ~ '^0[1-5][.][1-4]$';
 select count(distinct module_id) into a from public.canopy_2027_submissions where cohort_key=new.cohort_key and user_id=new.user_id and status='approved' and module_id ~ '^0[1-5]$';
 select count(distinct module_id) into att from public.canopy_cohort_live_attendance where cohort_key=new.cohort_key and user_id=new.user_id and attended and module_id ~ '^0[1-5]$';
 if rules is null or l<coalesce((rules->>'certificate_required_lessons')::int,20) or a<coalesce((rules->>'certificate_required_assignments')::int,5) or att<coalesce((rules->>'certificate_required_live_attendance')::int,5) or not coalesce(private.canopy_27_has_selection_code(new.cohort_key,new.user_id),false) then raise exception 'Graduation requirements not met'; end if;
 select btrim(full_name) into nm from public.canopy_profiles where user_id=new.user_id;
 if length(coalesce(nm,'')) not between 2 and 180 then raise exception 'Valid recipient name required'; end if;
 prefix:=case when new.cohort_key='she-leads-asia-c1-2027' then 'SLAS01' else 'SLAF03' end;
 insert into private.womate_2027_credentials(certificate_id,code,recipient_name) values(new.id,prefix||'-2027-'||upper(replace(gen_random_uuid()::text,'-','')),nm) on conflict(certificate_id) do nothing;
 return new;
end $$;
revoke all on function private.womate_2027_register_credential() from public,anon,authenticated;
create trigger womate_2027_register_credential after insert or update of drive_url on public.canopy_certificates for each row execute function private.womate_2027_register_credential();
create function public.womate_verify_certificate_2027(p_code text) returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce((select jsonb_build_object('found',true,'certificate_id',v.code,'recipient_name',v.recipient_name,'programme_name','She Leads Climate Mentorship Programme','cohort',c.cohort_name,'award_type','completion','issued_at',c.issued_at,'status',case when v.revoked_at is not null or not coalesce(r.eligibility_approved,false) then 'revoked' else 'issued' end)
 from private.womate_2027_credentials v join public.canopy_certificates c on c.id=v.certificate_id join public.canopy_programme_cohorts pc on pc.cohort_key=c.cohort_key left join public.canopy_2027_certificate_reviews r on r.cohort_key=c.cohort_key and r.user_id=c.user_id where v.code=upper(btrim(coalesce(p_code,''))) and (now() at time zone 'UTC')::date >= (pc.delivery_rules->>'graduation_date')::date),jsonb_build_object('found',false))
$$;
revoke all on function public.womate_verify_certificate_2027(text) from public;
grant execute on function public.womate_verify_certificate_2027(text) to anon,authenticated;
create function public.canopy_27_my_credential(p_cohort text) returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce((select jsonb_build_object('code',v.code,'status','issued') from private.womate_2027_credentials v join public.canopy_certificates c on c.id=v.certificate_id join public.canopy_2027_certificate_reviews r on r.cohort_key=c.cohort_key and r.user_id=c.user_id join public.canopy_programme_cohorts pc on pc.cohort_key=c.cohort_key where c.user_id=auth.uid() and c.cohort_key=p_cohort and public.canopy_27_member(p_cohort,auth.uid()) and r.eligibility_approved and v.revoked_at is null and (now() at time zone 'UTC')::date >= (pc.delivery_rules->>'graduation_date')::date limit 1),'{}'::jsonb)
$$;
revoke all on function public.canopy_27_my_credential(text) from public,anon;
grant execute on function public.canopy_27_my_credential(text) to authenticated;
;
