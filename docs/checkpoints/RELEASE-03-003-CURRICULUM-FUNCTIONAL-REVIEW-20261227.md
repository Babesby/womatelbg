# WOMATE Canopy — Master 03.003 Protected Curriculum and Intellectual Property

Date: 2026-12-27. **Disposition: essential implementation present; no demonstrated blocker; owner functional acceptance not independently performed.** Minimal read-only verification, no production changes.

## Scope checked
- `src/canopy/CanopyCourses.jsx`: course catalogue, locked previews, lesson reader, completion, assessment submission, Expert Studio authoring and submission UI.
- `src/canopy/canopyLearningApi.js`: signed-in RPC client requires access token and exposes workspace/read/complete/assessment, instructor application, course create/save/submit and admin review methods.
- `src/learning/ExpertPublicCourses.jsx`: public catalogue fetch for expert masterclasses.
- `docs/canopy-courses-and-2027-cohorts.md`: intentionally disabled payment/enrolment; private drafts, approval-gated public listing and manually approved certificates.
- Live Supabase: 11 named course functions exist. Ten workflow functions permit authenticated role but not anon; `womate_course_public_catalog` is intentionally anon-executable. This verifies grants, **not** each function's role/ownership logic.

## Functional disposition
| Journey | Evidence | Decision |
|---|---|---|
| Catalogue and coming-soon previews | UI source + public catalog RPC | Present; preserve |
| My Courses / full lessons | Signed-in API and locked preview branch | Present; preserve |
| Lesson completion and assessment | API methods + UI actions | Present; preserve |
| Expert Studio drafts and instructor approval | UI and authenticated RPC methods | Present; preserve |
| Admin review | API methods and DB functions | Present; preserve |
| Payment / enrolment | Explicitly disabled in approved plan | Do not enable |
| Curriculum IP protection | Locked-preview design and restricted RPC grants | Baseline present; no live cross-role E2E claim |

No demonstrated blocker, no speculative fixes, no application code or database changes. The master 03.003 checkpoint should not be marked owner-tested solely on static checks; move to the next roadmap item under owner's pragmatic sequencing instruction. Security work from 03.004 remains deferred in `WOMATE-RELEASE-PROGRESSION-20261227.md`. Next planned master 03.005: RLS, privileged functions and cohort isolation — use existing 03.001/03.004 evidence and perform only minimal new checks for critical regressions; do not restart the 41-RPC audit.
