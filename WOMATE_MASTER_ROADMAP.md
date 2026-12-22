# WOMATE & CANOPY — Master Development Roadmap (Releases 01–15)

**Baseline: 5 December 2026.** This is the project continuity register. The immediate focus is She Leads Asia Cohort 1, 2027, while preserving Africa Cohort 2, 2026 and Africa Cohort 3, 2027. Releases 11–13 are future proposals, not launch commitments.

> Public-repository edition: confidential enrolment targets, detailed vulnerability inventories, private operational data, account identifiers and credentials are deliberately excluded. Keep the internal handoff and security test evidence in restricted storage.

## Permanent engineering and programme rules

- Preserve historical records and working 2026 functionality; use 2026 Canopy as the design and functionality benchmark.
- Maintain strict learner, staff, module and cohort isolation. Correct critical confirmed security defects immediately.
- No paid services, subscription upgrades or spending-protection changes without explicit approval. Optimise database, storage, egress, scheduled jobs and hosting usage.
- Inspect existing code before modifying it; avoid rebuilding working features, unrelated changes and unnecessary dependencies.
- Implement all related batches, validate, consolidate into one commit and one production deployment per release wherever feasible. Do not push each small change to main. Use non-deploying development workflows where possible.
- Never expose secrets, private keys, service-role credentials, learner records or confidential enrolment targets. Do not stage all untracked local files indiscriminately.
- Distinguish planned, implemented, committed, deployed, acceptance-tested and fully completed. Never fabricate test results. Record commit, migration, deployment and test evidence.
- Preserve official programme dates unless explicitly changed. Do not publish communications, partner claims or campaign assets without approval.
- Deliver technical, academic, creative, operational and manual preparation, not just code.
- Do not introduce expansion features at the expense of launch readiness. Human academic and administrative judgement remains authoritative.

## Release status at baseline

| Release | Focus | Status |
|---|---|---|
| 01 | Admissions, recruitment and security | Implemented foundation; revisit and acceptance-test |
| 02 | Onboarding and participant experience | Implemented foundation; revisit and acceptance-test |
| 03 | Learning workspace and assessments | Implemented foundation; revisit and acceptance-test |
| 04 | Asian curriculum and interactive learning | Implemented foundation; academic, visual and functional review |
| 05 | Staff operations and multimedia | Deployed previously; acceptance pending |
| 06 | Graduation, credentials and alumni | Development addressed; final deployment and acceptance require verification |
| 07 | UI/UX quality and 2026 parity | Next |
| 08 | Academic, creative, recruitment and operational readiness | Pending |
| 09 | Cybersecurity, privacy and intellectual property | Partial; comprehensive hardening pending |
| 10 | Production acceptance and launch | Pending |
| 11 | Global programme expansion and institutional infrastructure | Future proposal |
| 12 | Career development, partnerships and financial sustainability | Future proposal |
| 13 | Responsible AI, research and global impact intelligence | Future proposal |

## Releases 01–06 — Revisit and close outstanding acceptance

The numbered items below are closure work packages, not a claim that the original implementation batches have been renamed or are unimplemented. Preserve existing features and correct only verified defects.

### Release 01 — Admissions, recruitment and security
- [ ] 01.1 Expression of interest and acknowledgement.
- [ ] 01.2 Application forms, eligibility and consent.
- [ ] 01.3 Duplicate prevention and applicant identity verification.
- [ ] 01.4 Assessment, scoring and reviewer permissions.
- [ ] 01.5 Selection, rejection and waitlisting.
- [ ] 01.6 Selection scratch cards and secure codes.
- [ ] 01.7 Offer acceptance, expiry and reminders.
- [ ] 01.8 Email delivery, retries, deduplication and notifications.
- [ ] 01.9 Capacity enforcement and cohort isolation; keep internal capacity confidential.
- [ ] 01.10 Full authorised real-account admissions journey.
Distinguish expression of interest, application, acceptance and enrolment.

### Release 02 — Onboarding and participant experience
- [ ] 02.1 Account creation and sign-in.
- [ ] 02.2 Email verification.
- [ ] 02.3 Password recovery.
- [ ] 02.4 Secure admissions-to-account linking.
- [ ] 02.5 Profile completion.
- [ ] 02.6 Participant agreement and privacy consent.
- [ ] 02.7 Country, timezone and learning goals.
- [ ] 02.8 Welcome and countdown.
- [ ] 02.9 Correct cohort activation and access restrictions.
- [ ] 02.10 Desktop/mobile onboarding acceptance.

### Release 03 — Learning workspace and assessments
- [ ] 03.1 Lesson access and persistent progress.
- [ ] 03.2 Module release conditions and access restrictions.
- [ ] 03.3 Quiz answers, scoring and persistence.
- [ ] 03.4 Assignment drafts and recovery.
- [ ] 03.5 Submission and acknowledgement.
- [ ] 03.6 CanopyCanvas saving, recovery and integration.
- [ ] 03.7 Opportunities and funding eligibility.
- [ ] 03.8 Attendance and timezone accuracy.
- [ ] 03.9 Grading, feedback, revisions and notifications.
- [ ] 03.10 End-to-end learning and assessment regression.
Verify lesson and quiz completion, draft, submission, assigned coordinator receipt, grading, notification, revision, approved portfolio entry, mission/attendance evidence and graduation eligibility.

### Release 04 — Asian curriculum and interactive learning
The existing five-module, twenty-lesson foundation includes thirteen educational illustrations, five embedded module welcome videos, brain teasers, matching games, knowledge checks, read-aloud, practical assignments and CanopyCanvas integration according to the handoff. Playback acceptance remains separate; Asia lesson academic acceptance confirmed by owner on 17 December 2026. Do not rewrite unnecessarily or restore removed external microphone controls.
- [ ] 04.1 Scientific accuracy of twenty lessons.
- [ ] 04.2 Asian case studies and regional representation.
- [ ] 04.3 References, citations and external links.
- [ ] 04.4 Asian women climate leadership examples.
- [ ] 04.5 Learning outcomes.
- [ ] 04.6 Knowledge checks, brain teasers and matching games.
- [ ] 04.7 Illustrations, SVG frameworks and infographics.
- [ ] 04.8 Five embedded video playback tests.
- [ ] 04.9 Female read-aloud, Listen/Pause/Resume/Stop and browser compatibility.
- [x] 04.10 Independent academic review and approval — Asia 2027 twenty lessons; owner confirms independent reviewer approval 17 December 2026.

### Release 05 — Staff operations and programme delivery
- [ ] 05.1 Asia programme manager dashboard.
- [ ] 05.2 Operations staff permissions.
- [ ] 05.3 Module coordinator restrictions.
- [ ] 05.4 Learning fellow workspace.
- [ ] 05.5 Guest speaker management.
- [ ] 05.6 Live schedules and attendance.
- [ ] 05.7 Grading, feedback and moderation.
- [ ] 05.8 Staff-to-learner communications.
- [ ] 05.9 Reporting and monitoring.
- [ ] 05.10 Staff invitations, access revocation and authorised account testing.
Confirm staff can only access assigned cohorts, modules and records.

