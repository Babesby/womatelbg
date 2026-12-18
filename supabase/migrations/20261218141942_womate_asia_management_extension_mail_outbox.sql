-- Narrow, audited outbox for the programme owner's two approved returning manager invitations.
create table private.womate_asia_management_extension_mail (
 assignment_id uuid primary key references public.canopy_cohort_staff_assignments(id) on delete restrict,
 recipient_name text not null,
 recipient_email text not null,
 staff_role text not null check (staff_role in ('programme_lead','programme_operations')),
 status text not null default 'pending' check (status in ('pending','sending','sent','failed','uncertain')),
 gmail_message_id text,
 error_message text,
 created_at timestamptz not null default now(),
 sent_at timestamptz,
 check (status <> 'sent' or (gmail_message_id is not null and sent_at is not null))
);
alter table private.womate_asia_management_extension_mail enable row level security;
revoke all on private.womate_asia_management_extension_mail from public, anon, authenticated;
create function public.womate_claim_asia_management_extensions()
returns jsonb language sql security definer set search_path='' as $$
 with claimed as (
  update private.womate_asia_management_extension_mail m set status='sending'
  from public.canopy_cohort_staff_assignments a,auth.users u,private.womate_asia_management_stipends s
  where m.assignment_id=a.id and a.user_id=u.id and s.assignment_id=a.id
    and m.status='pending' and a.status='active' and a.cohort_key='she-leads-asia-c1-2027'
    and m.staff_role=a.staff_role and lower(m.recipient_email)=lower(u.email)
    and u.email_confirmed_at is not null and s.amount_ghs=500 and s.payment_status='unpaid'
  returning m.assignment_id,m.recipient_name,m.recipient_email,m.staff_role
 ) select coalesce(jsonb_agg(to_jsonb(claimed)),'[]'::jsonb) from claimed;
$$;
revoke all on function public.womate_claim_asia_management_extensions() from public,anon,authenticated;
grant execute on function public.womate_claim_asia_management_extensions() to service_role;
create function public.womate_finish_asia_management_extension(p_assignment uuid,p_status text,p_message_id text,p_error text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if p_status not in ('sent','failed','uncertain') then raise exception 'Invalid state';end if;
 update private.womate_asia_management_extension_mail set status=p_status,gmail_message_id=p_message_id,
    error_message=left(p_error,500),sent_at=case when p_status='sent' then now() end
 where assignment_id=p_assignment and status='sending';
 return found;
end;
$$;
revoke all on function public.womate_finish_asia_management_extension(uuid,text,text,text) from public,anon,authenticated;
grant execute on function public.womate_finish_asia_management_extension(uuid,text,text,text) to service_role;
