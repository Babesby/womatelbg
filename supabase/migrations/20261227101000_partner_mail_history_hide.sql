alter table private.womate_asia_partner_mail add column if not exists hidden_at timestamptz;
create or replace function public.womate_asia_partner_mail_history(p_partner uuid) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 return coalesce((select jsonb_agg(jsonb_build_object('id',id,'kind',kind,'recipient',recipient_email,'subject',subject,'status',status,'created_at',created_at,'sent_at',sent_at,'error',last_error) order by created_at desc) from private.womate_asia_partner_mail where partner_id=p_partner and hidden_at is null),'[]'::jsonb);
end $$;
create or replace function public.womate_asia_partner_mail_history_hide(p_partner uuid,p_mail uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 update private.womate_asia_partner_mail m set hidden_at=now() from private.womate_asia_partner_outreach p where m.id=p_mail and m.partner_id=p_partner and p.id=p_partner and p.cohort_key='she-leads-asia-c1-2027' and m.hidden_at is null;
 if not found then raise exception 'Email history entry not found';end if;
 return true;
end $$;
revoke all on function public.womate_asia_partner_mail_history_hide(uuid,uuid) from public,anon;
grant execute on function public.womate_asia_partner_mail_history_hide(uuid,uuid) to authenticated;