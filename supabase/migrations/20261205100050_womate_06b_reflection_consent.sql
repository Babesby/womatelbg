alter table public.canopy_graduation_2027_reflections add column if not exists publication_consent boolean not null default false;
alter table public.canopy_graduation_2027_reflections enable row level security;
revoke all on public.canopy_graduation_2027_reflections from anon, authenticated;
create or replace function public.canopy_27_graduation_reflect(p_cohort text,p_name text,p_reflection text,p_consent boolean)
returns boolean language plpgsql security definer set search_path to '' as $$
declare me uuid:=auth.uid(); info jsonb;
begin
if me is null then raise exception 'Sign in required'; end if;
info:=public.canopy_27_graduation_view(p_cohort);
if not coalesce((info->>'can_enter')::boolean,false) then raise exception 'Verified graduation required'; end if;
if p_consent is distinct from true then raise exception 'Publication consent required'; end if;
if length(btrim(coalesce(p_name,''))) not between 2 and 100 or length(btrim(coalesce(p_reflection,''))) not between 30 and 1200 then raise exception 'Invalid reflection'; end if;
insert into public.canopy_graduation_2027_reflections(cohort_key,user_id,display_name,reflection,publication_consent)
values(p_cohort,me,btrim(p_name),btrim(p_reflection),true)
on conflict(cohort_key,user_id) do update set display_name=excluded.display_name,reflection=excluded.reflection,publication_consent=true,moderation='pending',reviewer_id=null,reviewed_at=null,updated_at=now();
return true;
end $$;
revoke execute on function public.canopy_27_graduation_reflect(text,text,text,boolean) from public,anon;
grant execute on function public.canopy_27_graduation_reflect(text,text,text,boolean) to authenticated;
create or replace function public.canopy_27_graduation_reflect(p_cohort text,p_name text,p_reflection text)
returns boolean language plpgsql security definer set search_path to '' as $$ begin raise exception 'Please refresh and confirm publication consent'; end $$;
create or replace function public.canopy_27_my_reflection(p_cohort text)
returns jsonb language plpgsql stable security definer set search_path to '' as $$
begin
if auth.uid() is null or not public.canopy_27_member(p_cohort,auth.uid()) then raise exception 'Cohort access required'; end if;
return coalesce((select jsonb_build_object('display_name',display_name,'reflection',reflection,'state',moderation,'consent',publication_consent) from public.canopy_graduation_2027_reflections where cohort_key=p_cohort and user_id=auth.uid()),'{}'::jsonb);
end $$;
revoke execute on function public.canopy_27_my_reflection(text) from public,anon;
grant execute on function public.canopy_27_my_reflection(text) to authenticated;
create or replace function public.canopy_27_admin_moderate_graduation_reflection(p_cohort text,p_user uuid,p_state text)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin only'; end if;
if p_state is null or p_state not in ('pending','approved','rejected') then raise exception 'Invalid decision'; end if;
update public.canopy_graduation_2027_reflections set moderation=p_state,reviewed_at=now(),reviewer_id=auth.uid() where cohort_key=p_cohort and user_id=p_user and (p_state<>'approved' or publication_consent);
return found;
end $$;
create or replace function public.canopy_27_withdraw_reflection(p_cohort text)
returns boolean language plpgsql security definer set search_path to '' as $$
begin
if auth.uid() is null then raise exception 'Sign in required'; end if;
update public.canopy_graduation_2027_reflections set publication_consent=false,moderation='pending',updated_at=now() where cohort_key=p_cohort and user_id=auth.uid();
return found;
end $$;
revoke execute on function public.canopy_27_withdraw_reflection(text) from public,anon;
grant execute on function public.canopy_27_withdraw_reflection(text) to authenticated;
