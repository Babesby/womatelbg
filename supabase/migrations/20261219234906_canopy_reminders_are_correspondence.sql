create or replace function public.canopy_reminder_is_correspondence() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.action_type = 'reminder' and new.status = 'open' then
    new.status := 'resolved';
    new.resolved_at := coalesce(new.resolved_at, now());
  end if;
  return new;
end;
$$;
revoke all on function public.canopy_reminder_is_correspondence() from public, anon, authenticated;
create trigger canopy_reminder_is_correspondence before insert or update of action_type, status on public.canopy_manager_actions for each row execute function public.canopy_reminder_is_correspondence();
