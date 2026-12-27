create or replace function public.womate_asia_partner_mail_finish(p_id uuid,p_sent boolean,p_gmail_id text default null,p_error text default null) returns boolean language plpgsql security definer set search_path='' as $$
declare v_partner uuid;v_kind text;
begin
 if auth.role()<>'service_role' then raise exception 'Service only';end if;
 update private.womate_asia_partner_mail set status=case when p_sent then 'sent' else 'failed' end,gmail_message_id=case when p_sent then p_gmail_id else null end,last_error=case when p_sent then null else left(coalesce(p_error,'Delivery unsuccessful'),500) end,sent_at=case when p_sent then now() else null end where id=p_id and status='sending' returning partner_id,kind into v_partner,v_kind;
 if v_partner is null then return false;end if;
 insert into private.womate_asia_partner_outreach_events(partner_id,stage,note,actor)
 select p.id,p.stage,case when p_sent then 'WOMATE outreach '||v_kind||' email sent.' else 'WOMATE outreach '||v_kind||' email delivery failed.' end,m.sender_id from private.womate_asia_partner_outreach p join private.womate_asia_partner_mail m on m.partner_id=p.id where m.id=p_id;
 return true;
end $$;