### Release 06 — Graduation, certificates and alumni
- [ ] 06.1 Graduation eligibility using authorised test records.
- [ ] 06.2 Actual certificate issuance, downloads and revocation.
- [ ] 06.3 Printed credential ID, QR and public verification.
- [ ] 06.4 Graduation celebration and video playback.
- [ ] 06.5 Portrait Studio generation and export.
- [ ] 06.6 Graduate reflections: consent, moderation, status, revision, resubmission, withdrawal, cohort wall and notifications.
- [ ] 06.7 Automatic alumni eligibility: valid registered credential, approval, release date, active membership, revocation and historical graduate access; retain learning and portfolio access.
- [ ] 06.8 Voluntary alumni directory, profile visibility, skills, interests, country/cohort, mentorship requests, consent-based introductions and administrative oversight. No private contact details exposed.
- [ ] 06.9 Regional/global partner opportunities, consented placement, quarterly check-ins, evidence, employment, leadership, research, climate projects and aggregate impact reporting.
- [ ] 06.10 Deployment confirmation, authenticated security and historical cohort regression.
Development was consolidated through commit cbf5a693735432b3e431c3900ebb6fb8781470c6. Prior commits 4b93ef7be67707104db81aafc138ebaae3121da3 and ba58c6eb05580df193a33256889a9de6b5d36453 reported successful deployments. Latest deployment was pending at last recorded check; reverify. Initial database checks found no historical graduate eligibility regression, but real-account workflows, certificate revocation/issuance, introductions and full security acceptance remain outstanding. Do not create a separate production deployment solely to close documentation; consolidate verified corrections into the next relevant release.

## Release 07 — UI/UX and 2026 design parity

- [x] 07.1 Authentication, registration, verification, recovery, onboarding — owner production acceptance 22 December 2026 (9/9 checks passed; no issues reported).
- [ ] 07.2 Dashboard, sidebar, navigation, welcome and countdown.
- [ ] 07.3 Learning journey, course/module/lesson interfaces.
- [ ] 07.4 Quizzes, brain teasers, games and read-aloud.
- [ ] 07.5 Assignment drafts, submissions, grading, feedback and revisions.
- [ ] 07.6 CanopyCanvas, portfolio and Climate Missions.
- [ ] 07.7 Weekly schedules, live sessions, attendance and resources.
- [ ] 07.8 Talent Discovery, opportunities, funding and Ask Canopy.
- [ ] 07.9 Notifications, support, complaints, profile and settings.
- [ ] 07.10 Mobile, tablet, desktop, accessibility, themes and visual regression.

Compare actual 2026 and 2027 screens side by side. Retain typography, colour, buttons, icons, navigation, premium editorial layout, spacing, hierarchy, illustrations, animations, and interaction quality. Check loading, empty, error and success states, keyboard navigation, screen readers, contrast, light/dark modes, correct dates and timezones. Remove dead controls, unfinished placeholders, unnecessary helper text, duplicate fetching and incorrectly inherited content. Optimise images, caching, layout stability and browser compatibility.

Public website review: homepage, Asia landing page, expression of interest, application portal, applicant status, selection scratch card, acceptance, selected participant showcase with consent, FAQs, contact/support, leadership profiles, testimonials, certificate verification, SEO and social previews. Fold relevant earlier release fixes into this release. Target one production deployment.

## Release 08 — Academic, creative, recruitment and operational readiness

- [x] 08.1 Final academic review and regionalisation — Asia 2027 owner and independent academic review confirmed 17 December 2026.
- [x] 08.2 Assessment rubrics, sample submissions and academic quality — Asia 2027 manual review and approval completed 17 December 2026 (owner confirmation); technical regression remains separate.
- [ ] 08.3 Participant and facilitator handbooks.
- [ ] 08.4 Public recruitment landing pages and application experience.
- [ ] 08.5 Flagship campaign identity, flyers and digital assets.
- [ ] 08.6 Recruitment communications and campaign calendar.
- [ ] 08.7 Partnerships, university outreach and country recruitment.
- [ ] 08.8 Staff appointments, orientation and role preparation.
- [ ] 08.9 Speaker confirmations, live session schedules and materials.
- [ ] 08.10 Programme rehearsal and academic/operational acceptance.

### Academic content
Active curriculum: five modules, four lessons each, not the older six-module draft.
1. Climate Risk Across Asian Communities.
2. Gender-Responsive Resilience and Adaptation.
3. Regional Climate Solutions and Responsible Innovation.
4. Governance, Finance and Public Influence.
5. Cross-Regional Leadership and Professional Pathways.

Asia 2027 lesson and assessment manual reviews, five practical assignments, marking rubrics, sample submissions, feedback templates, educational games and Climate Mission instructions approved by owner 17 December 2026 (14.02–14.03). Remaining separate work includes worksheets where required, handbook approval, speaker briefings, presentation materials, video playback and technical regression.

### Creative asset register
Produce finished WOMATE-branded assets, not reference images:
- Pre-launch: coming soon, save the date, expression-of-interest campaign.
- Recruitment: flagship flyer, applications open, eligibility, benefits, how to apply, FAQs, tips, application launch video.
- Outreach: country-targeted graphics, university/partner kits, ambassador cards, institutional announcements.
- Countdown: 30, 14, 7, 3 days, 24 hours, final call and applications closed.
- Selection: selected, waitlisted and unsuccessful messages, personalised cards, welcome and onboarding.
- Team: programme manager, deputy programme manager, coordinators, hosts, assessors, guest speaker announcements.
- Learning: five module covers, session posters, assignment reminders, Climate Missions, participant spotlights and milestones.
- Graduation: countdown, invitation, agenda, personalised graduate cards, certificate artwork and recognition.
- Post-programme: alumni announcements, opportunities, impact report, testimonials and achievements.

Design direction: premium international editorial identity; strict grid, generous margins, authentic colours, refined typography, intentional negative space, culturally appropriate imagery. Avoid stock-template appearance.

### Communications and recruitment
Prepare and test interest acknowledgement, application receipt, incomplete application follow-up, selection/waitlist/rejection, offer acceptance and deadlines, account activation, welcome/orientation, module releases, live sessions, assignments, grading/revision, attendance, inactivity/support, graduation, certificate and alumni follow-up. Verify domain authentication, SPF/DKIM/DMARC, bounce/retry handling, deduplication, timezones and inbox receipt. Capacity-plan email throughput; do not assume selection email batches can be delivered instantly. No campaign sends without approval.
Prepare recruitment calendar across relevant social channels, media release, information sessions, institutional outreach and country-specific partnerships. Track recruitment and support enquiries.

### Manual responsibilities
Appoint programme manager, deputy programme manager, operations team, combined alumni coordinators, hosts, speakers, assessors, support staff, regional partnerships lead, communications and graduation teams. No separate new Asia Learning Fellow appointment. Confirm session times, meeting links, webinar capacity, recording and attendance procedures, assessment deadlines and marking calibration already approved for Asia 2027 under 14.03; confirm staffing workload and escalation policies, regional outreach, policy consent, academic approvals, creative approvals and ceremony. Plan workload as participants × five assignments × average marking minutes / 60; include revisions and administration. Confirm actual capacity privately.
Only technical changes need a production deployment; asset and handbook preparation does not.

### 8 December 2026 — approved recruitment and engagement arrangements

- Asia 2027 speaker, host, verified-alumni coordinator and institutional partner recruitment opened in the live settings on 8 December 2026. All four public status responses were verified open; the separate fellow route remains closed. Closing boundary: 16 January 2027 00:00 UTC (end of 15 January GMT). The partner enquiry window follows the same dates; partnership is institutional collaboration, not staff employment.
- All staff appointments are voluntary and unpaid. No paid services, financial commitments or automatic role grants are authorised.
- Participant applications retain 1 January–15 February 2027. Historical Africa 2026 roles and records remain unchanged.
- Host portrait and landscape, partner portrait and landscape, and internal alumni coordinator artwork received, in addition to the previously created participant and speaker artwork. Artwork creation complete for these categories; final approval, format checks, asset upload and website integration still pending. The singular flyer URL /she-leads/asia/host is the canonical public route; /she-leads/asia/hosts remains a supported alias rendering the same recruitment component. The earlier redirect has been removed to avoid cached redirect loops.
- The 2026 host session instruction sheet, deputy manager brief and coordinator brief inform the expanded Asia 2027 staff handbook drafts. The Deputy Programme Manager is retained as a distinct voluntary appointment, reporting to the Programme Manager. Only the separate new Asia Learning Fellow role is retired. Deputy appointment and scoped Canopy permissions must be verified; no public deputy application route has been approved. Live session times, volunteer workload, final role eligibility, safeguarding procedure and handbook approval remain outstanding.
- Authenticated submission acceptance, automatic emails and digital appointment acceptance remain outstanding. No recruitment emails sent in this pass.


