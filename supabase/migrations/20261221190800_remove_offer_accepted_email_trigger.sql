CREATE OR REPLACE FUNCTION private.womate_admissions_email_trigger()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'private'
AS $function$
begin
 if tg_op='INSERT' then
   perform private.womate_queue_admission_email(new,'application_received','submitted');
   return new;
 end if;
 if new.status is distinct from old.status then
   if new.status in ('under_review','selected','waitlisted','not_selected','account_linked','onboarding_complete') then
     perform private.womate_queue_admission_email(new,new.status,new.status);
   end if;
 end if;
 return new;
end
$function$;
