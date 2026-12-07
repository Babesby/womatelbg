create table private.canopy_2027_spotlight (
submission_id uuid primary key references public.canopy_2027_submissions(id),
category text not null check(category in ('emerging_leadership','strongest_insight','local_application','policy_idea','canopycanvas','other')),
note text not null default '' check(length(note)<=600),
status text not null check(status in ('nominated','shortlisted','featured','closed')),
updated_by uuid not null,updated_at timestamptz not null default now()
);
alter table private.canopy_2027_spotlight enable row level security;
revoke all on private.canopy_2027_spotlight from public,anon,authenticated;
create function public.canopy_27_my_spotlight(p_cohort text) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
if auth.uid() is null or not coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) then raise exception 'Active cohort membership required'; end if;
return coalesce((select jsonb_agg(jsonb_build_object('module_id',s.module_id,'category',n.category,'note',n.note) order by s.module_id) from private.canopy_2027_spotlight n join public.canopy_2027_submissions s on s.id=n.submission_id where s.cohort_key=p_cohort and s.user_id=auth.uid() and s.status='approved' and n.status='featured'),'[]'::jsonb);
end $$;
revoke execute on function public.canopy_27_my_spotlight(text) from public,anon;
grant execute on function public.canopy_27_my_spotlight(text) to authenticated;
