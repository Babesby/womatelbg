-- Retire only the unapproved Asia 2027 management drafts, not the staff roles.
do $$ begin
 if exists(select 1 from private.womate_asia_documents where id in ('manager','deputy') and status<>'draft') then raise exception 'Approved handbook history exists; preserve before retirement'; end if;
 delete from private.womate_asia_documents where id in ('manager','deputy') and status='draft';
end $$;
CREATE OR REPLACE FUNCTION private.womate_asia_staff_handbooks()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
select coalesce(jsonb_agg(jsonb_build_object('role',h.role,'title',h.title,'body',h.body) order by h.role),'[]'::jsonb)
from (values ('programme_coordinator','Learning Experience Coordinator','## Learning Experience Coordinator (combined alumni role)
**Eligibility:** verified WOMATE alumni only; proposed additional criteria are demonstrated reliability, familiarity with Canopy, ability to support learners and coordinate learning materials, and availability for assigned preparation, delivery and follow-up.
**Scope:** end-to-end coordination of assigned module(s); reports to Programme Manager and works with the Deputy Programme Manager for delegated operational follow-through; works with assigned speaker and one-time host. Incorporates prior Learning Fellow learner support duties without creating a separate fellow appointment.

- Prepare: confirm learning objectives, regional examples, approved resources, assignment, success measures, speaker approach, materials and timing. Audit assigned Canopy workspace.
- Ready: check links, deadlines, participant instructions, accessibility, run-of-show, host briefing and escalation contacts.
- Deliver: monitor learning quality, engagement, attendance, questions and technical issues. The host manages the broadcast, not learning quality.
- Follow up: ensure resources and assignments are available; provide navigation help, study guidance, evidence-based feedback and approved marking support within assigned permissions. Never complete assessed work for learners or promise eligibility.
- Close: submit concise module report with delivery deviations, learner engagement, assignment progress, access barriers, speaker/host follow-up, incidents and practical recommendations.
- Protect participant data, maintain factual Canopy records, use the dashboard as the official record and avoid competing private trackers. Never access other cohorts or alter requirements without approval.
- Escalate speaker cancellation, content risk, disputed assessments, privacy concerns, harassment and safeguarding issues promptly to the Programme Manager. Do not investigate serious concerns alone.
- First actions: accept appointment, complete Canopy onboarding, meet Manager or Deputy, contact speaker, confirm schedule and host coordination.

## Common standards, escalation and success
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.'),
('host','Programme Host / Moderator','## Programme Host / Moderator
**Proposed eligibility:** confident facilitation or moderation, professional communication, inclusive audience management, reliable internet and availability for the assigned rehearsal and live session.
**Scope:** normally one assigned YouTube Live session; reports operationally to assigned Learning Experience Coordinator. No Canopy dashboard or learner database access.

Session assignment sheet (complete before issue): module; date; confirmed time and timezone; coordinator name/contact; speaker name/title/pronunciation; approved YouTube Live access; run-of-show; technical backup and escalation contact; confirmation deadline.
- Before the session: join technical check, test audio/camera/internet/screen sharing, confirm access, scripts, title, speaker details and timing.
- Opening: welcome viewers, identify WOMATE and the programme, give approved participation guidance and introduce speaker.
- Main session: maintain time, manage transitions, moderate approved questions and keep discussion inclusive.
- Closing: invite coordinator learning and assignment reminders, thank speaker and audience, close clearly.
- After close: confirm broadcast ended; report technical or conduct issues privately.
- Do not change learning content, policy, deadlines or commitments; never share private host access. Escalate disruption or serious conduct issues through approved instructions. Confirm availability and access test with coordinator.

## Common standards, escalation and success
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.'),
('speaker','Guest Speaker / Expert','## Guest Speaker / Expert
**Proposed eligibility:** relevant climate, governance, resilience, innovation or leadership expertise; ability to communicate evidence-informed regional examples to emerging leaders; availability for assigned session and preparation.
- Agree learning objectives, session title, timing, approach and accessible materials with coordinator.
- Deliver evidence-informed content, relevant Asian examples and practical insight; disclose conflicts and responsible AI use where relevant.
- Provide presentation materials, one approved speaker challenge, biography and photograph where consented; support relevant audience questions.
- Confirm recording and media permissions, rehearsal, backup arrangements and any limits on material sharing. Do not make unapproved commitments or access private learner records.

## Common standards, escalation and success
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.')) h(role,title,body)
where auth.uid() is not null and (public.canopy_is_womate_admin(auth.uid()) or exists(select 1 from public.canopy_cohort_staff_assignments a where a.user_id=auth.uid() and a.cohort_key='she-leads-asia-c1-2027' and a.status='active' and a.staff_role=h.role));
$function$
;
-- A recognition certificate is not a graduate completion credential.
create table private.womate_staff_recognition_credentials (
 certificate_code text primary key check(certificate_code ~ '^SLCMP-C2-(PMM|DPMM)-[A-Z]{2}$'),
 recipient_name text not null, recognition_role text not null, issued_label text not null,
 status text not null default 'issued' check(status in ('issued','revoked')), registered_at timestamptz not null default now()
);
alter table private.womate_staff_recognition_credentials enable row level security;
revoke all on private.womate_staff_recognition_credentials from public,anon,authenticated;
insert into private.womate_staff_recognition_credentials(certificate_code,recipient_name,recognition_role,issued_label) values
 ('SLCMP-C2-PMM-LC','Larona Chaba','Programme & Monitoring Manager','November 2026'),
 ('SLCMP-C2-DPMM-MD','Makaria Dadzie','Deputy Programme & Monitoring Manager','November 2026');
CREATE OR REPLACE FUNCTION public.womate_verify_certificate(p_code text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE rec private.womate_staff_recognition_credentials%rowtype; c public.womate_certificate_credentials%rowtype; code text:=upper(btrim(coalesce(p_code,'')));
BEGIN
 IF code ~ '^SLCMP-C2-(PMM|DPMM)-[A-Z]{2}$' THEN
  SELECT * INTO rec FROM private.womate_staff_recognition_credentials WHERE certificate_code=code;
  IF FOUND THEN
   RETURN jsonb_build_object('found',true,'certificate_id',rec.certificate_code,'recipient_name',rec.recipient_name,'programme_name','She Leads Climate Mentorship Programme','cohort','Cohort 2 · 2026','award_type','Certificate of Recognition','recognition_role',rec.recognition_role,'issued_label',rec.issued_label,'status',rec.status);
  END IF;
  RETURN jsonb_build_object('found',false);
 END IF;
 IF code !~ '^SLCMPC02-[0-9]{3,10}$' THEN RETURN jsonb_build_object('found',false); END IF;
 IF now()<'2026-10-29 00:00:00+00'::timestamptz THEN RETURN jsonb_build_object('found',false,'status','not_released'); END IF;
 SELECT * INTO c FROM public.womate_certificate_credentials WHERE credential_code=code LIMIT 1;
 IF FOUND THEN
  IF NOT EXISTS(SELECT 1 FROM public.womate_c2_graduation_release r WHERE r.user_id=c.recipient_id)
   THEN RETURN jsonb_build_object('found',false,'status','pending_final_clearance'); END IF;
  RETURN jsonb_build_object('found',true,'certificate_id',c.credential_code,'recipient_name',c.recipient_name,'programme_name',c.programme_name,'cohort',c.cohort_label,'award_type',c.award_type,'issued_at',c.issued_at,'status',c.status);
 END IF;
 RETURN jsonb_build_object('found',false);
END;$function$
;
-- Authorised appointment extensions: use the already-active, verified historical staff accounts.
create table private.womate_asia_management_stipends (
 assignment_id uuid primary key references public.canopy_cohort_staff_assignments(id) on delete restrict,
 amount_ghs numeric(10,2) not null check(amount_ghs>0),
 due_milestone text not null default 'end of Asia 2027 programme',
 payment_status text not null default 'unpaid' check(payment_status in ('unpaid','paid','cancelled')),
 recorded_at timestamptz not null default now()
);
alter table private.womate_asia_management_stipends enable row level security;
revoke all on private.womate_asia_management_stipends from public,anon,authenticated;
do $appointment$
declare lead_id uuid; deputy_id uuid; ass_id uuid;
begin
 select p.user_id into strict lead_id from public.canopy_profiles p join public.canopy_staff_memberships s on s.user_id=p.user_id join auth.users u on u.id=p.user_id
 where lower(split_part(p.full_name,'@',1))='laronachaba' and s.role='programme_manager' and s.status='active' and u.email_confirmed_at is not null;
 select p.user_id into strict deputy_id from public.canopy_profiles p join public.canopy_staff_memberships s on s.user_id=p.user_id join auth.users u on u.id=p.user_id
 where lower(p.full_name)='makaria mfomah dadzie' and s.role='programme_operations' and s.status='active' and u.email_confirmed_at is not null;
 if lead_id=deputy_id then raise exception 'Distinct verified accounts required'; end if;
 insert into public.canopy_cohort_staff_assignments(cohort_key,user_id,staff_role,region_scope,module_id,status)
 values ('she-leads-asia-c1-2027',lead_id,'programme_lead','Asia',null,'active') returning id into ass_id;
 insert into private.womate_asia_management_stipends(assignment_id,amount_ghs) values(ass_id,500);
 insert into public.canopy_cohort_staff_assignments(cohort_key,user_id,staff_role,region_scope,module_id,status)
 values ('she-leads-asia-c1-2027',deputy_id,'programme_operations','Asia',null,'active') returning id into ass_id;
 insert into private.womate_asia_management_stipends(assignment_id,amount_ghs) values(ass_id,500);
end $appointment$;
