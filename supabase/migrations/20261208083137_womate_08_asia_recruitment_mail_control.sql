create function public.womate_asia_team_mail_set_enabled(p_enabled boolean) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 update private.womate_asia_team_mail_config set enabled=coalesce(p_enabled,false) where singleton;
 if p_enabled then
  update public.womate_admissions_email_queue q set status='cancelled',payload=payload-'verification_url',updated_at=now() where recruitment_application_id is not null and template_key='asia_team_verify' and status in ('pending','failed') and not exists(select 1 from private.womate_asia_team_email_tokens t where t.application_id=q.recruitment_application_id and t.used_at is null and t.expires_at>now());
  update public.womate_admissions_email_queue set next_attempt_at=now(),updated_at=now() where recruitment_application_id is not null and status in ('pending','failed') and next_attempt_at='infinity'::timestamptz;
 else
  update public.womate_admissions_email_queue set next_attempt_at='infinity'::timestamptz,updated_at=now() where recruitment_application_id is not null and status in ('pending','failed');
 end if;
 return true;
end $$;
revoke all on function public.womate_asia_team_mail_set_enabled(boolean) from public,anon,authenticated;
grant execute on function public.womate_asia_team_mail_set_enabled(boolean) to authenticated;
