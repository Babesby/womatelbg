create or replace function public.womate_asia_partner_meeting_draft_update(p_meeting uuid,p_title text,p_agenda text,p_starts_at timestamptz,p_ends_at timestamptz,p_time_zone text,p_location text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if length(trim(coalesce(p_title,''))) not between 3 and 180 or length(coalesce(p_agenda,''))>2000 or length(coalesce(p_location,''))>500 or length(coalesce(p_time_zone,'')) not between 3 and 80 or p_starts_at is null or p_ends_at is null or p_ends_at<=p_starts_at then raise exception 'Invalid meeting details'; end if;
 update private.womate_asia_partner_meetings m set title=trim(p_title),agenda=coalesce(p_agenda,''),starts_at=p_starts_at,ends_at=p_ends_at,time_zone=p_time_zone,location=coalesce(p_location,''),updated_at=now()
 from private.womate_asia_partner_outreach p where m.id=p_meeting and m.partner_id=p.id and p.cohort_key='she-leads-asia-c1-2027' and m.calendar_status='draft' and m.notification_status='not_sent' and m.external_calendar_event_id is null and m.internal_calendar_event_id is null;
 if not found then raise exception 'Only unsent meeting drafts can be edited'; end if;
 return true;
end $$;
revoke all on function public.womate_asia_partner_meeting_draft_update(uuid,text,text,timestamptz,timestamptz,text,text) from public,anon;
grant execute on function public.womate_asia_partner_meeting_draft_update(uuid,text,text,timestamptz,timestamptz,text,text) to authenticated;