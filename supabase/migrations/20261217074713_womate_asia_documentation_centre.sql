create table private.womate_asia_documents (
 id text not null, version integer not null check(version>0), title text not null, category text not null, audience text not null check(audience in ('participant','staff','admin','programme_coordinator','programme_lead','programme_operations')), body text not null check(length(body) between 1 and 100000), status text not null default 'draft' check(status in ('draft','approved')), created_at timestamptz not null default now(), approved_at timestamptz, approved_by uuid, primary key(id,version), check((status='draft' and approved_at is null and approved_by is null) or (status='approved' and approved_at is not null and approved_by is not null))
);
alter table private.womate_asia_documents enable row level security;
revoke all on private.womate_asia_documents from public,anon,authenticated;
insert into private.womate_asia_documents(id,version,title,category,audience,body) select id,1,title,category,audience,body from (values ('participant','Participant handbook','Participant resources','participant','WOMATE / CANOPY / ASIA 2027Participant handbook
She Leads Climate Mentorship · Asia 2027. Applications 1 January–15 February; decisions planned 22 February; programme opens 1 March; onboarding by 7 March; module weeks 8, 15, 22 and 29 March and 5 April; graduation 22 April 2027. Follow confirmed Canopy notices for any changes.
Your learning journey
Complete four lessons each week, practice knowledge checks, attend confirmed sessions and submit the three-part assignment. Games reinforce learning and do not determine academic grades. Save drafts before submitting; each final submission uses an attempt. Check your module deadline and any approved grace period.
Your evidence
Write at least 80 words, use reviewer-accessible HTTPS evidence links, follow the speaker challenge once published, acknowledge collaborators and disclose AI-generated material. Never share private data or interview people without consent. Do not claim uncompleted work as impact.
Support and recognition
Use Ask Canopy for programme guidance and Help & complaints for private support. Check notifications, feedback and your impact portfolio. Spotlight recognises approved work; it does not guarantee graduation or funding. Graduation and certificates depend on verified eligibility. Public media requires separate consent.'),
('coordinator','Coordinator handbook','Staff resources','programme_coordinator','## Learning Experience Coordinator (combined alumni role)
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
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.

### Learning Experience Coordinator — module report
Submit one concise report through the approved Canopy workflow: delivery status and deviations; engagement and assignment progress; recurring questions and barriers; speaker and host follow-up; incidents, escalations and unresolved decisions; recommendations for the next module. The combined coordinator handles learner support previously assigned to fellows. Confirm programme contacts and assigned module in the appointment message. Use approved marking rubrics only.
'),
('speaker','Speaker guide','Staff resources','admin','## Guest Speaker / Expert
**Proposed eligibility:** relevant climate, governance, resilience, innovation or leadership expertise; ability to communicate evidence-informed regional examples to emerging leaders; availability for assigned session and preparation.
- Agree learning objectives, session title, timing, approach and accessible materials with coordinator.
- Deliver evidence-informed content, relevant Asian examples and practical insight; disclose conflicts and responsible AI use where relevant.
- Provide presentation materials, one approved speaker challenge, biography and photograph where consented; support relevant audience questions.
- Confirm recording and media permissions, rehearsal, backup arrangements and any limits on material sharing. Do not make unapproved commitments or access private learner records.

## Common standards, escalation and success
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.'),
('host','Host guide','Staff resources','admin','## Programme Host / Moderator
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
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.

### Programme Host — session instruction sheet (complete individually before issue)
| Session assignment | Confirmed detail |
|---|---|
| Module | [Module title] |
| Date | [Confirmed date] |
| Time | [Confirmed time and timezone — not the 2026 time] |
| Learning Experience Coordinator | [Name and approved contact] |
| Speaker or expert | [Name, title, pronunciation] |
| YouTube Live access | [Approved private access instructions] |
| Technical check and backup | [Time and approved contact] |
| Confirmation deadline | [Deadline] |

| Timing | Host action |
|---|---|
| Before start | Join early, test audio/video/internet/screen sharing; confirm readiness privately. |
| Opening | Welcome viewers, identify WOMATE, give approved participation guidance, introduce speaker. |
| Main session | Maintain time, manage transitions, direct approved audience questions. |
| Final minutes | Invite coordinator learning and assignment reminders, thank speaker and audience, close. |
| After close | Confirm broadcast ended; report technical or conduct issues privately. |

One-time voluntary role; no Canopy dashboard access. Do not change content, policy, deadlines or commitments. Never share private broadcast access. Confirm receipt, availability and successful access test with coordinator by the stated deadline.
'),
('manager','Programme Manager handbook','Staff resources','programme_lead','## Programme Manager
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
('deputy','Deputy Programme Manager handbook','Staff resources','programme_operations','## Deputy Programme Manager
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
All roles use only authorised permissions, confirm recipient and cohort before communications, apply approved deadlines consistently and preserve confidentiality. For safeguarding, harassment, serious conduct or privacy concerns, minimise exposure, preserve relevant facts and escalate immediately through approved procedures. Do not investigate alone or publish learner information. For technical disruption, follow the approved incident route and report the outcome. Success means module readiness, timely learner support, accurate dashboard records, effective live delivery, useful reports and early escalation of risks.

### Deputy Programme Manager — weekly working rhythm
| Stage | Required action |
|---|---|
| Start of cycle | Review calendar, staffing, dependencies, outstanding decisions and authorised dashboard status with Programme Manager. |
| Before module | Check coordinator readiness, speaker status, host briefing, Canopy setup and YouTube Live readiness through assigned access. |
| During delivery | Monitor exceptions; coordinator leads learning; host manages live transitions. |
| After module | Check resources, assignment information, support actions, records and module report. |
| Weekly close | Report progress, overdue items, risks, decisions and next priorities. |
'),
('admissions','Admissions reviewer guide','Staff resources','admin','## Purpose
Review Asia 2027 applications consistently, confidentially and against the approved eligibility criteria. The programme has competitive entry; application submission does not guarantee selection.
## Review workflow
1. Select the correct Asia 2027 cohort in Admin → Applications & selection. Verify email ownership and application completeness using the actual records.
2. Apply only approved criteria. Assess each candidate against the same criteria; record evidence, rationale and any conflict of interest. Recuse yourself if a conflict cannot be managed.
3. Distinguish incomplete information from ineligibility. Refer unclear cases to authorised leadership rather than inventing a scoring rule.
4. Record the authorised decision in Canopy. Confirm the recipient, decision and cohort before sending communications through the approved queue. Do not promise admission, funding or certificates.
5. Protect access codes, applicant information and reviewer notes. Do not export or forward records to unauthorised recipients.
## Approval required
Final eligibility, capacity, scoring or tie-break rules and reviewer escalation contacts must be confirmed before operational use. No new scoring policy is established by this draft.'),
('assessment','Assessment guide','Participant resources','participant','## Assessment at a glance
Paragraph response: 25 marks. Practical evidence: 25 marks. Speaker challenge: 50 marks. Pass mark: 80/100.
## Submission
Complete the required paragraph (at least 80 words), provide accessible HTTPS links to practical evidence and speaker challenge, and follow the published instructions when each module opens. Save progress before submitting. Check the displayed deadline, grace period, feedback and available attempts.
## Academic integrity
Credit collaborators and sources, disclose AI-generated material, verify claims and obtain consent before sharing personal information. Do not claim work that has not been completed.
## Feedback
Review feedback and revise only the requested components when revision is authorised. Official decisions are recorded in Canopy. Knowledge checks and games support learning; they are not extra assignment marks.
## Review boundary
This guide does not disclose future assignments, model answers or internal rubrics. Follow current published programme requirements.'),
('partner','Partner information pack','Institutional partnerships','admin','# She Leads Asia 2027 — institutional partnership outreach pack (draft)

## Purpose
WOMATE invites universities, research institutions and relevant organisations to explore collaboration in climate knowledge, mentorship and emerging women''s leadership across Asia. Participation in an initial discussion or enquiry does not create a binding commitment.

## Programme
She Leads Climate Mentorship, Asia Cohort 1, 2027. Participant applications 1 January–15 February 2027; programme begins 1 March; five modules 8 March–5 April; graduation Thursday, 22 April 2027. Staff recruitment and initial institutional enquiries close at the end of 15 January GMT. The five teaching weeks remain unchanged. Graduation is scheduled for 22 April 2027. Engagement scope is agreed individually.

## Possible partnership contributions
- Share the participant recruitment opportunity through relevant university networks.
- Nominate a subject specialist or expert for an agreed virtual session.
- Support regionally relevant case studies, educational resources or independent academic review.
- Explore mentorship or knowledge exchange without committing institutional resources until approved.
- Discuss future collaboration and consent-based recognition.

## Follow-up and agreement
Log the actual contact date and outcome in the tracker, schedule a follow-up, and record meetings and proposed contributions. Do not mark an institution confirmed until an authorised representative and WOMATE have approved scope, responsibilities, branding, confidentiality, data protection, any recording/media consent, and termination/withdrawal arrangements. A separate written agreement or MoU should be reviewed and approved before signature. Do not imply financial, accreditation, endorsement or certificate commitments.

## Information pack and MoU
This is a draft outreach pack, not a signed agreement or a final institutional information pack. Detailed proposal, formal MoU, outreach recipient list and legal approval remain outstanding.

## Contact
Institutional enquiries: https://www.womate.org/she-leads/asia/partners. No financial, accreditation or endorsement commitment is implied.'),
('user-guide','Canopy user guide','Participant resources','participant','## Getting started
Sign in using your authorised Canopy account. Complete onboarding and select the correct cohort. Do not share passwords or access codes.
## Learning
Open Course, choose an available module and start a lesson. Finish the reader and select Complete lesson. Check the lesson ticks and Progress page. Modules open according to the published schedule.
## Assignments
Open Assignments, read the current instructions, enter your paragraph and accessible HTTPS evidence links, save progress and submit when ready. Review deadlines, attempt limits and feedback before submitting. Use the private browser check for shared links.
## Sessions and support
Use Schedule for confirmed session information; check notifications regularly. Ask Canopy provides guidance; Help & complaints is for private support. For a technical problem, report the page, device, time and error without sharing passwords.
## Your records
Review Progress and Impact profile. Certificate and graduation availability depend on confirmed eligibility. Use Sign out on shared devices.'),
('conduct','Staff code of conduct','Governance and safeguarding','staff','## Professional standards
Treat participants and colleagues respectfully, fairly and without discrimination or harassment. Use inclusive language and maintain professional boundaries. Staff appointments are voluntary and unpaid; do not make unauthorised financial, partner or policy commitments.
## Confidentiality and conflicts
Access only records necessary for your assigned role. Do not share credentials, private learner information or assessment materials outside authorised channels. Disclose conflicts of interest and recuse yourself where appropriate.
## Academic integrity
Provide guidance and constructive feedback without completing assessed work for participants. Do not disclose unreleased assignments or expected answers. Apply approved requirements consistently.
## Safeguarding and escalation
Report serious conduct, harassment, privacy or safeguarding concerns promptly through the authorised route. Preserve confidentiality and do not investigate alone. Retaliation is unacceptable.
## Approval required
Leadership must confirm reporting contacts, disciplinary process and applicable safeguarding policy before final issue.'),
('agreement','Participant agreement','Participant resources','participant','## Draft for legal and programme review
This proposed agreement describes participation expectations. It is not an executed contract or a recorded acceptance.
## Participation
I will use my own authorised account, follow published programme dates and requirements, engage respectfully and communicate barriers through the approved support channels. I understand that participation does not guarantee graduation, funding or employment.
## Work and integrity
I will submit my own work, acknowledge collaborators and sources, disclose relevant AI use, and avoid fabricated evidence. I will respect others'' privacy and obtain consent for identifiable information.
## Data and media
I will follow the applicable WOMATE privacy notice and avoid sharing confidential records. Public photographs, recordings and testimonials require separate appropriate consent; this agreement does not grant blanket publicity rights.
## Support and changes
I may seek support, report concerns privately or request withdrawal through authorised channels. Programme rules and eligibility are governed by the approved published policies.
## Before issue
Confirm the legal entity, applicable terms, privacy notice, complaints and withdrawal procedure, consent language, effective date and acceptance mechanism. No participant is deemed to have accepted this draft.'),
('incident','Incident response guide','Governance and safeguarding','staff','## Recognise and protect
Examples include safeguarding concerns, harassment, unauthorised data disclosure, account compromise and live-session disruption. If there is immediate danger, prioritise safety and appropriate local emergency assistance.
## Report
Notify the Programme Manager or authorised escalation contact promptly. If the concern involves that person, use an alternative authorised leadership channel. Record essential facts, time, affected service and actions; avoid unnecessary personal details.
## Contain
Use only authorised actions: stop unsafe sharing, restrict further access through approved administrators, preserve relevant evidence securely and use approved contingency arrangements for technical disruption. Do not investigate serious concerns alone or circulate allegations.
## Follow through
Authorised leadership assigns an incident owner, assesses severity, determines notifications under applicable obligations, records decisions and confirms recovery. Share information strictly on a need-to-know basis.
## Before issue
Approve named contacts, alternative channels, incident severity and escalation timeframes, emergency arrangements, retention and notification obligations. This draft does not establish legal reporting deadlines.'),
('graduation','Graduation guide','Graduation and alumni','participant','## Preparing for graduation
Complete the published lessons, approved assignments and verified attendance requirements. Check your Canopy Progress page and respond to outstanding feedback. Verify selection-code and eligibility requirements with programme staff.
## Review and recognition
Graduation eligibility is reviewed by authorised staff. Do not assume that a progress percentage, Spotlight recognition or submitted assignment guarantees a certificate. Check the official graduation workspace and notifications.
## Ceremony and certificates
Asia 2027 graduation is scheduled for 22 April 2027; follow confirmed timing, access and instructions. Certificates become available after approved eligibility review and issuance. Report errors privately.
## Reflections and consent
Share reflections only through the approved workflow. Public images, recordings and testimonials require appropriate consent.
## Before issue
Confirm ceremony arrangements, final eligibility rules, escalation and certificate correction process.'),
('alumni','Alumni guide','Graduation and alumni','participant','## Continuing your journey
After verified graduation, check Canopy for the alumni opportunities and access available to your account. Maintain accurate profile and portfolio information.
## Community and opportunities
Engage respectfully in mentorship, networking, opportunities and missions where available. Check eligibility, application requirements and deadlines; no opportunity or funding is guaranteed.
## Supporting the next cohort
Verified alumni may apply for Learning Experience Coordinator opportunities when recruitment opens. Appointment and role permissions require separate approval.
## Responsible participation
Protect personal information, credit collaborators, report concerns privately and respect the rules of each opportunity. Do not claim an unconfirmed appointment or partnership.
## Before issue
Confirm alumni access duration, renewal arrangements, mentorship scope and support contacts.')) v(id,title,category,audience,body);
create function private.womate_asia_document_list() returns jsonb language sql stable security definer set search_path='' as $fn$
select coalesce(jsonb_agg(to_jsonb(d)-'approved_by' order by d.category,d.title),'[]'::jsonb) from private.womate_asia_documents d
where auth.uid() is not null and (
(public.canopy_is_womate_admin(auth.uid()) and d.version=(select max(x.version) from private.womate_asia_documents x where x.id=d.id))
or (d.status='approved' and d.version=(select max(x.version) from private.womate_asia_documents x where x.id=d.id and x.status='approved') and (
(d.audience='participant' and exists(select 1 from public.canopy_cohort_memberships m where m.user_id=auth.uid() and m.cohort_key='she-leads-asia-c1-2027' and m.status in ('active','completed')))
or exists(select 1 from public.canopy_cohort_staff_assignments a where a.user_id=auth.uid() and a.cohort_key='she-leads-asia-c1-2027' and a.status='active' and (d.audience='staff' or d.audience=a.staff_role))
)));
$fn$;
create function private.womate_asia_document_change(p_id text,p_version integer,p_action text,p_body text default null) returns void language plpgsql security definer set search_path='' as $fn$
declare r private.womate_asia_documents%rowtype;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Admin only'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_id,0));
 select * into r from private.womate_asia_documents where id=p_id order by version desc limit 1;
 if not found or r.version<>p_version then raise exception 'Document changed; reload'; end if;
 if p_action='approve' and r.status='draft' then
 update private.womate_asia_documents set status='approved',approved_at=now(),approved_by=auth.uid() where id=p_id and version=p_version;
 elsif p_action='revise' and length(btrim(coalesce(p_body,''))) between 1 and 100000 then
 insert into private.womate_asia_documents(id,version,title,category,audience,body) values(r.id,r.version+1,r.title,r.category,r.audience,p_body);
 else raise exception 'Invalid document action'; end if;
end;$fn$;
create function public.womate_asia_document_list() returns jsonb language sql stable security invoker set search_path='' as $fn$ select private.womate_asia_document_list(); $fn$;
create function public.womate_asia_document_change(p_id text,p_version integer,p_action text,p_body text default null) returns void language sql security invoker set search_path='' as $fn$ select private.womate_asia_document_change(p_id,p_version,p_action,p_body); $fn$;
revoke all on function private.womate_asia_document_list(),public.womate_asia_document_list(),private.womate_asia_document_change(text,integer,text,text),public.womate_asia_document_change(text,integer,text,text) from public,anon;
grant execute on function private.womate_asia_document_list(),public.womate_asia_document_list(),private.womate_asia_document_change(text,integer,text,text),public.womate_asia_document_change(text,integer,text,text) to authenticated;
