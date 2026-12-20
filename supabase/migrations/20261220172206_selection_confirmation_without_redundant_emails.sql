-- The confirmation is on the selection page; do not email duplicate stage messages.
UPDATE public.womate_admissions_email_templates SET active=false WHERE template_key IN ('offer_accepted','account_linked','onboarding_complete');

-- Let the original private, unexpired selection link reopen acceptance confirmation.
-- Retain all existing token, sent-queue, cohort, expiry and active-invite checks.
CREATE OR REPLACE FUNCTION public.womate_reveal_selection_scratch(p_token text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'private', 'pg_temp'
AS $function$
declare a public.womate_cohort_applications%rowtype;
  v_code text;
begin
 if p_token is null or p_token !~ '^[a-f0-9]{64}$' then
   return jsonb_build_object('ok',false,'message','Invalid selection link');
 end if;
 select a0.* into a from private.womate_selection_scratch_links l
 join public.womate_cohort_applications a0 on a0.id=l.application_id
 join public.womate_admissions_email_queue q0 on q0.id=l.queue_id
 where l.token_digest=encode(extensions.digest(p_token,'sha256'),'hex')
 and q0.status='sent' and q0.template_key='selected' and q0.cohort_key in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027')
 limit 1;
 if not found or (a.status<>'selected' and (a.status not in ('offer_accepted','account_linked','onboarding_complete') or a.offer_accepted_at is null)) or a.cohort_key not in ('she-leads-asia-c1-2027','she-leads-climate-c3-2027')
    or a.offer_expires_at is null or a.offer_expires_at<=now() then
   return jsonb_build_object('ok',false,'message','This selection link is unavailable or the offer has expired');
 end if;
 select i.public_code into v_code from public.womate_selected_card_invites i
 where lower(i.email)=lower(a.email) and i.programme_slug=a.cohort_key
   and i.status='active' and i.code_hash=a.offer_code_hash and i.expires_at>now()
 order by i.created_at desc limit 1;
 if v_code is null then
   return jsonb_build_object('ok',false,'message','The selection code is not yet available');
 end if;
 return jsonb_build_object('ok',true,'reference',a.application_reference,'email',a.email,
  'name',a.full_name,'cohort',case when a.cohort_key='she-leads-asia-c1-2027' then 'She Leads Asia · Cohort 1, 2027' else 'She Leads Africa · Cohort 3, 2027' end,
  'cohort_key',a.cohort_key,
  'code',v_code,'expires_at',a.offer_expires_at,
  'accepted',a.status in ('offer_accepted','account_linked','onboarding_complete'),
  'onboarding_complete',a.status='onboarding_complete',
  'preview',a.reviewer_note_private='WOMATE_EMAIL_FLOW_TEST');
end $function$;
