CREATE OR REPLACE FUNCTION public.womate_asia_team_mail_set_enabled(p_enabled boolean)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $function$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required';end if;
 update private.womate_asia_team_mail_config set enabled=coalesce(p_enabled,false) where singleton;
 if p_enabled then
  update public.womate_admissions_email_queue set next_attempt_at=now(),updated_at=now() where recruitment_application_id is not null and status in ('pending','failed') and next_attempt_at='infinity'::timestamptz;
 else
  update public.womate_admissions_email_queue set next_attempt_at='infinity'::timestamptz,updated_at=now() where recruitment_application_id is not null and status in ('pending','failed');
 end if;
 return true;
end $function$;
DROP FUNCTION IF EXISTS public.womate_asia_team_verify_email(text);
