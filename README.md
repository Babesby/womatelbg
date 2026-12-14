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
