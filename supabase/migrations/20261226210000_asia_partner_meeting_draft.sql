create or replace function public.womate_asia_partner_meeting_draft(p_partner uuid,p_title text,p_agenda text,p_starts_at timestamptz,p_ends_at timestamptz,p_time_zone text,p_location text)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_id uuid;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if not exists(select 1 from private.womate_asia_partner_outreach where id=p_partner and cohort_key='she-leads-asia-c1-2027') then raise exception 'Partner not found'; end if;
 if length(trim(coalesce(p_title,''))) not between 3 and 180 or length(coalesce(p_agenda,''))>2000 or length(coalesce(p_location,''))>500 or length(coalesce(p_time_zone,'')) not between 3 and 80 or p_starts_at is null or p_ends_at is null or p_ends_at<=p_starts_at then raise exception 'Invalid meeting details'; end if;
 insert into private.womate_asia_partner_meetings(partner_id,title,agenda,starts_at,ends_at,time_zone,location,created_by)
 values(p_partner,trim(p_title),coalesce(p_agenda,''),p_starts_at,p_ends_at,p_time_zone,coalesce(p_location,''),auth.uid()) returning id into v_id;
 return v_id;
end $$;
revoke all on function public.womate_asia_partner_meeting_draft(uuid,text,text,timestamptz,timestamptz,text,text) from public;
grant execute on function public.womate_asia_partner_meeting_draft(uuid,text,text,timestamptz,timestamptz,text,text) to authenticated;