create or replace function public.womate_asia_partner_meeting_delete(p_meeting uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 delete from private.womate_asia_partner_meetings m using private.womate_asia_partner_outreach p where m.id=p_meeting and m.partner_id=p.id and p.cohort_key='she-leads-asia-c1-2027' and m.calendar_status='draft' and m.notification_status='not_sent' and m.external_calendar_event_id is null and m.internal_calendar_event_id is null;
 if not found then raise exception 'Only unsent meeting drafts can be deleted. Calendar invitations must be cancelled separately.';end if;
 return true;
end $$;
create or replace function public.womate_asia_partner_meeting_report_delete(p_meeting uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 update private.womate_asia_partner_meetings m set report=null,reported_at=null,updated_at=now() from private.womate_asia_partner_outreach p where m.id=p_meeting and m.partner_id=p.id and p.cohort_key='she-leads-asia-c1-2027' and m.reported_at is not null;
 if not found then raise exception 'Meeting report not found';end if;
 return true;
end $$;
create or replace function public.womate_asia_partner_milestone_delete(p_id uuid,p_partner uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 delete from private.womate_asia_partner_milestones m using private.womate_asia_partner_outreach p where m.id=p_id and m.partner_id=p_partner and p.id=p_partner and p.cohort_key='she-leads-asia-c1-2027';
 if not found then raise exception 'Activity not found';end if;
 return true;
end $$;
revoke all on function public.womate_asia_partner_meeting_delete(uuid),public.womate_asia_partner_meeting_report_delete(uuid),public.womate_asia_partner_milestone_delete(uuid,uuid) from public,anon;
grant execute on function public.womate_asia_partner_meeting_delete(uuid),public.womate_asia_partner_meeting_report_delete(uuid),public.womate_asia_partner_milestone_delete(uuid,uuid) to authenticated;