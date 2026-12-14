-- WOMATE 08.6G.5C
-- Collaboration transaction safeguards.
-- Preserve existing permissions and ownership.
-- No historical collaboration records modified.
-- No payment processing enabled.

create or replace function
public.canopy_respond_external_collaboration_request(
 p_request uuid,
 p_accept boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
 r public.canopy_public_collaboration_requests%rowtype;
 next_status text;
begin

 if auth.uid() is null then
  raise exception 'Not signed in.';
 end if;

 if not coalesce(
  public.canopy_talent_is_visible(auth.uid()),
  false
 ) then
  raise exception 'A live Talent Discovery profile is required';
 end if;

 if p_accept is null then
  raise exception 'A decision is required.';
 end if;

 -- Lock the request during the decision.

 select *
 into r
 from public.canopy_public_collaboration_requests
 where id=p_request
 and recipient_id=auth.uid()
 and status='pending'
 for update;

 if not found then
  raise exception 'Public collaboration request is no longer available.';
 end if;

 next_status:=case
  when p_accept then 'accepted'
  else 'declined'
 end;

 update public.canopy_public_collaboration_requests
 set status=next_status,
     responded_at=now(),
     last_activity_at=now()
 where id=r.id;

 -- Prevent duplicate acceptance messages.

 if next_status='accepted' then

  insert into public.canopy_public_collaboration_messages(
   request_id,
   sender_kind,
   sender_user_id,
   body
  )
  values(
   r.id,
   'system',
   auth.uid(),
   'Your collaboration request has been accepted. You can now continue the conversation here.'
  );

 end if;

end;
$function$;


-- Protect participant messages against concurrent closure.

create or replace function
public.canopy_send_external_collaboration_message(
 p_request uuid,
 p_message text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
 r public.canopy_public_collaboration_requests%rowtype;
 clean text:=trim(coalesce(p_message,''));
 mid uuid;
begin

 if auth.uid() is null then
  raise exception 'Not signed in.';
 end if;

 if not coalesce(
  public.canopy_talent_is_visible(auth.uid()),
  false
 ) then
  raise exception 'A live Talent Discovery profile is required';
 end if;

 if length(clean)<1 or length(clean)>1200 then
  raise exception 'Message must be between 1 and 1200 characters.';
 end if;

 -- Lock the accepted request before writing a message.

 select *
 into r
 from public.canopy_public_collaboration_requests
 where id=p_request
 and recipient_id=auth.uid()
 and status='accepted'
 for update;

 if not found then
  raise exception 'Accepted collaboration thread not found.';
 end if;

 insert into public.canopy_public_collaboration_messages(
  request_id,
  sender_kind,
  sender_user_id,
  body
 )
 values(
  r.id,
  'participant',
  auth.uid(),
  clean
 )
 returning id into mid;

 update public.canopy_public_collaboration_requests
 set last_activity_at=now()
 where id=r.id;

 return mid;

end;
$function$;


-- Maintain explicit authenticated-only execution.

revoke all on function
 public.canopy_respond_external_collaboration_request(uuid,boolean)
 from public,anon,authenticated;

grant execute on function
 public.canopy_respond_external_collaboration_request(uuid,boolean)
 to authenticated;


revoke all on function
 public.canopy_send_external_collaboration_message(uuid,text)
 from public,anon,authenticated;

grant execute on function
 public.canopy_send_external_collaboration_message(uuid,text)
 to authenticated;

-- Lock visitor sends against request closure and acknowledgements.
DO $patch$
DECLARE d text; old_select text; old_insert text;
BEGIN
 SELECT pg_get_functiondef('public.canopy_public_collaboration_send_message(uuid,text,text)'::regprocedure) INTO d;
 old_select:='where id=p_request and access_token_hash=encode(digest(coalesce(p_token,''''),''sha256''),''hex'');';
 old_insert:='insert into public.canopy_public_collaboration_messages(request_id,sender_kind,body) values(r.id,''visitor'',clean) returning id into mid;';
 IF strpos(d,old_select)=0 OR strpos(d,old_insert)=0 THEN RAISE EXCEPTION 'Public visitor message definition changed'; END IF;
 d:=replace(d,old_select,replace(old_select,';',' for update;'));
 d:=replace(d,old_insert,
  'insert into public.canopy_public_collaboration_messages(request_id,sender_kind,body,created_at) values(r.id,''visitor'',clean,greatest(clock_timestamp(),coalesce((select max(m.created_at)+interval ''1 microsecond'' from public.canopy_public_collaboration_messages m where m.request_id=r.id),''-infinity''::timestamptz),coalesce(r.recipient_read_at+interval ''1 microsecond'',''-infinity''::timestamptz))) returning id into mid;');
 d:=replace(d,'set last_activity_at=now() where id=r.id;','set last_activity_at=greatest(last_activity_at,clock_timestamp()) where id=r.id;');
 EXECUTE d;
END;
$patch$;
