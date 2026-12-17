# WOMATE Canopy — 2027 Africa & Asia release readiness
Status: **development, not authorized for production deployment**.
Source of truth: the `canopy_programme_cohorts` database, subject to formal programme approval.
2026 Cohort 2 remains the visual, navigation and operational reference. No 2026 data is migrated into 2027.

## Testing identities and boundaries
| Identity | Scope | Required verification |
| --- | --- | --- |
| WOMATE admin | Select Africa C3 and Asia C1 independently | No cross-cohort data bleed; selection, seat counts, mail queue, reviews, attendance and certificates work |
| Abena learner | Active Africa C3; later an additional explicitly approved Asia C1 membership | My Cohort switcher shows only own memberships; progress, submissions and feedback stay separated; no automatic enrolment |
| Canopy Tester | 2026 and both 2027 programmes | May explore every module/read-only preview irrespective of dates; must not persist lesson progress, grades, submissions, attendance or certificates |

No Abena memberships were created or updated by this development change. Verify exact account identity in the administrator UI before adding a membership.

## Dates and status — reconcile before public launch
- Asia: applications configured **1 January–15 February 2027**; decisions target **22 February**; orientation **1 March**; first of five teaching weeks **8 March**; approved graduation **22 April 2027**.
- Africa: applications configured **10–20 September 2027**; decisions target **26 September**; orientation **4 October**; first teaching week **11 October**; target graduation **15 November**.
- Both are currently in `planning`, and the admissions `is_open` flags are false. The launch owner must confirm all dates, faculty, regional timezone and WhatsApp/YouTube instructions before enabling applications.
- Older planning references describing Asia applications in March/April conflict with the configured March teaching period and must not control the live application date.

## P0 — before first genuine learner is admitted
- [ ] Confirm approved official dates and enable admission gates only after final signoff
- [ ] Verify selected email from `womatead@gmail.com` on Gmail and mobile clients using RFC-2047 subject and UTF-8 MIME bodies; no mojibake
- [ ] Check email congratulations hero in Gmail, Outlook, mobile (AVIF email-image support requires fallback JPEG/PNG)
- [ ] Test selected -> private scratch link -> code reveal -> seven-day personalized expiry -> accept/decline -> Canopy onboarding, plus expired/revoked/wrong-code cases
- [ ] Verify applicants cannot reapply multiple times or consume seats without valid accepted offers
- [ ] Check Africa & Asia capacities, review rubric, waitlists, promotion, and batch-specific acceptance windows
- [ ] Admin can securely add Abena to Africa and, later, Asia (same user, separate memberships). No accidental pre-enrolment
- [ ] Learner switcher shows only authorized active/pending memberships; no 2026 data leakage
- [ ] Canopy Tester can preview all weeks without writes, even with crafted direct API requests
- [ ] Ensure new 2027 curriculum does not mark progress or grant certificates for 2026 lessons

## P1 — learner learning journey
- [ ] Welcome/onboarding and learner profile completion, clear start date and region-specific timezone
- [x] Asia 2027 manual academic review of five modules, 20 lessons, references and lesson accessibility — owner approved 17 December 2026.
- [ ] Africa 2027 academic review and separate functional publication/assignment verification.
- [ ] Lesson save progress: loading feedback, retry, offline/slow network, no false completion
- [ ] Knowledge checks: distinguish optional ungraded practice from any recorded competency; decide whether to persist scores
- [ ] Assignment drafting/autosave, character guidance, file/evidence attachments, safe submission, revision history and deadlines
- [ ] Learners receive actionable teacher feedback and see the latest review state and next action
- [ ] Mobile and low-data usability, text resizing, keyboard navigation, screen reader clarity and network interruptions
- [ ] Programme timetable: speakers, hosts, meeting links, timezone conversion, recordings, reminders and attendance rules
- [ ] Dashboard progress, missed tasks, notifications, help, resources and opportunity pathways
- [ ] Eligibility dashboard uses approved lessons + assignments + attendance; manual certificate approval and signed link

## P1 — administrator and team operations
- [ ] Preserve full 2026 sidebar sections and controls, adapting cohort data rather than redesigning navigation
- [ ] Selector isolates every operational view and bulk action by the chosen cohort
- [ ] Application scoring, reviewer notes, selections, waitlist, rejections, offer-codes and audit trails
- [ ] Capacity dashboard, response windows, pending acceptances, reminders, suppression/duplicates and mail reconciliation
- [ ] Manage cohort learner membership, withdrawals, reactivation, teaching staff roles and permissions
- [ ] Assignment review queue: filters, rubric 0–100, revisions, feedback, export and bulk actions
- [ ] Attendance: verified sessions, date/time, manual correction audit and learner-visible totals
- [ ] Communications: role-scoped notices, reminders, complaints, warnings and incomplete profile prompts
- [ ] Graduation and signed certificate workflow, eligibility override reasons, record keeping and graduate registry
- [ ] Reports and analytics: clean per-cohort counts, progression, submissions and completion rates, no placeholder statistics
- [ ] Talent Discovery / Missions / Funding / Canopy Spotlight: confirm which are global, which are cohort-scoped, and who can edit

