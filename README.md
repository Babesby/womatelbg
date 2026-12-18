# WOMATE Canopy classroom + Google Auth repair

Fixes:
- classroom blank-screen runtime regression caused by `canopyModulesOpen` reference
- adds Google OAuth button to Canopy login/signup
- Google returns to `/canopy/auth/callback`
- keeps email/password auth
- keeps 20 September learner access and existing five-module schedule

Required Supabase/Google configuration is described in the ChatGPT response.

## 2027 cohort administration release

The Africa Cohort 3 and Asia Cohort 1 administration refresh was merged in commit `5cedcc3177c6cea9a5e8502b23efa302051dd1ae`. This documentation-only update requests a new production deployment after the earlier Vercel daily-limit failure. No application code is changed by this commit.

## Permanent Canopy development principles (2026 foundation)

- The 2026 cohort is the functional baseline for every subsequent cohort. Inspect its implemented workflow before changing or replacing a feature; preserve proven behaviours and improve presentation rather than rebuilding unnecessarily.
- Customize curriculum, cohort dates, programme-specific grading and eligibility through scoped configuration; never mix learner records across cohorts or replay historical migrations indiscriminately.
- Preserve selective assignment revision: only reviewer-selected components may be edited, accepted evidence and marks carry forward, and server-side authorization must enforce the rule. Do not mark this complete until learner and reviewer round-trip tests pass.
- Reuse the 2026 celebration assets and accessible Drive-sharing guidance. Evidence links must be tested by authorized reviewers; a syntactically valid URL is not proof of sharing permission.
- Admin pages must use the shared, accessible, searchable grouped navigation, preserve existing role-gated routes, and improve on 2026 typography, spacing, table readability and mobile interaction.
- Expert Studio must offer a full-width authoring canvas, protect unsaved content, and keep course review/approval boundaries intact.
- Require regression checks for historical and current cohorts, authenticated workflow acceptance, responsive accessibility, and verified production deployment. Never describe source inspection as a completed functional test.

The Asia selective-revision workflow uses explicit component selection, retained responses and retained marks; the original 2026 Canopy Drive guide (DxpkYuSxxic) is reused. External access must be checked by a reviewer, not inferred from URL syntax.

## Release 14 manual acceptance — Asia Cohort 1, 2027 (17 December 2026)

**14.01 Public website review — COMPLETE / OWNER APPROVED.** The programme owner confirms completion of the public website checklist: homepage and branding; desktop/mobile navigation; Asia landing page; programme description, eligibility, benefits and outcomes; countdown and dates; FAQs; free participation; contacts/social links; privacy and terms; public links and application calls to action; regional imagery, naming and representation.

**14.02 Curriculum and academic review — COMPLETE / OWNER APPROVED.** All five modules and twenty lessons (4/4 each) were critically reviewed and finally approved by the owner. The owner also confirms independent academic reviewer approval of all twenty lessons. Review covered academic accuracy, regional relevance, gender representation, references, objectives, writing, practical relevance, illustrations, learning sequence, knowledge checks and explanations, takeaways and lesson accessibility.

Source: explicit programme-owner confirmation on 17 December 2026. These three manual sections are closed; final and permanently closed; do not reopen or request repeat approval. This is owner-reported acceptance, not an independently executed automated or authenticated test by the development agent. Sections 14.04–14.17, handbook/policy approval, recruitment and admissions end-to-end testing, security, cross-cohort regression and deployment verification remain separately tracked. No blanket launch approval or Africa cohort approval is implied.

See [Release 14 acceptance register](docs/WOMATE-LAUNCH-ACCEPTANCE.md) for outstanding work.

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
