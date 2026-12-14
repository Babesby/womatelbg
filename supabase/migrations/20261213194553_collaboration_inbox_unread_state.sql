alter table public.canopy_public_collaboration_requests add column if not exists recipient_read_at timestamptz;
CREATE OR REPLACE FUNCTION public.canopy_get_external_collaboration_requests()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'auth'
AS $function$
begin
 if auth.uid() is null then raise exception 'Not signed in.'; end if;
 if not coalesce(public.canopy_talent_is_visible(auth.uid()),false) then raise exception 'A live Talent Discovery profile is required'; end if;
 return jsonb_build_object('requests',coalesce((select jsonb_agg(to_jsonb(q) order by q.sort_pending,q.last_activity_at desc) from(
  select r.id,r.talent_region,(select count(*)::integer from public.canopy_public_collaboration_messages m where m.request_id=r.id and m.sender_kind='visitor' and m.created_at>coalesce(r.recipient_read_at,'-infinity'::timestamptz)) unread_count,r.requester_name,r.requester_email,r.requester_organization,r.initial_message message,r.status,r.created_at,r.responded_at,r.last_activity_at,
    case when r.status='pending' then 0 else 1 end sort_pending,
    (select m.body from public.canopy_public_collaboration_messages m where m.request_id=r.id order by m.created_at desc limit 1) last_message
  from public.canopy_public_collaboration_requests r
  where r.recipient_id=auth.uid() and r.status in('pending','accepted')
  order by case when r.status='pending' then 0 else 1 end,r.last_activity_at desc limit 100
 )q),'[]'::jsonb));
end;$function$;
create or replace function public.canopy_mark_collaboration_read(p_request uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not coalesce(public.canopy_talent_is_visible(auth.uid()),false) then raise exception 'A live Talent Discovery profile is required'; end if;
 update public.canopy_public_collaboration_requests r set recipient_read_at=greatest(coalesce(r.recipient_read_at,'-infinity'::timestamptz),coalesce((select max(m.created_at) from public.canopy_public_collaboration_messages m where m.request_id=r.id and m.sender_kind='visitor'),r.created_at)) where r.id=p_request and r.recipient_id=auth.uid();
 return found;
end $$;
revoke all on function public.canopy_mark_collaboration_read(uuid) from public,anon,authenticated;
grant execute on function public.canopy_mark_collaboration_read(uuid) to authenticated;