### Release 08 update — public applications and creative scope
- Public hosts, speakers and institutional partners apply without a Canopy account. Coordinator recruitment remains verified-alumni only. Existing management appointment workflow retained for Programme Manager and Deputy; no new public route authorised. Public applications are private, deduplicated and subject to rate caps and honeypot; email ownership is pending until an administrator independently confirms it. Database enforces confirmation before shortlisting. Automatic email acknowledgement and verification, decision mail and retries remain outstanding; no emails sent by this change.
- 08.5 B: skip participant application opening, deadline reminder and last-chance graphics (owner decision). Other campaign assets remain as previously tracked. I Have Been Selected graphic already implemented per owner; no duplicate work. Separate speaker and host graphics merged into one live-session graphic, deferred until confirmed speaker/host and session details. Recruitment artwork integration still pending.
- 08.3/08.8: handbook drafts retain the distinct voluntary Deputy Programme Manager and adapt 2026 host session instructions, deputy management rhythm and coordinator module reporting; final handbook/eligibility approval and role permission acceptance pending. No confirmed 2027 live session time inferred from 2026.


### Release 08.6 / 08.7 — recruitment communications and partnership pipeline
- Recruitment-specific transactional email templates, one-time email ownership confirmation, receipt, shortlist, selection, rejection and appointment notification triggers implemented for Asia 2027. Shared Gmail worker uses existing daily/hourly/batch limits, atomic message claims, bounded recruitment retries and manual reconciliation of ambiguous outcomes. No participant admission or role grant from staff mail. New public verification emails additionally capped to 30/day and one per address per 24 hours; manual email ownership fallback retained.
- Recruitment mail is held by default pending production verification of the public confirmation route; administrator-only enable/pause control and per-application delivery history provided. Previously received applications are not backfilled automatically; individually queue them if approved. No mass sends. Gmail inbox receipt, public browser confirmation and authenticated admin acceptance still require verification. Campaign calendar tracking and formal communication approvals remain open.
- Private institutional outreach pipeline, country filter, contact and official website, stages, notes, next follow-up, activity history, approved manual draft introduction/follow-up and import from verified inbound enquiry implemented. Draft institutional outreach pack prepared. No cold outreach sent, no institutions treated as confirmed. Country-specific institutional research/contact verification, meetings, legal MoU review, partnership onboarding and final operational acceptance remain outstanding.


### 12 December 2026 — owner completion and approval record

**08.1 — Academic curriculum review (manual checklist 5/5):**
- [x] Five-module curriculum structure approved.
- [x] All 20 lesson contents reviewed by owner.
- [x] Independent climate specialist review arranged.
- [x] Asian case studies and regional examples approved.
- [x] Lesson illustrations and infographics approved.

Superseded on 17 December 2026: owner confirms independent specialist approval of all 20 Asia lessons and final owner review, including references and regional examples. Technical integration and functional acceptance remain separate.

**08.4 — Recruitment infrastructure (manual checklist 1/5):**
- [x] Public speaker application tested by owner.
- [ ] Public host application, partner enquiry and verified-alumni coordinator application tests; final recruitment experience approval.
Owner-reported speaker test is recorded separately from end-to-end technical acceptance and email delivery.

**08.5 — Creative assets and videos (manual checklist 2/12):**
- [x] Final recruitment artwork approved.
- [x] Five Synthesia module introduction videos prepared.
Video URLs/files, playback, asset format checks and website/Canopy integration remain outstanding unless separately verified. Other creative items remain pending or previously skipped/deferred. No repeat approval requested for the approved artwork.

**08.2 — Superseded by final owner manual approval on 17 December 2026 (14.03):** paragraph 25 marks, practical 25 marks, speaker challenge 50 marks, pass mark 80/100; owner also approved attempts, selective revision, retained marks, rubrics and samples. Independent technical enforcement and regression verification remain separate. Keep internal draft rubrics and fictional examples out of the participant assignment page. No historical learner results changed.

**Canopy presentation:** simplify shared sign-in UI, make Asia lesson concept frameworks interactive, remove redundant inline Myth Busters while retaining the existing activity, add word-search and Climate Crush sound feedback, collapse completed Climate Crush board, simplify Asia assignment presentation. Source implementation and browser acceptance are separate. No technical item is marked verified by these manual approvals.

## Release 09 — Cybersecurity, privacy and intellectual property

- [ ] 09.1 Authorised vulnerability and attack-surface assessment.
- [ ] 09.2 Anti-scraping, automated bots and abuse prevention.
- [ ] 09.3 Protected curriculum and intellectual property.
- [ ] 09.4 API authentication, rate limiting and input validation.
- [ ] 09.5 RLS, privileged functions and cohort isolation.
- [ ] 09.6 MFA, account takeover prevention and session security.
- [ ] 09.7 Staff/administrator permissions and audit logging.
- [ ] 09.8 Private storage, uploads and personal information protection.
- [ ] 09.9 Monitoring, backups and incident response.
- [ ] 09.10 Authorised penetration testing, remediation and deployment.

### Security acceptance register
- Authentication: admin MFA where feasible, staff account protection, email verification, password recovery, session expiry/revocation, account takeover, invitation codes, infrastructure access.
- Database/API: audit exposed privileged functions, fixed search paths, grants, RLS, views, ownership, cross-cohort and cross-module permissions, direct object access, privilege escalation, admissions, assessments, grading, exports, injection and rate limiting.
- Storage/privacy: bucket policies, private photos and assignments, documents, Drive sharing, expiring links, reviewer notes, Talent Discovery and alumni consent, retention, deletion, data transfer and privacy notices.
- Web/IP: authenticated delivery for protected materials, release enforcement, prevent anonymous bulk extraction, spam/bot controls, CAPTCHA where appropriate, CSP/security headers, XSS, malicious uploads, dependency review. Preserve legitimate SEO for public content. Do not rely on right-click blocking or robots.txt. No system can be guaranteed impossible to copy or hack.
- Infrastructure: repository access, secrets, service-role keys, administrator logs, unusual access monitoring, backups, restoration, breach response and independent authorised testing.
- Review security advisor findings individually; a warning is not automatically an exploitable vulnerability. Detailed findings and evidence must remain private.
- Review organisation-wide quotas, database, storage, egress, authentication, Realtime, edge functions, scheduled jobs, other projects, billing reset and service interruption contingency. Stay within approved Free Plan budget; no plan changes without approval.

## Release 10 — Production acceptance and launch
- [ ] 10.1 Full participant journey.
- [ ] 10.2 Admin/staff journey.
- [ ] 10.3 Assignment submission, grading and revision.
- [ ] 10.4 Graduation, certificates and alumni.
- [ ] 10.5 Cross-cohort and historical regression.
- [ ] 10.6 Mobile, accessibility and visual acceptance.
- [ ] 10.7 Performance and infrastructure optimisation.
- [ ] 10.8 Backup, recovery and restoration.
- [ ] 10.9 Administrator manuals and operational documentation.
- [ ] 10.10 Final launch approval and consolidated deployment.

Test anonymous, applicant, unsuccessful, waitlisted, accepted, two distinct Asia learners, historical Africa learner, Africa 2027 learner, manager, module coordinator, fellow, administrator, verified graduate, unverified graduate and revoked credential holder using authorised accounts and controlled test data. Verify positive and negative access checks without altering genuine graduate records.
Document master administration, admissions, programme management, coordinator, fellow, learner, speaker, assessment, graduation, alumni, incident response, backup/recovery and launch-day procedures.
Launch gates: technical, security, visual, academic, creative, operational and infrastructure readiness. Separate application launch from programme activation and eventual graduation acceptance.

