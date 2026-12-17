# WOMATE Releases 01–08 outstanding work register

Updated 8 December 2026. This is a conservative register based on the master roadmap and recorded implementation passes; not a new full source audit. Comprehensive testing is tracked in Release 14. Do not treat deployed code as acceptance-tested.

| Release | Technical outstanding | Manual / operational outstanding |
|---|---|---|
| 01 | Verify and correct admissions delivery/retries, waitlist/selection/offer expiry, capacity and isolation where tests identify defects | Confirm eligibility, selection scoring, reviewer appointments, private capacity and communications |
| 02 | Account linking, recovery and onboarding acceptance; fix verified defects | Approve participant agreement, privacy and orientation |
| 03 | End-to-end learning/assessment regression; correct verified draft, progress, attendance, grading and notification defects | Asia assessment deadlines, rubrics and speaker challenge guidance approved 17 December 2026; staffing/review capacity remains separate |
| 04 | Final regional examples, citations and source validation, illustrations/infographics and video asset integration where incomplete | Asia 20-lesson scientific review, lesson illustrations and sources approved 17 December 2026; separate module video approval remains; games approved 17 December 2026 |
| 05 | Actual role assignment and scoped staff operations; fix verified permissions/schedule/review defects | Appoint programme team, combined alumni coordinators, hosts, speakers, assessors; confirm weekly session details |
| 06 | Verify certificate issue/revoke/QR, alumni access and consent, mentorship, impact workflows and historical regression | Approve certificate wording, graduation agenda, portrait assets, reflection/media consent, alumni plans |
| 07 | Spotlight public media/consent workflow; verify full Talent Discovery, application reviewer and visual parity; fixes in 14 | Approve UI and recognition rules; consent before publishing learner media |
| 08.1 | Apply approved factual edits and source/case-study improvements after specialist review; verify integration | Owner and independent academic reviewer approval confirmed for all 20 Asia lessons on 17 December 2026 |
| 08.2 | Apply approved grading policy; final game/content improvements, practice examples and feedback templates | All five Asia rubrics, sample submissions, marking calibration and educational games approved by owner 17 December 2026 (14.03) |
| 08.3 | Publish approved handbooks in correct workspaces; full role-specific handbook expansion | Approve programme policies, safeguarding, roles, workload, terms and handbooks |
| 08.4 | Four role routes, private applications, admin review/opening control implemented in source; automated acknowledgement and decision delivery not wired; manual email drafts provided; applicant acceptance recorded manually; speaker/partner engagement integration pending; participant recruitment page premium refinement pending | Recruitment dates and voluntary unpaid terms approved; four categories opened; owner tested public speaker application; other role tests, eligibility/privacy review, authenticated flow and email acceptance pending |
| 08.5 | Integrate approved official binary campaign artwork in website and asset register; replace preliminary SVGs after approval | Final recruitment artwork approved; five Synthesia module intro videos prepared; remaining non-skipped creative assets and source/video links for integration pending |
| 08.6 | Email dispatch, retry/deduplication, templates and campaign calendar | Approve messages, sender, dates and outreach |
| 08.7 | Partner review and country outreach tools where required | Identify universities, agree contacts and MoUs, obtain legal review |
| 08.8 | Appointment acceptance and onboarding linkage, role activation and revocation verification | Select and appoint Programme Manager, Deputy Programme Manager and other staff; confirm terms, orientation and role allocation |
| 08.9 | Confirmed speaker and schedule/material integration | Confirm speakers, times, meeting links, recording consent and slides |
| 08.10 | Programme rehearsal and readiness corrections | Rehearsal and operational sign-off; Asia lesson academic sign-off closed 17 December 2026 |

No new paid services. Recruitment defaults to closed; Asia 2027 speaker, host, partner and verified-alumni coordinator categories are now explicitly enabled following administrator approval. Verified Canopy email and alumni eligibility are required only for coordinators; public speaker, host and institutional partner applications do not require sign-in. Staff code issuance is manual and only offered for accepted coordinator applications. No auto-sending or automatic access grants. Comprehensive testing remains Release 14; critical security and launch gates are not postponed.

Asia 2027 role change: public host, speaker and partner recruitment; internal verified-alumni LEC recruitment. Separate fellow pathway retired for new applications; historical records retained. Host appointment/session assignment remains manual. Automatic email and digital acceptance remain outstanding.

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
- [x] Independent climate specialist review completed and approved (owner confirmation, 17 December 2026).
- [x] Asian case studies and regional examples approved.
- [x] Lesson illustrations and infographics approved.

