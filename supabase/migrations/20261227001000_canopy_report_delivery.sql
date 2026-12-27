create table if not exists private.womate_meeting_report_delivery (
 id uuid primary key default gen_random_uuid(),
 meeting_id uuid not null references private.womate_asia_partner_meetings(id),
 recipient_email text not null,
 report_fingerprint text not null,
 approved_by uuid not null,
 approved_at timestamptz not null default now(),
 status text not null default 'queued' check (status in ('queued','processing','sent','failed','uncertain')),
 gmail_message_id text,
 last_error text,
 sent_at timestamptz,
 created_at timestamptz not null default now(),
 unique(meeting_id,recipient_email,report_fingerprint)
);
revoke all on private.womate_meeting_report_delivery from public,anon,authenticated;
create or replace function public.womate_meeting_report_queue(p_meeting uuid,p_recipients text[],p_fingerprint text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare m record; v text; result jsonb:='[]'::jsonb;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 select mt.id,mt.report,mt.title,mt.reported_at into m from private.womate_asia_partner_meetings mt join private.womate_asia_partner_outreach p on p.id=mt.partner_id where mt.id=p_meeting and p.cohort_key='she-leads-asia-c1-2027' for update of mt;
 if not found or m.report is null or m.reported_at is null then raise exception 'Saved report required';end if;
 if p_fingerprint is distinct from encode(extensions.digest(m.report::text,'sha256'),'hex') then raise exception 'Report changed; review recipients again';end if;
 if array_length(p_recipients,1) is null or array_length(p_recipients,1)>20 then raise exception 'Select 1–20 recipients';end if;
 foreach v in array p_recipients loop
  v:=lower(trim(v));
  if length(v)>254 or v !~ '^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$' then raise exception 'Invalid recipient address';end if;
  insert into private.womate_meeting_report_delivery(meeting_id,recipient_email,report_fingerprint,approved_by) values(p_meeting,v,p_fingerprint) on conflict do nothing;
 end loop;
 return (select coalesce(jsonb_agg(jsonb_build_object('id',d.id,'recipient',d.recipient_email,'status',d.status) order by d.recipient_email),'[]'::jsonb) from private.womate_meeting_report_delivery d where d.meeting_id=p_meeting and d.report_fingerprint=p_fingerprint and d.recipient_email=any(select lower(trim(x)) from unnest(p_recipients) x));
end $$;
create or replace function public.womate_meeting_report_claim(p_id uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare d record; m record;
begin
 if auth.role()<>'service_role' then raise exception 'Service role only';end if;
 update private.womate_meeting_report_delivery set status='processing' where id=p_id and status='queued' returning * into d;
 if not found then return null;end if;
 select title,report into m from private.womate_asia_partner_meetings where id=d.meeting_id;
 if encode(extensions.digest(m.report::text,'sha256'),'hex')<>d.report_fingerprint then
  update private.womate_meeting_report_delivery set status='failed',last_error='Report changed' where id=p_id;
  return null;
 end if;
 return jsonb_build_object('id',d.id,'recipient',d.recipient_email,'title',m.title,'report',m.report);
end $$;
create or replace function public.womate_meeting_report_finish(p_id uuid,p_sent boolean,p_gmail_id text default null,p_error text default null)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.role()<>'service_role' then raise exception 'Service role only';end if;
 update private.womate_meeting_report_delivery set status=case when p_sent then 'sent' else 'uncertain' end,gmail_message_id=left(p_gmail_id,250),last_error=left(p_error,500),sent_at=case when p_sent then now() else null end where id=p_id and status='processing';
 return found;
end $$;
revoke all on function public.womate_meeting_report_claim(uuid),public.womate_meeting_report_finish(uuid,boolean,text,text) from public,anon,authenticated;
grant execute on function public.womate_meeting_report_claim(uuid),public.womate_meeting_report_finish(uuid,boolean,text,text) to service_role;
revoke all on function public.womate_meeting_report_queue(uuid,text[],text) from public,anon;
grant execute on function public.womate_meeting_report_queue(uuid,text[],text) to authenticated;