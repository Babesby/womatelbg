create or replace function public.womate_asia_partner_history_delete(p_partner uuid,p_event uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 delete from private.womate_asia_partner_outreach_events e using private.womate_asia_partner_outreach p where e.id=p_event and e.partner_id=p_partner and p.id=p_partner and p.cohort_key='she-leads-asia-c1-2027';
 if not found then raise exception 'History entry not found';end if;
 return true;
end $$;
revoke all on function public.womate_asia_partner_history_delete(uuid,uuid) from public,anon;
grant execute on function public.womate_asia_partner_history_delete(uuid,uuid) to authenticated;