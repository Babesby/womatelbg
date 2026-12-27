# WOMATE CANOPY Release 03.003 — Checkpoint 03.003.02

Status: DEVELOPMENT BRANCH ONLY — NOT PRODUCTION APPROVED.
Branch: fix/canopy-inline-feedback-03003-02
Baseline main: c8e9f9cb0f61d494e9b3582b372ce0c72debbd87

## Scope and changes
- Constrain generic feedback relocation to explicitly marked operation feedback (.canopyFormMsg, .ar-notice, [data-canopy-feedback]); arbitrary [role=alert] and [role=status] are no longer relocated.
- Skip relocation for messages containing interactive elements or labels.
- Remove copied descendant IDs and ID reference attributes to avoid duplicate identifiers.
- Restore the original inline display declaration and priority on cleanup.
- Explicitly disable Vercel deployment for this exact branch in vercel.json.
- Preserve confirmation dialogs, backend calls, application processing, auth, payment, mail and calendar workflows.

## Evidence checked
- GitHub connector read back both changed files from the development branch.
- Static checks passed for opt-in selector, interactive exclusion, nested-ID cleanup, display restoration, and branch deployment setting.
- No database writes, Edge Function updates, merge, or production deployment performed.

## Verification NOT yet completed
- No complete npm/Vite build or browser automation run.
- No authenticated role-by-role or mobile/manual QA.
- No confirmation from Vercel hosting that automatic preview deployment did not occur; branch-specific config requests disabling it.
- The global DOM-observer strategy remains; this checkpoint does not replace it with per-component state. Existing confirmation dialogs remain intentional, pending owner UX decision.

## Required safe QA before merge
1. Run npm install in a disposable development checkout and npm run prebuild && npx vite build; inspect errors.
2. With test-only users, exercise success/error messages in learner, staff, institutional outreach and admin flows, including keyboard and screen-reader announcement behavior.
3. Verify no duplicate message, duplicate ID, lost inline styles, unrelated alert relocation or stuck feedback after route changes.
4. Verify confirm/cancel still prevent unapproved writes; do not send real Gmail/Calendar invitations or execute production mutations during QA.
5. Check mobile layouts, dark/light modes, and accessibility roles. Confirm application, auth, payments, notification, and meeting flows remain unchanged.
6. Obtain explicit owner approval before any merge/deployment.

QA verdict: STATIC SAFETY CHECKS PASS; BUILD/E2E NOT RUN; RELEASE BLOCKED.