## Release 11 — Global programme expansion and institutional infrastructure (future)
- [ ] 11.1 Centralised programme/cohort creation engine.
- [ ] 11.2 Regional and country configuration.
- [ ] 11.3 Reusable curriculum management.
- [ ] 11.4 Multilingual learning and communications.
- [ ] 11.5 Regional chapters and country representatives.
- [ ] 11.6 University and institutional partnership portals.
- [ ] 11.7 Specialist courses and masterclasses.
- [ ] 11.8 International faculty and expert directory.
- [ ] 11.9 Institutional governance and regional reporting.
- [ ] 11.10 Global scalability, security and deployment.
Goal: enable authorised administrators to launch new programmes without extensive code rewriting, preserving isolation; potential future regions subject to approval.

## Release 12 — Careers, partnerships and financial sustainability (future)
- [ ] 12.1 Advanced Talent Discovery.
- [ ] 12.2 Verified portfolios and skills.
- [ ] 12.3 Employer/partner portal.
- [ ] 12.4 Internship, employment and volunteering marketplace.
- [ ] 12.5 Research collaboration and professional project matching.
- [ ] 12.6 Advanced mentorship and networking.
- [ ] 12.7 Scholarships, grants and funding.
- [ ] 12.8 Sponsorship, donations and institutional funding management.
- [ ] 12.9 Sustainable revenue models and financial reporting.
- [ ] 12.10 Partner verification, privacy, security and deployment.
Potential models: sponsorship, institutional training, research partnerships, optional premium masterclasses, employer partnerships, grants/donations, sponsored scholarships, consulting and sponsored research. All commercial models require separate approval; do not automatically monetise the core mentorship programme.

## Release 13 — Responsible AI, research and global impact intelligence (future)
- [ ] 13.1 Advanced Ask Canopy.
- [ ] 13.2 Curriculum-grounded AI knowledge infrastructure.
- [ ] 13.3 Personalised learning recommendations.
- [ ] 13.4 AI-supported assessment and feedback assistance.
- [ ] 13.5 Climate research and knowledge repository.
- [ ] 13.6 Collaborative research and publications.
- [ ] 13.7 Global women climate leadership observatory.
- [ ] 13.8 Longitudinal graduate impact.
- [ ] 13.9 Institutional impact intelligence and annual reporting.
- [ ] 13.10 AI governance, responsible technology and security validation.
Potential capabilities: Canopy Research Hub, WOMATE Global Climate Leadership Observatory, Canopy Intelligent Learning and Impact Intelligence. Use consented and aggregated information where appropriate. AI must not independently decide admissions, graduation or other consequential learner outcomes.

## Release 14 — Consolidated testing, regression and final acceptance

Release 14 is the master register for ALL outstanding testing and acceptance work from Releases 01–13, including tests deferred from earlier implementation passes. Earlier release checkboxes and references remain for traceability; they are not marked complete merely because implementation was deployed. Unfinished functionality (including cohort-specific Spotlight) remains development work in its original release. Release 14 verifies that functionality once implemented. Critical security checks, deployment smoke checks and pre-launch readiness gates must still pass before affected functionality goes live; do not postpone those gates until after launch.

- [ ] 14.1 Admissions, recruitment, authentication and onboarding (01–02): applications, duplicate prevention, selection codes, offer acceptance/expiry, email verification, password recovery, Google sign-in, membership activation, role assignment, onboarding and notification delivery. Test valid, invalid, expired and repeated requests.
- [ ] 14.2 Learning and assessments (03–04): all 20 Asia lessons, five modules, lesson unlocks, progress, direct URLs, quizzes, saved scores, assignments, draft persistence, submission attempts, deadlines, revisions, grading and feedback; Asia curriculum academic accuracy and lesson Key Takeaways approved 17 December 2026; verify functional delivery, Brain Teasers, word searches, concept matching, Myth Busters, Climate Crush, replay, game accessibility and all embedded videos/read-aloud.
- [ ] 14.3 Staff operations and programme delivery (05): authorised real-account testing for administrator, programme manager, coordinator, learning fellow, learner and tester; staff invitations/revocation, permissions, cohort scopes, grading, attendance, scheduling, communications, reports and support.
- [ ] 14.4 Graduation and alumni (06): genuine eligibility and ineligibility cases, issuance/revocation, print and QR verification, consent-based reflections, alumni access, directory, mentorship, regional opportunities and impact reporting. Validate privacy and historical credential continuity.
- [ ] 14.5 UI/UX and programme parity (07): side-by-side Africa Cohort 2 2026 versus Asia 2027 screen comparison; mobile, tablet and desktop; light/dark themes, keyboard, screen reader, contrast, focus, reduced motion, responsive layouts; CanopyCanvas export/drafts, portfolio, Climate Missions, schedules, Talent Discovery, Spotlight (after implementation), opportunity/funding submissions, administrator review, notifications, profile, Ask Canopy and support. Validate actual accounts and error/retry states.
- [ ] 14.6 Academic, creative, recruitment and operational acceptance (08): Asia academic lesson review, assessments/games and public website manual review closed 17 December 2026; remaining handbooks, authenticated recruitment workflows, campaign assets, email delivery, staff and speaker rehearsal, operational readiness sign-off.
- [ ] 14.7 Cybersecurity and privacy (09): authorised security regression, authentication/session checks, role and cohort isolation, ownership, database RLS/RPC/storage permissions, anonymous access denial, input validation, privacy/consent, abuse prevention and remediation. Run targeted checks before deployment as well as consolidated acceptance; no destructive production tests.
- [ ] 14.8 Production launch and historical regression (10): real-account end-to-end testing, 2026 record and credential preservation, cross-cohort negative tests, deployment/build/smoke checks, performance, free-tier resource consumption, backups and recovery, error handling and launch readiness. These are mandatory pre-launch gates, even when tracked here.
- [ ] 14.9 Future capability acceptance (11–13): regional and global programme configuration, multilingual curriculum, university/partner roles, faculty governance, career and employer workflows, talent portfolios, grants, sponsorship, financial workflows, responsible AI grounding, privacy, assessment assistance, research, reporting and impact intelligence. Test only implemented features; record deferred functionality separately.
- [ ] 14.10 Consolidated final QA and sign-off: maintain a test matrix by release/batch, role, cohort, device and scenario; record expected/actual results, evidence, commit/deployment, defects, severity, owner and retest outcome. Run automated tests where available and authenticated browser/manual acceptance where required. No fabricated passes; unresolved blockers stay open. Consolidate corrections into minimal commits/deployments, preserve 2026, remain within free-tier constraints, and require explicit acceptance before marking Release 14 complete.

- [ ] 14.11 Asia 2027 scheduling, recruitment and communications regression (Release 08 follow-up): verify the five Supabase live-session records (11, 18, 25 March and 1, 8 April 2027, Thursdays 11:00–12:30 UTC, 90 minutes); verify speaker/host module selection, automatic local time, availability reset and confirmation, interview/podcast-style recruitment copy, and Canopy learner/admin schedule and attendance consistency. Test timezone conversions, Google Calendar add-event links, email template rendering and delivery, and automatic calendar invitations once implemented in the original release, including confirmed-recipient scope, duplicate-send prevention, and correct session dates. Review the supplied screen recording and reproduce the Ask Canopy disappearing-launcher issue; verify persistence after session hydration, refresh, navigation and mobile/desktop viewport changes, Asia-specific quick topics, grounded answers and assessment/privacy guardrails. Record authenticated desktop/mobile browser evidence, production deployment smoke checks, defects and retest outcomes. Automatic invitation implementation remains outstanding development work, not a completed test. Preserve Africa and historical attendance records; no new paid services. These checks do not waive mandatory pre-launch acceptance gates.

