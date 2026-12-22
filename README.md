# WOMATE & CANOPY

WOMATE's public website and CANOPY learning and programme operations platform.

## Single active manual QA register

**[WOMATE Active Manual QA Checklist](docs/WOMATE-ACTIVE-MANUAL-QA.md)**

This is the **only current manual QA/release acceptance worklist**. Start at the first active numbered checkpoint (currently **01.001**); the last numbered checkpoint is **10.012**. Each checkpoint includes where/how to test, expected behavior, evidence and closure requirements.

- Do not use historical release or batch numbers as current testing instructions.
- Fully owner-approved checkpoints are removed from the active list; partial items retain their unfinished subchecks.
- Closed owner approvals must not be reopened merely because independent technical checks remain.
- Preserve genuine users, historical cohorts, certificates and application functionality.
- Do not change application code, live data, production emails or payments as part of documentation cleanup.
- Future institutional and premium-brand proposals are planning gates, not automatically authorized production changes.

## Project setup and operational guidance

Consult `package.json`, `.env.example`, `supabase/`, and the relevant operational documents under `docs/` and `CANOPY_OPERATIONS/` for implementation-specific configuration. Do not put secrets in this repository.

Historical release narratives have been removed from the working README to prevent conflicting QA instructions. Git history retains prior revisions when needed for audit.
