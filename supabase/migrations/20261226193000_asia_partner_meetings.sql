-- P03 staged persistence; no automatic emails or calendar event creation.
create table if not exists private.womate_asia_partner_meetings (
 id uuid primary key default gen_random_uuid(),
 partner_id uuid not null references private.womate_asia_partner_outreach(id),
 title text not null check(length(title) between 3 and 180),
 agenda text not null default '',
 starts_at timestamptz not null,
 ends_at timestamptz not null,
 time_zone text not null,
 location text not null default '',
 external_calendar_event_id text,
 internal_calendar_event_id text,
 calendar_status text not null default 'draft' check(calendar_status in ('draft','scheduled','cancelled','error')),
 report jsonb,
 reported_at timestamptz,
 created_by uuid not null,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 check(ends_at>starts_at)
);
create index if not exists womate_partner_meetings_partner_idx on private.womate_asia_partner_meetings(partner_id,starts_at desc);
alter table private.womate_asia_partner_meetings enable row level security;
revoke all on private.womate_asia_partner_meetings from anon,authenticated;
create or replace function public.womate_asia_partner_meeting_list(p_partner uuid)
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 return coalesce((select jsonb_agg(to_jsonb(m) order by m.starts_at desc) from private.womate_asia_partner_meetings m join private.womate_asia_partner_outreach p on p.id=m.partner_id where m.partner_id=p_partner and p.cohort_key='she-leads-asia-c1-2027'),'[]'::jsonb);
end $$;
create or replace function public.womate_asia_partner_meeting_report(p_meeting uuid,p_report jsonb)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if jsonb_typeof(p_report) <> 'object' or length(p_report::text)>12000 then raise exception 'Invalid report'; end if;
 update private.womate_asia_partner_meetings m set report=p_report,reported_at=now(),updated_at=now()
 from private.womate_asia_partner_outreach p where p.id=m.partner_id and p.cohort_key='she-leads-asia-c1-2027' and m.id=p_meeting;
 if not found then raise exception 'Meeting not found'; end if;
 return true;
end $$;
revoke all on function public.womate_asia_partner_meeting_list(uuid) from public;
revoke all on function public.womate_asia_partner_meeting_report(uuid,jsonb) from public;
grant execute on function public.womate_asia_partner_meeting_list(uuid) to authenticated;
grant execute on function public.womate_asia_partner_meeting_report(uuid,jsonb) to authenticated;