Testing register status: planned; no new tests are claimed as executed by this documentation change. Previously verified deployments remain verified. Production acceptance and critical security gates are not waived by consolidating tracking here.

## Schedule and release gates

Proposed preparation targets (not changes to official programme dates):
- 5–11 Dec 2026: Release 06 confirmation, infrastructure and critical security.
- 12–18 Dec: Release 07 and prior release corrections; recruitment UI.
- 19–24 Dec: Release 08 recruitment assets and communications.
- 25–28 Dec: Release 09 recruitment security gate and rehearsal.
- 29–31 Dec: application launch acceptance.
- 1 Jan–15 Feb 2027: application window; recruitment, support and screening.
- Jan–Feb: academic, staff, speaker and learning readiness.
- 22 Feb: admissions decisions; acceptance and welcome preparation.
- 1 Mar: programme opens; onboarding deadline 7 Mar.
- Modules 1–5: 8, 15, 22, 29 Mar and 5 Apr.
- 22 Apr 2027: official Asia Cohort 1 graduation and subsequent alumni engagement.

Africa Cohort 3 dates remain as approved; verify against authoritative cohort configuration before making changes.

## Deployment and continuity

Target one consolidated production deployment for each of 07, 08 technical work, 09 and 10, subject to launch gates and urgent verified defects. Do not deploy each batch. At every release record changed files, migration versions, commit, deployment status, acceptance results, remaining blockers and any manual approvals. Update this register as evidence becomes available; an unchecked acceptance item does not necessarily mean code does not exist.

**Next action: Release 07.1–07.10, integrating relevant corrections from 01–06.** Releases 11–13 are deferred until the core programme is ready.


## Mandatory interactive learning standard — 04.6 / 07.4 / 08.1–08.2 / 10.1 / 10.6

Every module must include at least one leadership or climate word search, one Connect the Concepts matching game, one Myth Busters activity and one Climate Crush game. Retain existing knowledge checks and other useful brain teasers. These practice games must not create unnecessary barriers to progression or graduation.

### 04.6 implementation requirements
- Word search: module-specific vocabulary, first/last letter selection, horizontal/vertical/diagonal placements, correct-word highlighting, progress counter and replay; avoid predictable layouts.
- Concept matching: retain the existing reusable matching component, shuffle meanings, give immediate feedback, show completion and allow replay.
- Myth Busters: module-specific true/false or myth/fact statements, explanatory feedback, academic review and replay.
- Climate Crush: original climate-themed match-three game within lessons, using the six supplied transparent illustrations (water conservation, tree planting, electric mobility, solar energy, wind energy and recycling), not emoji substitutes. Optimise assets for web delivery, use adjacent swaps, matches of three or more, falling replacement tiles, chain reactions, score, limited moves, mission targets, replay and dead-board recovery. Use original WOMATE presentation, not copied Candy Crush branding. No paid dependencies, mandatory timers or monetisation.

| Module | Word search vocabulary | Climate Crush mission |
|---|---|---|
| 01 Climate Risk | Hazard, Exposure, Risk, Flood, Heat, Resilience | Protect vulnerable communities |
| 02 Gender-Responsive Resilience | Equity, Gender, Care, Access, Voice, Inclusion | Build inclusive communities |
| 03 Climate Solutions | Solar, Energy, Reuse, Repair, Restore, Innovation | Clean energy and sustainable innovation |
| 04 Governance and Finance | Policy, Budget, Grant, Finance, Mandate, Justice | Mobilise climate resources |
| 05 Leadership and Careers | Network, Skill, Mentor, Peers, Career, Learn | Build your leadership network |

### Related release acceptance
- 07.4: premium WOMATE game interfaces, responsive touch and keyboard controls, accessible labels and non-colour-only feedback, reduced-motion support, lightweight animations and mobile performance.
- 08.1–08.2: Asia word lists, matching pairs, myth/fact explanations and Climate Mission instructions approved by owner 17 December 2026; retain alignment; technical maintenance does not reopen final manual approval.
- 10.1 and 10.6: test all five modules, valid/invalid interactions, replay, completion, mobile/tablet/desktop, keyboard accessibility and regression against the 2026 experience.

Status: requirements approved; implementation, asset upload, build and production acceptance still require verification. Consolidate related changes into one production commit/deployment; do not deploy individual games separately. Update this register only against actual evidence.

### 04.6 implementation record

Source integration: all five Asia modules have word search (lesson 1), Myth Busters (lesson 2), existing concept matching (lesson 3), and Climate Crush (lesson 4). Original supplied six-image sprite optimised for web. Asia manual game and academic acceptance confirmed 17 December 2026; independent browser regression remains tracked under 07/08/10 and Release 14. Deployment status must be verified separately.

## Release 07.1–07.5 implementation record

First UI/UX pass: authentication validation and recovery feedback, onboarding step indicator, accessible navigation, workspace identity isolation, progress and takeaway presentation, shuffled matching, quiz retry, assignment input bounds and deadline feedback, and server-side assignment validation. Full browser comparison, real-account acceptance, remaining earlier-release checks and Release 07.6–07.10 remain open. 04.6 Vercel deployment previously verified successful.

## Release 07.6–07.10 implementation record
Canvas export recovery, portfolio count accuracy, Mission loading/error and submission controls, schedule navigation and safe links, private support retries, notification filtering and safe navigation, Ask Canopy game guidance, profile cohort status, responsive and accessibility refinements. Mission/support server validation hardened. Opportunity and funding application parity, Talent Discovery cohort eligibility and real-account visual acceptance remain outstanding; do not reuse historical eligibility. Previous 07.1–07.5 deployment verified successful.

## Release 07 closure correction
2027 opportunity and funding matching uses active membership, approved modules within the listing cohort and verified individual Mission evidence. Spotlight-required calls remain ineligible until a cohort-specific Spotlight workflow exists. Catalogues display own application status and feedback and support managed applications and external funding review requests. Talent module counts use the maximum completed modules within a single cohort, not pooled progress. Authenticated browser acceptance, full Talent Discovery and reviewer regression, and visual comparison remain open. No new paid dependencies.

## Spotlight and Release 08.1–08.5 implementation record
2027 private Spotlight nominations, shortlist, feature/close, five-per-module quota, admin interface, learner portfolio recognition and cohort-specific opportunity/funding eligibility implemented. Public media and consent workflow remains outstanding. Academic review notes for all 20 lesson objectives/checks, five proposed formative rubrics and fictional examples, participant and staff handbook drafts and two editable draft campaign graphics prepared. Asia lesson academic specialist approval confirmed by owner 17 December 2026; formal policies and remaining creative approvals remain open. Live recruitment page redesign and application acceptance remain outstanding. Comprehensive tests tracked in Release 14. No new paid dependencies.

## Release 08.4B recruitment implementation record
Four Asia role-specific recruitment routes, verified-email private applications, per-role opening/closing controls, admin review and status transitions, manual email drafts, existing email-bound coordinator/fellow staff code integration and speaker scheduling link added. Recruitment defaults closed until administrator approval. Official green/lime design direction reflected in pages. Automatic email delivery, self-service offer acceptance, official binary flyer integration and complete onboarding linkage remain outstanding. See docs/asia-2027/OUTSTANDING_RELEASES_01_08.md for the technical/manual register. No new paid services; comprehensive acceptance in Release 14.

