-- Retire waitlist communications while preserving internal admissions status and audit history.
update public.womate_admissions_email_templates set active=false, updated_at=now() where template_key='waitlisted' and active=true;
update public.womate_admissions_email_queue set status='cancelled', last_error='Waitlist communications retired by WOMATE', updated_at=now() where template_key='waitlisted' and status in ('pending','failed');