## P2 — polish, operational resilience and handover
- [ ] Consistent empty/loading/error states, no dead links or unimplemented buttons
- [ ] Accessibility, screen sizes (320px–desktop), reduced motion, focus management and contrast
- [ ] Query performance, caching, pagination, session refresh and recoverable errors for 1,000 learners
- [ ] RLS/RPC security tests for cross-cohort access and tester escalation, audit logs and secret hygiene
- [ ] Data backups, migration rollback plan, monitoring, Gmail throttling (200/day), failed-job alerts
- [x] Asia 2027 lesson regional QA and public website manual review — owner approved 17 December 2026.
- [ ] Africa regional QA and separate operational live-event communication verification.
- [ ] Admin runbook, facilitator onboarding, learner FAQ, escalation paths and simulated launch rehearsal

## Release protocol — conserve Vercel deployments
1. Develop only in `womate-work`; avoid automatically deploying development branches.
2. Static checks / GitHub Actions UI build before review; do not deploy just to check each tiny change.
3. Review the three test accounts and verify migrations/RPCs in a controlled environment before production activation.
4. Batch approved changes into a **single squash/release commit** on `main` with explicit authorization.
5. Deploy once; verify Vercel status and critical user journeys; record any rollback procedure.

## Release 14 manual acceptance — Asia Cohort 1, 2027 (17 December 2026)

**14.01 Public website review — COMPLETE / OWNER APPROVED.** The programme owner confirms completion of the public website checklist: homepage and branding; desktop/mobile navigation; Asia landing page; programme description, eligibility, benefits and outcomes; countdown and dates; FAQs; free participation; contacts/social links; privacy and terms; public links and application calls to action; regional imagery, naming and representation.

**14.02 Curriculum and academic review — COMPLETE / OWNER APPROVED.** All five modules and twenty lessons (4/4 each) were critically reviewed and finally approved by the owner. The owner also confirms independent academic reviewer approval of all twenty lessons. Review covered academic accuracy, regional relevance, gender representation, references, objectives, writing, practical relevance, illustrations, learning sequence, knowledge checks and explanations, takeaways and lesson accessibility.

Source: explicit programme-owner confirmation on 17 December 2026. These three manual sections are closed; final and permanently closed; do not reopen or request repeat approval. This is owner-reported acceptance, not an independently executed automated or authenticated test by the development agent. Sections 14.04–14.17, handbook/policy approval, recruitment and admissions end-to-end testing, security, cross-cohort regression and deployment verification remain separately tracked. No blanket launch approval or Africa cohort approval is implied.

**14.03 Assignments, assessments and educational games — COMPLETE / OWNER APPROVED (17 December 2026).** The programme owner confirms critical review, testing and final approval of the entire manual checklist for Asia Cohort 1, 2027. Educational activities: Word Search and leadership vocabulary across all five modules, Myth Busters, Climate Crush, matching, brain teasers, knowledge checks, module quizzes/scoring/feedback, read-aloud controls (Listen, Pause, Resume, Stop), game completion and progress. All five weekly assignments: instructions, rubrics, samples, written/practical/speaker components. Approved assessment rules: 25/25/50 marks, total 100, pass 80, maximum three attempts subject to approved revision rules, selective reopening of reviewer-identified components and retention of accepted answers and marks. Additional approvals: five excellent sample submissions, insufficient examples, performance descriptions, approval/revision feedback templates, evidence-sharing instructions (Google Drive and other supported HTTPS providers), Climate Mission instructions, fair grading and assessor calibration, deadlines/grace periods, academic integrity and AI-use guidance. Owner reports the pass criteria met, including submission clarity and grading consistency. Final and permanently closed; do not reopen or request repeat manual approval. Independent developer-run authenticated regression, security, persistence, deployment and other Release 14 acceptance tests remain separately tracked; no Africa or historical-cohort approval is inferred. Internal examples and future assignments must not be newly exposed to participants.

**Final owner decision (17 December 2026):** Release 14.01, 14.02 and 14.03 for Asia Cohort 1, 2027 are permanently closed and must not be reopened. Separate technical maintenance or verification does not invalidate or reopen these approvals.