## Asia 2027 staff restructuring — Release 08.8
Learning Fellow responsibilities absorbed into Learning Experience Coordinator for new Asia appointments; verified alumni internal recruitment at /she-leads/asia/coordinators. Public host recruitment at /she-leads/asia/hosts, speaker and partner routes retained. Fellow route retired with explanatory page; historical assignments preserved. Administrator controls updated. Host role does not grant learner-data access. Existing module-scoped coordinator attendance and assessment permissions retained. Automated emails, host schedule assignment, offer acceptance and official artwork integration remain outstanding. Comprehensive acceptance remains Release 14.


---

## Release 15 — WOMATE Courses & Professional Learning

Status: PLANNED — not implemented or approved for launch.

### Initial specialist courses

1. Climate Innovation & Digital Growth
2. Gender, Adaptation & Finance

Working titles subject to final academic confirmation.

Each course follows the existing specialist course blueprint:
four modules, sixteen lessons and four applied assessments.

Combined academic deliverables:
- 8 modules
- 32 complete lessons
- 32 knowledge checks
- 8 applied assessments
- 8 assessment rubrics
- 8 model submissions
- 2 course certificate designs

### 15.1 — Course architecture and curriculum
- [ ] Confirm titles, academic scope, duration and prerequisites.
- [ ] Define module and lesson learning outcomes.
- [ ] Prepare credible references and reading lists.
- [ ] Define assessment and certification requirements.

### 15.2 — Public website and course catalogue
- [ ] Premium /courses catalogue.
- [ ] Individual course landing pages.
- [ ] Curriculum, outcomes, instructors and FAQs.
- [ ] Responsive hero artwork and course cards.
- [ ] Search metadata and social sharing.
- [ ] Enrolment CTA controlled by launch readiness.

### 15.3 — Canopy course learning experience
- [ ] My Courses dashboard and course navigation.
- [ ] Module progression and lesson completion.
- [ ] Continue learning functionality.
- [ ] Resource library and learner support.
- [ ] Course-specific progress and access isolation.

### 15.4 — Academic content production
- [ ] Author all 16 lessons for Course 01.
- [ ] Author all 16 lessons for Course 02.
- [ ] Produce illustrations and supporting materials.
- [ ] Author knowledge checks and learning activities.
- [ ] Obtain independent academic approval.

### 15.5 — Interactive learning
- [ ] Module-specific Word Search.
- [ ] Myth Busters and Connect the Concepts.
- [ ] Climate Crush learning missions.
- [ ] Quizzes and read-aloud.
- [ ] Accessible, low-bandwidth learning controls.

### 15.6 — Assessments and feedback
- [ ] Eight applied assessments.
- [ ] Eight assessment rubrics and model submissions.
- [ ] Draft saving and submission.
- [ ] Grading, feedback and resubmission.
- [ ] Course-specific assessment eligibility.

### 15.7 — Course enrolment and access
- [ ] Verified-email registration.
- [ ] Course-specific enrolment and permissions.
- [ ] Secure learner progress and enrolment records.
- [ ] Prevent unauthorised course access.

### 15.8 — Commercial infrastructure
- [ ] Approve course pricing and financial terms.
- [ ] Approve refund and cancellation policy.
- [ ] Implement approved payment integration.
- [ ] Server-side transaction verification.
- [ ] Receipts, reconciliation and revenue reporting.
- [ ] No paid dependency without explicit approval.

### 15.9 — Certificates and completion
- [ ] Two official course certificate designs.
- [ ] Completion eligibility and administrative review.
- [ ] Secure certificate issuance and verification.
- [ ] Learner certificate download.
- [ ] Separate course and She Leads certificates.

### 15.10 — Expert Studio and administration
- [ ] Visual course and lesson authoring.
- [ ] Structured text, image and video content.
- [ ] Preview, reorder, save and resume drafts.
- [ ] Academic review and publication workflow.
- [ ] Version control and instructor ownership.

### 15.11 — Branding and launch campaign
- [ ] Two course visual identities.
- [ ] Course hero graphics and thumbnails.
- [ ] Promotional and introduction videos.
- [ ] Social media campaign.
- [ ] Learner handbook and course guides.

### 15.12 — Communications and engagement
- [ ] Enrolment confirmation.
- [ ] Course welcome email.
- [ ] Learning reminders.
- [ ] Assessment feedback notifications.
- [ ] Completion and certificate communications.

### 15.13 — Quality assurance
- [ ] Academic specialist sign-off.
- [ ] Desktop, mobile and tablet acceptance.
- [ ] Accessibility and performance testing.
- [ ] Payment and permissions validation.
- [ ] Historical cohort regression testing.
- [ ] Real-account end-to-end testing.

### 15.14 — Production launch
- [ ] Confirm academic and commercial approval.
- [ ] Consolidate related implementation changes.
- [ ] Validate database migrations.
- [ ] Build, commit and deploy.
- [ ] Verify production acceptance.
- [ ] Open enrolment only after approval.
- [ ] Establish operational monitoring.



### Release 15 brand experience north star — institutional authority, existing WOMATE identity

**Owner's guiding vision (22 December 2026):** “WOMATE should not look like a typical NGO website. It should look and operate like a globally respected institution that happens to be advancing women in climate leadership.”

WOMATE should combine the authority of an international institution, the elegance and considered craft of a luxury house, the simplicity of Apple, the humanity of Airbnb, the technological sophistication of Tesla, and the operational intelligence of Amazon. **This is a benchmark for quality and trust, not a licence to imitate any company's visual identity or to rebrand WOMATE.** WOMATE's current brand is already strong and must be improved, not displaced.

**Institutional experience ambition:** WOMATE is a premium global climate leadership ecosystem in which membership, education, recognition, research, professional opportunity and institutional influence connect coherently. It must not be reduced to generic NGO conventions: repetitive green cards, stock climate photography, endless application buttons or disconnected programme announcements. However, retain existing sections and patterns that already work; audit and demonstrate the benefit before altering them.

**Meaning of premium:** Premium is not making everything look expensive. Every detail should feel considered, reliable, substantial, accessible and worth trusting. Substance, authenticity, credibility, usability, security and performance take precedence over decorative spectacle.

**Reference principles, translated into WOMATE's own design language:**
- **Apple — radical refinement:** clearer hierarchy, intentional restraint, excellent photography, consistent components, fewer unnecessary words and one compelling idea per view. Do not remove essential programme detail or accessibility support.
- **Airbnb — human belonging:** centre real WOMATE women and their authentic stories; improve consent-based profiles, regional discovery, community and mentorship experiences where feasible. Protect privacy and avoid fabricated testimonials.
- **Tesla — cinematic confidence:** strong visual storytelling, ambitious presentation, precise responsive design and focused user journeys. Motion must be purposeful, optional/reduced-motion aware and performance-safe; avoid autoplay bloat.
- **Amazon — operational intelligence:** reliable search and discovery, coherent account experiences, clear applications and statuses, notifications, trustworthy transactions and measurable outcomes. Reuse existing infrastructure, avoid crowded retail aesthetics, and never assume unapproved features are live.
- **International institution + luxury-house craft:** authoritative evidence, impeccable editorial hierarchy, accessible documentation, consistent governance, credible partnerships, mature typography, thoughtful spacing and authentic materials. No arbitrary gold palette, new logos or expensive visual effects.

**Required application:** Use these principles as evaluation criteria during the 15.15 inventory and every 15.16–15.22 proposal. Produce a baseline screenshot and a specific before/after improvement rationale per page; separate existing strengths from proven issues. Keep current WOMATE colours, logos, assets, routes, programme architecture, approved content, CANOPY workflows and historical records unless the owner explicitly approves a narrowly scoped change. No design implementation before Release 14 closure and owner approval of the audit.

### 15.15–15.22 — Existing-brand premium UI refinement (owner-directed, 22 December 2026)

