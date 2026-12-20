-- Recognition and media permissions remain separate from grading and public publication.
create table if not exists private.canopy_2027_spotlight_media (
 submission_id uuid primary key references public.canopy_2027_submissions(id) on delete cascade,
 loved boolean not null default false,
 image_url text,
 consent_at timestamptz,
 media_status text not null default 'missing' check(media_status in ('missing','pending','approved','rejected','withdrawn')),
 review_note text,
 reviewed_by uuid,
 reviewed_at timestamptz,
 updated_at timestamptz not null default now()
);
alter table private.canopy_2027_spotlight_media enable row level security;
revoke all on private.canopy_2027_spotlight_media from public,anon,authenticated;
CREATE OR REPLACE FUNCTION public.canopy_27_spotlight_admin(p_cohort text, p_module text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
if p_cohort is null or p_cohort not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') or p_module is null or p_module !~ '^0[1-5]$' then raise exception 'Invalid cohort/module'; end if;
return coalesce((select jsonb_agg(to_jsonb(q)) from (select s.id,s.module_id,p.full_name,s.score,s.feedback,s.response,s.evidence_url,s.speaker_url, (s.reviewed_by is not null and s.reviewed_at is not null and (coalesce(s.feedback,'') like '%❤%' or coalesce(med.loved,false))) as loved,med.image_url,med.media_status,med.consent_at,med.review_note,n.category,n.note,n.status from public.canopy_2027_submissions s join public.canopy_profiles p on p.user_id=s.user_id left join private.canopy_2027_spotlight n on n.submission_id=s.id left join private.canopy_2027_spotlight_media med on med.submission_id=s.id where s.cohort_key=p_cohort and s.module_id=p_module and s.status='approved' and not exists(select 1 from public.canopy_2027_submissions newer where newer.cohort_key=s.cohort_key and newer.user_id=s.user_id and newer.module_id=s.module_id and newer.attempt>s.attempt) and exists(select 1 from public.canopy_cohort_memberships m where m.user_id=s.user_id and m.cohort_key=p_cohort and m.status='active') order by s.score desc nulls last,s.id limit 1000) q),'[]'::jsonb);
end $function$
;
create or replace function public.canopy_27_spotlight_love(p_cohort text,p_submission uuid,p_loved boolean)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if not exists(select 1 from public.canopy_2027_submissions s where s.id=p_submission and s.cohort_key=p_cohort and s.status='approved' and s.reviewed_by is not null and s.reviewed_at is not null and not exists(select 1 from public.canopy_2027_submissions n where n.cohort_key=s.cohort_key and n.user_id=s.user_id and n.module_id=s.module_id and n.attempt>s.attempt)) then raise exception 'Latest completed manual review required'; end if;
 insert into private.canopy_2027_spotlight_media(submission_id,loved) values(p_submission,p_loved) on conflict(submission_id) do update set loved=excluded.loved,updated_at=now();
 return true;
end $$;
create or replace function public.canopy_27_spotlight_submit_media(p_cohort text,p_submission uuid,p_image text,p_consent boolean)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_27_member(p_cohort,auth.uid()) then raise exception 'Membership required'; end if;
 if not exists(select 1 from public.canopy_2027_submissions s join private.canopy_2027_spotlight n on n.submission_id=s.id where s.id=p_submission and s.cohort_key=p_cohort and s.user_id=auth.uid() and s.status='approved' and n.status='featured') then raise exception 'Your featured recognition required'; end if;
 if p_consent is true then
  if p_image is null or p_image !~ '^https://drive[.]google[.]com/[^[:space:]]+$' or length(p_image)>1000 then raise exception 'Provide an HTTPS Google Drive image link'; end if;
  insert into private.canopy_2027_spotlight_media(submission_id,image_url,consent_at,media_status) values(p_submission,btrim(p_image),now(),'pending') on conflict(submission_id) do update set image_url=excluded.image_url,consent_at=excluded.consent_at,media_status='pending',review_note=null,reviewed_by=null,reviewed_at=null,updated_at=now();
 else
  insert into private.canopy_2027_spotlight_media(submission_id,media_status) values(p_submission,'withdrawn') on conflict(submission_id) do update set image_url=null,consent_at=null,media_status='withdrawn',review_note=null,reviewed_by=null,reviewed_at=null,updated_at=now();
 end if;
 return true;
end $$;
create or replace function public.canopy_27_spotlight_review_media(p_cohort text,p_submission uuid,p_status text,p_note text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if p_status not in ('approved','rejected') or p_status is null or length(coalesce(p_note,''))>1000 then raise exception 'Invalid review'; end if;
 update private.canopy_2027_spotlight_media m set media_status=p_status,review_note=coalesce(p_note,''),reviewed_by=auth.uid(),reviewed_at=now(),updated_at=now()
 where m.submission_id=p_submission and m.consent_at is not null and m.image_url is not null and m.media_status in ('pending','approved','rejected')
 and exists(select 1 from public.canopy_2027_submissions s join private.canopy_2027_spotlight n on n.submission_id=s.id where s.id=m.submission_id and s.cohort_key=p_cohort and s.status='approved' and n.status='featured');
 if not found then raise exception 'Consented featured image required'; end if; return true;
end $$;
create or replace function public.canopy_27_my_spotlight(p_cohort text)
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) then raise exception 'Active cohort membership required'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'module_id',s.module_id,'category',n.category,'note',n.note,'image_url',m.image_url,'media_status',m.media_status,'consent_at',m.consent_at,'review_note',m.review_note) order by s.module_id) from private.canopy_2027_spotlight n join public.canopy_2027_submissions s on s.id=n.submission_id left join private.canopy_2027_spotlight_media m on m.submission_id=s.id where s.cohort_key=p_cohort and s.user_id=auth.uid() and s.status='approved' and n.status='featured'),'[]'::jsonb);
end $$;
revoke all on function public.canopy_27_spotlight_love(text,uuid,boolean),public.canopy_27_spotlight_submit_media(text,uuid,text,boolean),public.canopy_27_spotlight_review_media(text,uuid,text,text) from public,anon;
grant execute on function public.canopy_27_spotlight_love(text,uuid,boolean),public.canopy_27_spotlight_submit_media(text,uuid,text,boolean),public.canopy_27_spotlight_review_media(text,uuid,text,text) to authenticated;

