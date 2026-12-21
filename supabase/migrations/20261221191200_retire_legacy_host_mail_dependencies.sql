DROP FUNCTION IF EXISTS public.womate_asia_validate_staff_mail(uuid);
DROP TRIGGER IF EXISTS womate_host_appointment_snapshot ON public.womate_admissions_email_queue;
DROP FUNCTION IF EXISTS private.womate_host_queue_snapshot();
DROP FUNCTION IF EXISTS public.womate_host_confirm_appointment(uuid,text,text);
DROP FUNCTION IF EXISTS public.womate_host_appointment_preview(uuid,text);
DROP FUNCTION IF EXISTS private.womate_host_confirm_appointment(uuid,text,text);
DROP FUNCTION IF EXISTS private.womate_host_appointment_preview(uuid,text);