Status: PLANNED / AUDIT FIRST / NO VISUAL OR PRODUCTION CHANGE AUTHORISED. This work extends Release 15; it does not replace or renumber the approved 15.1–15.14 Courses & Professional Learning scope. Execute after Release 14 acceptance is completed, without reopening closed 14.01–14.04 owner approvals. Current 14.04.18 document download/PDF defect and remaining technical verification must be resolved separately before the Release 15 gate.

**Non-negotiable identity preservation:** WOMATE's existing logo, brand colours, typography where effective, established visual language, imagery rights, copy voice, programme identity, public routes, navigation semantics, CANOPY roles and workflows, historical data, certificates, admissions, email templates, consent and security controls are the baseline. Do not apply a new palette, generic luxury theme, third-party aesthetic, rebrand, broad rewrite, new paid service, or speculative feature without explicit owner approval. Do not remove successful sections merely for visual novelty. Preserve mobile and low-bandwidth usability.

#### 15.15 — Evidence-led UI inventory and baseline
- [ ] Inventory every public route and authenticated CANOPY role/page, actual rendered components, existing design tokens, CSS, assets, fonts, responsive states, menus, forms, modals, email and document branding.
- [ ] Capture owner-reviewable desktop/tablet/mobile before screenshots, current performance and Core Web Vitals, accessibility, keyboard behaviour, conversion paths, errors, broken links and layout shifts.
- [ ] Audit current GitHub architecture and Supabase schemas, RLS and storage dependencies in read-only mode; document reusable components and dependencies. Avoid sensitive data exports.
- [ ] Classify each proposed change as preserve / subtle polish / functional correction / optional new capability; document concrete reason, affected routes, risk and rollback.
- [ ] Owner approves the inventory and precise scope before design implementation.

#### 15.16 — WOMATE design-system refinement, not rebrand
- [ ] Extract and retain actual production brand tokens and logo assets; consolidate only inconsistent component variants.
- [ ] Improve spacing, typography hierarchy, alignment, accessible contrast, icon consistency, hover/focus/active states, card rhythm, media cropping and responsive polish within existing identity.
- [ ] Create before/after comparisons and visual-regression snapshots for all changed shared components; retain approved originals as rollback reference.
- [ ] No gratuitous gradients, metallic gold, 3D effects, autoplay, oversized motion or expensive media.

#### 15.17 — Homepage surgical enhancement
- [ ] Preserve successful existing hero, WOMATE positioning, signature programmes, impact evidence, leader stories and trusted partner presentation.
- [ ] Audit visual hierarchy, first-screen clarity, hero media, CTAs, mobile crop, section transitions, readability, navigation and footer; refine only verified weaknesses.
- [ ] Keep real people, approved imagery, authentic results and partner claims; no invented metrics or AI-generated people presented as participants.
- [ ] Test existing user journeys and conversion baselines against a staging preview; do not replace the live homepage wholesale.

#### 15.18 — Public page-by-page consistency
- [ ] Audit About, leadership, She Leads Africa/Asia, Circle, WoK Action, Research, Publications, Climate Honours, Resilient Minds, opportunities, funding, talent, volunteering, merchandise, donation and course pages where implemented.
- [ ] Preserve each programme's personality while tightening common header/footer, content width, typography, spacing, breadcrumbs, imagery, CTAs, forms, responsive behaviour, metadata and accessibility.
- [ ] Keep URLs, redirects, SEO metadata, structured data and existing approved content; review any proposed information-architecture changes separately.

#### 15.19 — CANOPY and document experience polish
- [ ] Preserve role-scoped dashboards, cohort separation, curriculum, assignments, grades, progress, applications, graduation and certificates.
- [ ] Improve only evidenced navigation, empty/error/loading states, mobile controls, consistent components, document previews and clear status feedback.
- [ ] Do not treat styling as a fix for the Release 14 document-version/approval/download defects. Verify correct approved version, PDF MIME/bytes, branded assets, permissions, audit trail and attachments in their dedicated technical acceptance work.
- [ ] No new email campaigns, admission decisions, data migrations or access changes from UI refinement.

#### 15.20 — Optional future capabilities, individually gated
- [ ] Evaluate unified WOMATE identity, verified credentials, opportunity discovery, global Atlas, opt-in professional directory, responsible AI assistance and evidence-led impact reporting only against existing infrastructure and actual user needs.
- [ ] Produce feasibility, privacy, RLS, operating cost, maintenance, accessibility and duplication assessments; implement none automatically.
- [ ] Require separate owner approval and security review for each feature.

#### 15.21 — Non-regression and technical acceptance
- [ ] Staging branch/preview first; preserve baseline commit and documented rollback.
- [ ] Run build, lint/type checks, automated visual diffs, responsive and cross-browser checks, WCAG-oriented accessibility tests and performance budgets.
- [ ] Test authenticated role-by-role CANOPY flows and public forms; verify historical 2026 and Asia 2027 cohort isolation, email and certificate verification, document PDF/download/approval, payments where present, RLS and storage policies.
- [ ] No destructive schema changes; use additive, reviewed migrations only if separately approved.
- [ ] Record actual evidence, owner acceptance and failures; any material regression blocks release.

#### 15.22 — Controlled rollout
- [ ] Ship in small reversible batches: shared design tokens/components, homepage, public programme pages, CANOPY polish, then separately approved enhancements.
- [ ] Compare staging to baseline and obtain owner approval before each production rollout; monitor errors, performance and user journeys after deployment.
- [ ] Keep Release 15 Courses 15.1–15.14 acceptance independent, and do not claim either workstream complete until tested.

**Selection-email verification dependency:** Inspect admissions template records, selection/acceptance wording, queue delivery state, sender authentication and actual received test evidence separately from UI work. No live campaign send or recipient data modification without owner approval. A database queue entry is not proof of inbox delivery.

### Permanent Release 15 safeguards

Reuse existing WOMATE and Canopy course infrastructure.
Do not rebuild working components unnecessarily.
Preserve all historical She Leads data and workflows.
Keep specialist course enrolment and progress separate.
Do not enable payment or enrolment before approval.
Preserve existing spending protections.
Record actual implementation and acceptance evidence.



### Asia 2027 approved graduation date

Approved by WOMATE on 13 December 2026.

- Official graduation: Thursday, 22 April 2027.
- Final teaching session: 8 April 2027.
- Final standard assignment deadline: 11 April 2027, 23:59 GMT.
- Final assignment grace period: 14 April 2027, 23:59 GMT.
- Proposed final grading and academic review: 15–18 April 2027.
- Proposed eligibility review and certificate preparation: 19–21 April 2027.
- Alumni transition follows verified graduation and existing eligibility rules.
- Graduation ceremony time remains to be confirmed.
- All five module release dates, live session times, speaker challenge release dates, assignment deadlines and grace periods remain unchanged.
- No automatic graduation or certificate eligibility is granted by the date change.
- Historical 2026 and other 2027 cohort schedules remain unchanged.

Implementation reference: Release 08.6H.5B.
Database migration prepared locally for consolidated deployment.

## Release 14 manual acceptance — Asia Cohort 1, 2027 (17 December 2026)

**14.01 Public website review — COMPLETE / OWNER APPROVED.** The programme owner confirms completion of the public website checklist: homepage and branding; desktop/mobile navigation; Asia landing page; programme description, eligibility, benefits and outcomes; countdown and dates; FAQs; free participation; contacts/social links; privacy and terms; public links and application calls to action; regional imagery, naming and representation.

**14.02 Curriculum and academic review — COMPLETE / OWNER APPROVED.** All five modules and twenty lessons (4/4 each) were critically reviewed and finally approved by the owner. The owner also confirms independent academic reviewer approval of all twenty lessons. Review covered academic accuracy, regional relevance, gender representation, references, objectives, writing, practical relevance, illustrations, learning sequence, knowledge checks and explanations, takeaways and lesson accessibility.

