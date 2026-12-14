# Release 08.6 — production migration

The fourteen release-specific migration units have been consolidated into `20261214001305_womate_release_086_asia_2027.sql`, matching the migration applied to WOMATE production on 14 December 2026. The original units remain in release branch history. Do not replay them individually.

The production transaction completed its preflight and postcondition checks, including unchanged historical certificate verification and Africa delivery rules, anonymous access restrictions, and preservation of the existing mission scheduler. Asia graduation is 22 April 2027. The admissions mail worker was deployed as version 19; recruitment mail automation remains paused. No test emails were sent.

Historical migration ledger drift predates this release (22 older local-only files and 98 older production-only entries at audit). Do not run an unrestricted database push or replay the historical cron migration. This release used a targeted transaction. Full authenticated browser acceptance and isolated database replay were not performed.
