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

## Sequential owner QA ledger (master 03.005 — six tests)

| Test | Status | Evidence | Next action |
|---|---|---|---|
| 1 — Access and cohort isolation | **PASS (owner-reported, 27 Dec 2026)** | User confirmed normal participant can access assigned cohort and cannot access another cohort's private assignments/participant records. No additional feedback supplied. No independent browser evidence attached. | Present Test 2 only. |
| 2 — Correct-role staff/admin access | **PASS (owner-reported, 27 Dec 2026)** | User confirmed authorised staff/admin access and participant exclusion. No additional feedback or independent browser evidence supplied. | Present Test 3 only. |
| 3 — Cross-cohort data boundaries | Not yet tested | — | Await owner result. |
| 4–6 | Not yet tested | — | Present sequentially after prior Pass. |

Do not mark 03.005 closed until all six owner tests pass and explicit closure approval is recorded. No production changes made for Test 1.
