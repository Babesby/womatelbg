create or replace function private.womate_asia_staff_handbooks() returns jsonb language sql stable security definer set search_path='' as $fn$
select coalesce(jsonb_agg(jsonb_build_object('role',h.role,'title',h.title,'body',h.body) order by h.role),'[]'::jsonb)
from (values ('programme_lead','Programme Manager','## Programme Manager
**Proposed eligibility:** programme delivery or team coordination experience, ability to manage distributed volunteers, confidential records and operational risks, and availability across the cohort.
**Purpose:** coordinate delivery continuity, module readiness, cross-module dependencies and follow-through. Report to WOMATE leadership. The Programme Manager retains programme-wide accountability and delegates approved operational work to the Deputy Programme Manager.

- Maintain the approved calendar, role allocations, speaker and host readiness, participant support, reviewer workload, deadlines, attendance and escalations.
- Review Canopy management records for missing, late or inconsistent information; give coordinators clear actions, owners and deadlines and track completion.
- Before each module confirm materials, assignments, live-session access and contingency plans; during delivery monitor exceptions; after delivery confirm reporting and outstanding actions.
- Provide weekly status summaries, risks and decisions to WOMATE leadership. Arrange approved cover for absences and avoid commitments outside delegated authority.
- Refer material scope, financial, partner, public statement, disciplinary, safeguarding and sensitive data decisions to authorised WOMATE leadership under applicable policy.
- First actions: review current calendar and role assignments, complete management onboarding, check every module with the assigned coordinator, agree weekly priorities and escalation contacts.

## Common standards, escalation and success
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.'),
('programme_operations','Deputy Programme Manager','## Deputy Programme Manager
**Engagement:** voluntary and unpaid; programme-wide appointment. Reports to Programme Manager.
**Proposed eligibility:** experience coordinating programme operations or teams, ability to maintain accurate confidential records and track cross-module actions, availability for agreed delivery and delegated cover.
**Purpose:** support the Programme Manager to maintain delivery continuity, coordinate follow-through across modules and ensure Canopy information is current and acted upon. Exercise only delegated operational authority within approved plans and actual authorised workspace permissions.

- Coordinate the programme calendar, module readiness and agreed follow-up actions with the Programme Manager.
- Support Learning Experience Coordinators, resolve routine dependencies and monitor progress, speaker/host readiness, participant support and reporting deadlines.
- Before each module confirm readiness, Canopy setup, speaker and host briefing and YouTube Live operational readiness through authorised channels.
- During delivery monitor exceptions; after delivery confirm module resources, assignment information, follow-up, and module reports. Provide a concise weekly status summary to the Manager.
- Use only granted Canopy access, identify missing or inconsistent management information, record actions and deadlines, and escalate privacy or access concerns. Current workspace permission coverage must be verified before appointment; this brief does not expand permissions.
- Provide continuity and delegated cover when authorised. Refer material scope changes, assessment/certificate rules, participant selection or discipline, safeguarding, sensitive data, financial or partner commitments, public statements, speaker replacement and major scheduling changes to the Programme Manager or authorised leadership.
- For serious conduct or safeguarding issues, preserve confidentiality and escalate immediately without investigating alone. For technical disruption, coordinate the approved incident response with the Coordinator and Host.
- First actions: review current calendar and approval boundaries, complete assigned Canopy onboarding, agree delegation and reporting rhythm with the Manager, review each module and confirm next seven days of priorities.

## Common standards, escalation and success
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.'),
('programme_coordinator','Learning Experience Coordinator','## Learning Experience Coordinator (combined alumni role)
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
$fn$;
revoke all on function private.womate_asia_staff_handbooks() from public, anon;
grant execute on function private.womate_asia_staff_handbooks() to authenticated;
create or replace function public.womate_asia_staff_handbooks() returns jsonb language sql stable security invoker set search_path='' as $fn$ select private.womate_asia_staff_handbooks(); $fn$;
revoke all on function public.womate_asia_staff_handbooks() from public, anon;
grant execute on function public.womate_asia_staff_handbooks() to authenticated;
