-- WOMATE Release 08.6J.3E.1
-- Bounded collaboration read receipts.
--
-- Preserve existing conversations and read states.
-- Prevent marking newly arrived messages as read
-- beyond the message acknowledged by the client.
--
-- The previous RPC remains temporarily available
-- for backward deployment compatibility.

begin;

-- ==========================================
-- 1. VERIFY DATABASE STRUCTURE
-- ==========================================

do $check$

begin

 if to_regclass(
  'public.canopy_public_collaboration_requests'
 ) is null then

  raise exception
   'Collaboration request table missing';

 end if;

 if to_regclass(
  'public.canopy_public_collaboration_messages'
 ) is null then

  raise exception
   'Collaboration message table missing';

 end if;

 if to_regprocedure(
  'public.canopy_talent_is_visible(uuid)'
 ) is null then

  raise exception
   'Talent Discovery visibility function missing';

 end if;

 if to_regprocedure(
  'public.canopy_mark_collaboration_read(uuid)'
 ) is null then

  raise exception
   'Existing read receipt function missing';

 end if;

 if not exists(

  select 1

  from information_schema.columns

  where table_schema='public'

   and table_name=
       'canopy_public_collaboration_requests'

   and column_name='recipient_read_at'

 ) then

  raise exception
   'Existing collaboration read timestamp missing';

 end if;

end;

$check$;

-- ==========================================
-- 2. CREATE BOUNDED READ RECEIPT FUNCTION
-- ==========================================

create or replace function
 public.canopy_mark_collaboration_read_v2(

  p_request uuid,

  p_message uuid default null

 )
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$

declare

 v_user uuid:=auth.uid();

 v_request_created timestamptz;

 v_acknowledged_at timestamptz;

begin

 if v_user is null then

  raise exception
   'Authentication required';

 end if;

 if p_request is null then

  raise exception
   'Collaboration request required';

 end if;

 if not coalesce(

  public.canopy_talent_is_visible(
   v_user
  ),

  false

 ) then

  raise exception
   'A live Talent Discovery profile is required';

 end if;

 -- Verify ownership and lock the request
 -- before updating the read receipt.

 select r.created_at

 into v_request_created

 from public.canopy_public_collaboration_requests r

 where r.id=p_request

   and r.recipient_id=v_user
   and r.status in ('pending','accepted')
 for update;

 if not found then

  raise exception
   'Collaboration request unavailable';

 end if;

 -- A null message acknowledges only the
 -- original collaboration request.
 --
 -- It must not acknowledge all messages
 -- that currently exist in the database.

 if p_message is null then

  v_acknowledged_at:=v_request_created;

 else

  -- The acknowledged message must belong
  -- to this exact conversation and must
  -- have originated from the visitor.

  select m.created_at

  into v_acknowledged_at

  from public.canopy_public_collaboration_messages m

  where m.id=p_message

    and m.request_id=p_request

    and m.sender_kind='visitor';

  if not found then

   raise exception
    'Invalid collaboration message acknowledgement';

  end if;

 end if;

 if v_acknowledged_at is null then

  raise exception
   'Message acknowledgement timestamp unavailable';

 end if;

 -- Reject unexpectedly future-dated records.

 if v_acknowledged_at>clock_timestamp() then

  raise exception
   'Invalid acknowledgement timestamp';

 end if;

 -- Read receipts may advance but cannot
 -- move backwards when an older browser
 -- tab acknowledges a previous message.

 update public.canopy_public_collaboration_requests r

 set recipient_read_at=greatest(

  coalesce(

   r.recipient_read_at,

   '-infinity'::timestamptz

  ),

  v_acknowledged_at

 )

 where r.id=p_request

   and r.recipient_id=v_user;

 return found;

end;

$function$;

revoke all on function
 public.canopy_mark_collaboration_read_v2(uuid,uuid)
from public,anon,authenticated;

grant execute on function
 public.canopy_mark_collaboration_read_v2(uuid,uuid)
to authenticated;

-- ==========================================
-- 3. VERIFY PERMISSION POSTCONDITIONS
-- ==========================================

do $verify$

begin

 if has_function_privilege(

  'anon',

  'public.canopy_mark_collaboration_read_v2(uuid,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Anonymous read receipt access detected';

 end if;

 if not has_function_privilege(

  'authenticated',

  'public.canopy_mark_collaboration_read_v2(uuid,uuid)',

  'EXECUTE'

 ) then

  raise exception
   'Authenticated read receipt function unavailable';

 end if;

 if has_table_privilege(

  'authenticated',

  'public.canopy_public_collaboration_requests',

  'INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Unexpected direct collaboration request write access';

 end if;

 if has_table_privilege(

  'authenticated',

  'public.canopy_public_collaboration_messages',

  'INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Unexpected direct collaboration message write access';

 end if;

 if has_table_privilege(

  'anon',

  'public.canopy_public_collaboration_messages',

  'SELECT,INSERT,UPDATE,DELETE'

 ) then

  raise exception
   'Unexpected anonymous collaboration message access';

 end if;

 if to_regprocedure(

  'public.canopy_mark_collaboration_read(uuid)'

 ) is null then

  raise exception
   'Backward-compatible receipt endpoint missing';

 end if;

end;

$verify$;

commit;
