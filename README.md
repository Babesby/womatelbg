# WOMATE & CANOPY

WOMATE's public website and CANOPY learning and programme operations platform.

## Single active manual QA register

**[WOMATE Active Manual QA Checklist](docs/WOMATE-ACTIVE-MANUAL-QA.md)**

This is the **only current manual QA/release acceptance worklist**. The canonical active register currently begins at **03.002** and ends at **10.012**. Follow that register for unfinished manual QA; do not restart at closed `01.001` or other completed checkpoints. Each checkpoint includes where/how to test, expected behavior, evidence and closure requirements.

- Do not use historical release or batch numbers as current testing instructions.
- The operational follow-up sequence `03.003.01`–`03.003.04` is tracked separately from canonical **03.003 — Protected curriculum and intellectual property**. Finish and explicitly close remaining operational follow-ups first, then resume canonical 03.003; neither sequence automatically closes the other.
- `03.003.01` is owner-approved read-only audit; `03.003.02` requires build/authenticated verification; `03.003.03` has only Test 1 owner-passed with remaining tests open; `03.003.04` is under development and not release-ready. Do not mark any unfinished item closed without owner approval.
- Fully owner-approved checkpoints are removed from the active list; partial items retain their unfinished subchecks.
- Closed owner approvals must not be reopened merely because independent technical checks remain.
- Preserve genuine users, historical cohorts, certificates and application functionality.
- Do not change application code, live data, production emails or payments as part of documentation cleanup.
- Future institutional and premium-brand proposals are planning gates, not automatically authorized production changes.

## Project setup and operational guidance

Consult `package.json`, `.env.example`, `supabase/`, and the relevant operational documents under `docs/` and `CANOPY_OPERATIONS/` for implementation-specific configuration. Do not put secrets in this repository.

Historical release narratives have been removed from the working README to prevent conflicting QA instructions. Git history retains prior revisions when needed for audit.
