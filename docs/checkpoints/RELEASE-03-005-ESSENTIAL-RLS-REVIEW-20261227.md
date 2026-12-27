# WOMATE Canopy master 03.005 — Essential RLS and cohort-isolation baseline

Date: 2026-12-27. Source: live read-only Supabase metadata and prior 03.001 / 03.004 reports. **No application or database modifications.**

## Essential checks
1. Public base/partitioned tables with RLS disabled and SELECT granted to `anon` or `authenticated`: **0**.
2. Selected 23 public tables matching cohort, assignment, application and course: **23/23 have RLS enabled** and **0/23 allow anonymous SELECT**.
3. Course lesson, progress, assessment, instructor and application tables in sample have no direct SELECT grants to `authenticated` either, relying on controlled interfaces/RPCs as designed. Other cohort/assignment tables grant authenticated SELECT but retain RLS.
4. Previously inventoried 41 anon-executable SECURITY DEFINER functions remain documented in 03.004 reports. **Not reaudited**, per owner instruction.

## Interpretation
No obvious critical *direct table-exposure* blocker found. RLS presence is not proof that every policy correctly restricts cross-cohort access, nor that privileged RPCs cannot bypass policies. No authenticated cross-cohort E2E test performed; do not claim full penetration-test or permission certification.

## Disposition
Essential read-only review completed with no demonstrated critical blocker. Preserve existing working permissions and flows. Keep deeper RPC, RLS-policy and abuse tests deferred unless an actual issue emerges. Master owner-acceptance checkpoint remains formally open until owner closure; continue practical roadmap progression without creating audit subphases.

## Next planned master checkpoint
03.006 — MFA, account takeover prevention and session security. Reuse existing auth implementation; inspect essential login, logout, recovery and session behavior, only address concrete blockers. No unrelated changes.

## Closed owner QA tests — archive, do not retest

- **03.005 Test 1 — Access and cohort isolation: CLOSED / PASS**, owner reported 27 Dec 2026; no additional feedback or independent screenshot.
- **03.005 Test 2 — Staff and administrator permissions: CLOSED / PASS**, owner reported 27 Dec 2026; no additional feedback or independent screenshot.
- **03.005 Test 3 — Cross-cohort data boundaries: CLOSED / PASS**, owner reported 27 Dec 2026; no additional feedback or independent screenshot. Owner confirms correct cohort separation; no independent browser verification claimed.
- **03.005 Test 4 — Unauthorised access protection: CLOSED / PASS**, owner reported 27 Dec 2026; no additional feedback or independent screenshot. Covers sign-out, protection of private records after logout, and normal sign-in recovery; owner-reported, not independently browser-verified.
- **03.005 Test 5 — Privileged actions and permission boundaries: CLOSED / PASS**, owner reported 27 Dec 2026; no additional feedback or independent screenshot. Covers participant restriction and authorised staff management actions; owner-reported, not independently browser-verified.
- **03.005 Test 6 — Final cohort access and stability check: CLOSED / PASS**, owner reported 27 Dec 2026; no additional feedback or independent screenshot. Covers dashboard, assigned courses/content loading and sign-out; owner-reported, not independently browser-verified.
- **03.005 Test 5 — Privileged actions and permission boundaries: CLOSED / PASS**, owner reported 27 Dec 2026; no additional feedback or independent screenshot. Covers participant restriction and authorised staff actions; owner-reported, not independently browser-verified.

## Active owner QA steps (only unfinished)

None — all six tests passed; awaiting explicit release-level closure approval.


All six owner QA tests are CLOSED / PASS and archived. **Master release 03.005 remains OPEN pending explicit owner approval to close the release.** Do not reopen Tests 1–6 absent a concrete regression; do not advance to 03.006 without release closure.

## Formal master release closure — owner approved 27 Dec 2026

**STATUS: CLOSED / OWNER APPROVED.** All six sequential owner QA tests are individually CLOSED / PASS and archived above. The owner explicitly authorised closure of master 03.005 after Test 6, and the active checkpoint was removed from `docs/WOMATE-ACTIVE-MANUAL-QA.md`; the master closure ledger preserves the decision. No further testing of 03.005 unless a concrete regression is demonstrated. This closure reflects owner-reported functional acceptance and the earlier limited read-only metadata review, not independent penetration testing or exhaustive RPC verification.