Superseded on 17 December 2026: the owner confirms independent academic approval and final owner approval of all 20 Asia lessons, including references and regional examples. Technical functional testing remains separate.

**08.4 — Recruitment infrastructure (manual checklist 1/5):**
- [x] Public speaker application tested by owner.
- [ ] Public host application, partner enquiry and verified-alumni coordinator application tests; final recruitment experience approval.
Owner-reported speaker test is recorded separately from end-to-end technical acceptance and email delivery.

**08.5 — Creative assets and videos (manual checklist 2/12):**
- [x] Final recruitment artwork approved.
- [x] Five Synthesia module introduction videos prepared.
Video URLs/files, playback, asset format checks and website/Canopy integration remain outstanding unless separately verified. Other creative items remain pending or previously skipped/deferred. No repeat approval requested for the approved artwork.

**08.2 — Final owner manual approval (17 December 2026):** paragraph 25 marks, practical 25 marks, speaker challenge 50 marks, pass mark 80/100, maximum three attempts under approved revision rules, selective revision and retained accepted marks. Rubrics, examples and games approved under 14.03. Independent technical enforcement remains to be verified. Keep internal draft rubrics and fictional examples out of the participant assignment page. No historical learner results changed.

**Canopy presentation:** simplify shared sign-in UI, make Asia lesson concept frameworks interactive, remove redundant inline Myth Busters while retaining the existing activity, add word-search and Climate Crush sound feedback, collapse completed Climate Crush board, simplify Asia assignment presentation. Source implementation and browser acceptance are separate. No technical item is marked verified by these manual approvals.

## Release 14 manual acceptance — Asia Cohort 1, 2027 (17 December 2026)

**14.01 Public website review — COMPLETE / OWNER APPROVED.** The programme owner confirms completion of the public website checklist: homepage and branding; desktop/mobile navigation; Asia landing page; programme description, eligibility, benefits and outcomes; countdown and dates; FAQs; free participation; contacts/social links; privacy and terms; public links and application calls to action; regional imagery, naming and representation.

**14.02 Curriculum and academic review — COMPLETE / OWNER APPROVED.** All five modules and twenty lessons (4/4 each) were critically reviewed and finally approved by the owner. The owner also confirms independent academic reviewer approval of all twenty lessons. Review covered academic accuracy, regional relevance, gender representation, references, objectives, writing, practical relevance, illustrations, learning sequence, knowledge checks and explanations, takeaways and lesson accessibility.

Source: explicit programme-owner confirmation on 17 December 2026. These three manual sections are closed; final and permanently closed; do not reopen or request repeat approval. This is owner-reported acceptance, not an independently executed automated or authenticated test by the development agent. Sections 14.04–14.17, handbook/policy approval, recruitment and admissions end-to-end testing, security, cross-cohort regression and deployment verification remain separately tracked. No blanket launch approval or Africa cohort approval is implied.

**14.03 Assignments, assessments and educational games — COMPLETE / OWNER APPROVED (17 December 2026).** The programme owner confirms critical review, testing and final approval of the entire manual checklist for Asia Cohort 1, 2027. Educational activities: Word Search and leadership vocabulary across all five modules, Myth Busters, Climate Crush, matching, brain teasers, knowledge checks, module quizzes/scoring/feedback, read-aloud controls (Listen, Pause, Resume, Stop), game completion and progress. All five weekly assignments: instructions, rubrics, samples, written/practical/speaker components. Approved assessment rules: 25/25/50 marks, total 100, pass 80, maximum three attempts subject to approved revision rules, selective reopening of reviewer-identified components and retention of accepted answers and marks. Additional approvals: five excellent sample submissions, insufficient examples, performance descriptions, approval/revision feedback templates, evidence-sharing instructions (Google Drive and other supported HTTPS providers), Climate Mission instructions, fair grading and assessor calibration, deadlines/grace periods, academic integrity and AI-use guidance. Owner reports the pass criteria met, including submission clarity and grading consistency. Final and permanently closed; do not reopen or request repeat manual approval. Independent developer-run authenticated regression, security, persistence, deployment and other Release 14 acceptance tests remain separately tracked; no Africa or historical-cohort approval is inferred. Internal examples and future assignments must not be newly exposed to participants.

**Final owner decision (17 December 2026):** Release 14.01, 14.02 and 14.03 for Asia Cohort 1, 2027 are permanently closed and must not be reopened. Separate technical maintenance or verification does not invalidate or reopen these approvals.
