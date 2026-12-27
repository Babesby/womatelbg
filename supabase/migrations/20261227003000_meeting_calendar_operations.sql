create table if not exists private.womate_meeting_calendar_operations(
 id uuid primary key default gen_random_uuid(),
 meeting_id uuid not null references private.womate_asia_partner_meetings(id),
 action text not null check(action in ('update','cancel')),
 payload jsonb not null default '{}'::jsonb,
 status text not null default 'processing' check(status in ('processing','partial','done','error')),
 external_done boolean not null default false,
 internal_done boolean not null default false,
 requested_by uuid not null,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 last_error text
);
create unique index if not exists womate_meeting_calendar_active_operation on private.womate_meeting_calendar_operations(meeting_id) where status in ('processing','partial','error');
revoke all on private.womate_meeting_calendar_operations from public,anon,authenticated;
create or replace function public.womate_meeting_calendar_begin(p_meeting uuid,p_action text,p_payload jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare m record; o record;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 if p_action not in ('update','cancel') then raise exception 'Invalid action';end if;
 select m.* into m from private.womate_asia_partner_meetings m join private.womate_asia_partner_outreach p on p.id=m.partner_id where m.id=p_meeting and p.cohort_key='she-leads-asia-c1-2027' for update of m;
 if not found or m.calendar_status<>'scheduled' or m.external_calendar_event_id is null or m.internal_calendar_event_id is null then raise exception 'Both calendar events must be scheduled';end if;
 select * into o from private.womate_meeting_calendar_operations where meeting_id=p_meeting and status in ('processing','partial','error') order by created_at desc limit 1 for update;
 if found then
  if o.action<>p_action or o.payload<>p_payload then raise exception 'Pending calendar operation requires recovery before a different change';end if;
  if o.status='processing' and o.updated_at>now()-interval '3 minutes' then raise exception 'Calendar operation already processing';end if;
  update private.womate_meeting_calendar_operations set status='processing',updated_at=now() where id=o.id;
 else
  if p_action='update' and (length(trim(coalesce(p_payload->>'title',''))) not between 3 and 180 or (p_payload->>'starts_at')::timestamptz >= (p_payload->>'ends_at')::timestamptz) then raise exception 'Invalid update details';end if;
  insert into private.womate_meeting_calendar_operations(meeting_id,action,payload,requested_by) values(p_meeting,p_action,p_payload,auth.uid()) returning * into o;
 end if;
 return jsonb_build_object('operation',o.id,'action',o.action,'external_done',o.external_done,'internal_done',o.internal_done,'external_id',m.external_calendar_event_id,'internal_id',m.internal_calendar_event_id,'title',m.title,'agenda',m.agenda,'institution',(select institution from private.womate_asia_partner_outreach where id=m.partner_id),'payload',o.payload);
end $$;
create or replace function public.womate_meeting_calendar_progress(p_operation uuid,p_side text,p_error text default null)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.role()<>'service_role' then raise exception 'Service role only';end if;
 if p_side='external' then update private.womate_meeting_calendar_operations set external_done=true,updated_at=now(),status='partial' where id=p_operation and status in ('processing','partial','error');
 elsif p_side='internal' then update private.womate_meeting_calendar_operations set internal_done=true,updated_at=now(),status='partial' where id=p_operation and status in ('processing','partial','error');
 elsif p_side='error' then update private.womate_meeting_calendar_operations set status='error',last_error=left(p_error,500),updated_at=now() where id=p_operation and status in ('processing','partial','error');
 else raise exception 'Invalid operation side';end if;
 return found;
end $$;
create or replace function public.womate_meeting_calendar_complete(p_operation uuid)
returns boolean language plpgsql security definer set search_path='' as $$
declare o record;
begin
 if auth.role()<>'service_role' then raise exception 'Service role only';end if;
 select * into o from private.womate_meeting_calendar_operations where id=p_operation for update;
 if not found or not o.external_done or not o.internal_done then raise exception 'Both calendar operations must complete';end if;
 if o.action='cancel' then update private.womate_asia_partner_meetings set calendar_status='cancelled',updated_at=now() where id=o.meeting_id;
 else update private.womate_asia_partner_meetings set title=o.payload->>'title',agenda=coalesce(o.payload->>'agenda',''),starts_at=(o.payload->>'starts_at')::timestamptz,ends_at=(o.payload->>'ends_at')::timestamptz,time_zone=coalesce(o.payload->>'time_zone','Africa/Accra'),location=coalesce(o.payload->>'location',''),updated_at=now() where id=o.meeting_id;end if;
 update private.womate_meeting_calendar_operations set status='done',updated_at=now() where id=p_operation;
 return true;
end $$;
revoke all on function public.womate_meeting_calendar_begin(uuid,text,jsonb),public.womate_meeting_calendar_progress(uuid,text,text),public.womate_meeting_calendar_complete(uuid) from public,anon,authenticated;
grant execute on function public.womate_meeting_calendar_begin(uuid,text,jsonb) to authenticated;
grant execute on function public.womate_meeting_calendar_progress(uuid,text,text),public.womate_meeting_calendar_complete(uuid) to service_role;