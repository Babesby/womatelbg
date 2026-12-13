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
