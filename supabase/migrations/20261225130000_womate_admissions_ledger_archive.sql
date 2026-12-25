create table if not exists private.womate_admissions_ledger_archive(queue_id uuid primary key references public.womate_admissions_email_queue(id) on delete restrict,cohort_key text not null,archived_at timestamptz not null default now(),archived_by uuid not null,restored_at timestamptz,restored_by uuid);
alter table private.womate_admissions_ledger_archive enable row level security;
revoke all on private.womate_admissions_ledger_archive from public,anon,authenticated;
create index if not exists womate_admissions_ledger_archive_cohort_idx on private.womate_admissions_ledger_archive(cohort_key,archived_at desc);
create or replace function public.womate_admin_archive_delivery(p_cohort text,p_ids uuid[] default null,p_all boolean default false) returns jsonb language plpgsql security definer set search_path='' as $$
declare n integer;begin
if auth.uid() is null or not private.womate_can_manage_admissions(p_cohort) then raise exception 'Manager access required';end if;
if not p_all and (p_ids is null or cardinality(p_ids)=0 or cardinality(p_ids)>100) then raise exception 'Choose 1 to 100 records or select all';end if;
if p_all and p_ids is not null then raise exception 'Choose selected or all';end if;
insert into private.womate_admissions_ledger_archive(queue_id,cohort_key,archived_by)
select q.id,q.cohort_key,auth.uid() from public.womate_admissions_email_queue q where q.cohort_key=p_cohort and (p_all or q.id=any(p_ids))
on conflict(queue_id) do update set archived_at=now(),archived_by=excluded.archived_by,restored_at=null,restored_by=null
where private.womate_admissions_ledger_archive.restored_at is not null;
get diagnostics n=row_count;return jsonb_build_object('ok',true,'archived',n);end $$;
create or replace function public.womate_admin_restore_delivery(p_cohort text,p_ids uuid[] default null,p_all boolean default false) returns jsonb language plpgsql security definer set search_path='' as $$
declare n integer;begin
if auth.uid() is null or not private.womate_can_manage_admissions(p_cohort) then raise exception 'Manager access required';end if;
if not p_all and (p_ids is null or cardinality(p_ids)=0 or cardinality(p_ids)>100) then raise exception 'Choose 1 to 100 records or select all';end if;
if p_all and p_ids is not null then raise exception 'Choose selected or all';end if;
update private.womate_admissions_ledger_archive a set restored_at=now(),restored_by=auth.uid() where a.cohort_key=p_cohort and a.restored_at is null and (p_all or a.queue_id=any(p_ids));
get diagnostics n=row_count;return jsonb_build_object('ok',true,'restored',n);end $$;
revoke all on function public.womate_admin_archive_delivery(text,uuid[],boolean) from public,anon;
revoke all on function public.womate_admin_restore_delivery(text,uuid[],boolean) from public,anon;
grant execute on function public.womate_admin_archive_delivery(text,uuid[],boolean) to authenticated;
grant execute on function public.womate_admin_restore_delivery(text,uuid[],boolean) to authenticated;
create or replace function public.womate_admin_email_queue_summary(p_cohort text) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
if auth.uid() is null or not private.womate_can_manage_admissions(p_cohort) then raise exception 'Manager access required';end if;
return jsonb_build_object(
'pending',(select count(*) from public.womate_admissions_email_queue where cohort_key=p_cohort and status='pending'),
'failed',(select count(*) from public.womate_admissions_email_queue where cohort_key=p_cohort and status='failed'),
'sent',(select count(*) from public.womate_admissions_email_queue where cohort_key=p_cohort and status='sent'),
'archived_count',(select count(*) from private.womate_admissions_ledger_archive a where a.cohort_key=p_cohort and a.restored_at is null),
'latest',coalesce((select jsonb_agg(row_to_json(t)) from (select q.id,q.template_key,q.recipient_email,q.status,q.attempts,q.last_error,q.created_at,q.sent_at from public.womate_admissions_email_queue q where q.cohort_key=p_cohort and not exists(select 1 from private.womate_admissions_ledger_archive a where a.queue_id=q.id and a.restored_at is null) order by q.created_at desc limit 30)t),'[]'::jsonb),
'archived_latest',coalesce((select jsonb_agg(row_to_json(t)) from (select q.id,q.template_key,q.recipient_email,q.status,q.attempts,q.last_error,q.created_at,q.sent_at,a.archived_at from private.womate_admissions_ledger_archive a join public.womate_admissions_email_queue q on q.id=a.queue_id where a.cohort_key=p_cohort and a.restored_at is null order by a.archived_at desc limit 30)t),'[]'::jsonb)
);end $$;