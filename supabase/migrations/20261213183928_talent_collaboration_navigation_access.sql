create or replace function public.canopy_my_collaboration_access() returns boolean language sql stable security definer set search_path='' as $$ select auth.uid() is not null and coalesce(public.canopy_talent_is_visible(auth.uid()),false) and private.canopy_talent_region(auth.uid()) is not null $$;
revoke all on function public.canopy_my_collaboration_access() from public,anon;
grant execute on function public.canopy_my_collaboration_access() to authenticated;
