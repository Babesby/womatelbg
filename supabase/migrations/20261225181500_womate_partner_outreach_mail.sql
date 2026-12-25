-- Dedicated, auditable institutional outreach email; separate from admissions queue.
create table if not exists private.womate_asia_partner_mail (
 id uuid primary key default gen_random_uuid(),
 partner_id uuid not null references private.womate_asia_partner_outreach(id),
 request_id uuid not null unique,
 sender_id uuid not null,
 recipient_email text not null,
 subject text not null,
 body text not null,
 kind text not null check(kind in ('introduction','follow_up')),
 status text not null default 'queued' check(status in ('queued','sending','sent','failed')),
 gmail_message_id text,
 last_error text,
 created_at timestamptz not null default now(),
 sent_at timestamptz
);
alter table private.womate_asia_partner_mail enable row level security;
revoke all on private.womate_asia_partner_mail from public,anon,authenticated;
create index if not exists womate_partner_mail_partner_idx on private.womate_asia_partner_mail(partner_id,created_at desc);
create or replace function public.womate_asia_partner_mail_queue(p_partner uuid,p_request uuid,p_kind text,p_subject text,p_body text)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_id uuid;v_email text;
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
if p_request is null or p_kind not in ('introduction','follow_up') or length(trim(coalesce(p_subject,''))) not between 5 and 180 or length(trim(coalesce(p_body,''))) not between 20 and 6000 then raise exception 'Check message content';end if;
select email into v_email from private.womate_asia_partner_outreach where id=p_partner and cohort_key='she-leads-asia-c1-2027';
if v_email is null or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' then raise exception 'Valid institutional recipient required';end if;
insert into private.womate_asia_partner_mail(partner_id,request_id,sender_id,recipient_email,subject,body,kind)
values(p_partner,p_request,auth.uid(),lower(trim(v_email)),trim(p_subject),trim(p_body),p_kind)
on conflict(request_id) do nothing returning id into v_id;
if v_id is null then
 select id into v_id from private.womate_asia_partner_mail where request_id=p_request and partner_id=p_partner and sender_id=auth.uid();
 if v_id is null then raise exception 'Request identifier already used';end if;
end if;
return v_id;
end $$;
create or replace function public.womate_asia_partner_mail_claim(p_id uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare v_row private.womate_asia_partner_mail%rowtype;
begin
if auth.role() <> 'service_role' then raise exception 'Service only';end if;
update private.womate_asia_partner_mail set status='sending' where id=p_id and status='queued' returning * into v_row;
if v_row.id is null then return null;end if;
return jsonb_build_object('id',v_row.id,'recipient',v_row.recipient_email,'subject',v_row.subject,'body',v_row.body);
end $$;
create or replace function public.womate_asia_partner_mail_finish(p_id uuid,p_sent boolean,p_gmail_id text default null,p_error text default null)
returns boolean language plpgsql security definer set search_path='' as $$
declare v_partner uuid;v_kind text;
begin
if auth.role() <> 'service_role' then raise exception 'Service only';end if;
update private.womate_asia_partner_mail set status=case when p_sent then 'sent' else 'failed' end,gmail_message_id=case when p_sent then p_gmail_id else null end,last_error=case when p_sent then null else left(coalesce(p_error,'Delivery unsuccessful'),500) end,sent_at=case when p_sent then now() else null end
where id=p_id and status='sending' returning partner_id,kind into v_partner,v_kind;
if v_partner is null then return false;end if;
insert into private.womate_asia_partner_outreach_events(partner_id,stage,note,actor)
select p.id,p.stage,case when p_sent then 'WOMATE outreach '+v_kind+' email sent.' else 'WOMATE outreach '+v_kind+' email delivery failed.' end,m.sender_id
from private.womate_asia_partner_outreach p join private.womate_asia_partner_mail m on m.partner_id=p.id where m.id=p_id;
return true;
end $$;
create or replace function public.womate_asia_partner_mail_history(p_partner uuid)
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
return coalesce((select jsonb_agg(jsonb_build_object('id',id,'kind',kind,'recipient',recipient_email,'subject',subject,'status',status,'created_at',created_at,'sent_at',sent_at,'error',last_error) order by created_at desc) from private.womate_asia_partner_mail where partner_id=p_partner),'[]'::jsonb);
end $$;
revoke all on function public.womate_asia_partner_mail_queue(uuid,uuid,text,text,text) from public,anon;
revoke all on function public.womate_asia_partner_mail_claim(uuid) from public,anon,authenticated;
revoke all on function public.womate_asia_partner_mail_finish(uuid,boolean,text,text) from public,anon,authenticated;
revoke all on function public.womate_asia_partner_mail_history(uuid) from public,anon;
grant execute on function public.womate_asia_partner_mail_queue(uuid,uuid,text,text,text) to authenticated;
grant execute on function public.womate_asia_partner_mail_history(uuid) to authenticated;
grant execute on function public.womate_asia_partner_mail_claim(uuid) to service_role;
grant execute on function public.womate_asia_partner_mail_finish(uuid,boolean,text,text) to service_role;