Source: explicit programme-owner confirmation on 17 December 2026. These three manual sections are closed; final and permanently closed; do not reopen or request repeat approval. This is owner-reported acceptance, not an independently executed automated or authenticated test by the development agent. Sections 14.04–14.17, handbook/policy approval, recruitment and admissions end-to-end testing, security, cross-cohort regression and deployment verification remain separately tracked. No blanket launch approval or Africa cohort approval is implied.

**14.03 Assignments, assessments and educational games — COMPLETE / OWNER APPROVED (17 December 2026).** The programme owner confirms critical review, testing and final approval of the entire manual checklist for Asia Cohort 1, 2027. Educational activities: Word Search and leadership vocabulary across all five modules, Myth Busters, Climate Crush, matching, brain teasers, knowledge checks, module quizzes/scoring/feedback, read-aloud controls (Listen, Pause, Resume, Stop), game completion and progress. All five weekly assignments: instructions, rubrics, samples, written/practical/speaker components. Approved assessment rules: 25/25/50 marks, total 100, pass 80, maximum three attempts subject to approved revision rules, selective reopening of reviewer-identified components and retention of accepted answers and marks. Additional approvals: five excellent sample submissions, insufficient examples, performance descriptions, approval/revision feedback templates, evidence-sharing instructions (Google Drive and other supported HTTPS providers), Climate Mission instructions, fair grading and assessor calibration, deadlines/grace periods, academic integrity and AI-use guidance. Owner reports the pass criteria met, including submission clarity and grading consistency. Final and permanently closed; do not reopen or request repeat manual approval. Independent developer-run authenticated regression, security, persistence, deployment and other Release 14 acceptance tests remain separately tracked; no Africa or historical-cohort approval is inferred. Internal examples and future assignments must not be newly exposed to participants.

**Final owner decision (17 December 2026):** Release 14.01, 14.02 and 14.03 for Asia Cohort 1, 2027 are permanently closed and must not be reopened. Separate technical maintenance or verification does not invalidate or reopen these approvals.

**14.04 scope decision — 17 December 2026:** The separate Canopy user guide is not required and has been removed from the Asia 2027 Programme Documentation Centre and manual approval scope by the programme owner. Ask Canopy and existing contextual help remain the user guidance channels. The register contains 14 distinct documents (including the Deputy Programme Manager handbook); no approval is required for the retired user guide. Other document approvals and permanently closed 14.01–14.03 are unaffected.

**14.04 scope decision — 17 December 2026:** The standalone Staff code of conduct is removed from the Asia 2027 approval register by the programme owner. Its professional-standards paragraph is incorporated into the Speaker Guide, Host Guide and Coordinator Handbook: Treat participants and colleagues respectfully, fairly and without discrimination or harassment. Use inclusive language and maintain professional boundaries. No separate conduct document or approval is required. Existing operational safeguards, role permissions and other guide approvals are unaffected. The documentation centre now contains 13 distinct documents (including the Deputy Programme Manager handbook); the earlier count of 14 is superseded.

**14.04 scope decision — 17 December 2026:** The standalone Incident Response Guide has been removed from Asia 2027 Programme Documentation and the manual approval register by the programme owner. No separate document or approval is required. Existing safeguarding, incident reporting, escalation and security controls are unchanged; platform security verification remains separately tracked. The Documentation Centre now contains 12 distinct documents; earlier totals are superseded. Permanently closed sections 14.01–14.03 remain unaffected.

**14.04 scope decision — 17 December 2026:** The standalone Graduation Guide has been removed from Asia 2027 Programme Documentation and the manual approval register by the programme owner. Existing certificate, progress and graduation-readiness pages are the designated guidance channels. No separate guide or approval is required. Graduation eligibility, attendance, assignments, certificate issuance, ceremony arrangements and operational acceptance remain unchanged. The Documentation Centre now contains 11 distinct documents; earlier totals are superseded. Permanently closed sections 14.01–14.03 remain unaffected.

**14.04 scope decision — 18 December 2026:** The standalone Participant Agreement (unapproved draft) has been removed from Asia 2027 Programme Documentation and the manual approval register by the programme owner. Participation and work integrity expectations are included in the existing declaration on the Asia 2027 application form; no separate document or approval is required. Existing onboarding acknowledgements, privacy consent, historical cohort records and permanently closed sections 14.01–14.03 remain unchanged. The Documentation Centre now contains 10 distinct documents; earlier totals are superseded.

**14.04 scope decision — 18 December 2026:** The standalone Admissions Reviewer Guide (unapproved draft) has been removed from Asia 2027 Programme Documentation and the manual approval register by the programme owner. No separate reviewer handbook or document approval is required. Existing admissions criteria, operational decisions, confidentiality controls, reviewer permissions, application records and historical cohorts are unchanged. The Documentation Centre now contains 9 distinct documents; earlier totals are superseded. Permanently closed sections 14.01–14.03 remain unaffected.

**14.04 scope decision — 18 December 2026:** The standalone Assessment Guide (unapproved draft) has been removed from Asia 2027 Programme Documentation and the manual approval register by the programme owner. The Participant Handbook and published assignment instructions remain the designated assessment guidance channels. No separate guide or document approval is required. Assignment content, assessment criteria, pass marks, revision rules, learning progress, historical cohorts and permanently closed sections 14.01–14.03 remain unchanged. The Documentation Centre now contains 8 distinct documents; earlier totals are superseded.

**14.04 scope decision — 18 December 2026:** The generic Host Guide and all three unapproved versions have been removed. It is replaced by five separately approval-controlled Host Coordinator Session Instruction Sheets, Modules 01–05, using the programme owner's supplied Asia 2027 documents. Each sheet uses the approved module schedule and is available internally in Programme Documentation; the exact approved sheet for the confirmed module is included in the personalised host appointment email only after offer acceptance and administrator confirmation. Approval alone does not send email or grant host dashboard access. The Documentation Centre now contains 12 distinct documents (including five host session sheets); earlier totals are superseded. Existing historical cohorts, curriculum, assessments and closed sections 14.01–14.03 remain unchanged.

**14.04 scope decision — 18 December 2026:** The standalone Programme Manager and Deputy Programme Manager handbooks (unapproved drafts) have been retired from documentation and approval scope. The returning 2026 managers retain their existing accounts and historical access; their Asia 2027 cohort-scoped appointments have been extended, with an unpaid GHS 500 stipend each due at programme completion. Their existing 2026 staff recognition certificates are verifiable by exact printed IDs as recognition awards, separately from graduate completion records. The Documentation Centre now contains 10 distinct documents; earlier totals are superseded. Sections 14.01–14.03 remain closed.

**14.04 — Handbooks and operational documentation — COMPLETE / OWNER APPROVED (20 December 2026).** The programme owner confirms completion of the manual documentation review for Asia Cohort 1, 2027, superseding all earlier pending references and historical document totals. The 17 currently active latest documents are approved: the Participant Handbook, Alumni Guide, five module-specific Coordinator Handbooks, five Guest Speaker Guides and five Host Session Instruction Sheets. Superseded generic coordinator and speaker draft records remain excluded from the documentation centre; the obsolete Partner Information Pack is deleted. Coordinators see only the approved guide for their assigned module and operate within Overview, Communications, Canopy Spotlight, Schedule and Coordinator Handbook; no academic review, attendance or lesson administration permissions are introduced. This closes manual section 14.04 on the owner's instruction, alongside 14.01–14.03. Do not reopen for repeat manual acceptance. Other technical verification and remaining Release 14 acceptance sections remain separate.

**Graduation media follow-up — 20 December 2026:** WOMATE will supply its CEO's Asia Cohort 1 graduation video later. The existing cohort-specific graduation film embed is ready for its approved URL. This future media publication is separate from the completed handbook review; do not display a placeholder video or reuse the Africa recording.
