# WOMATE Canopy 03.009 — Technical operational readiness QA

**Release status: OPEN.** Technical-first assessment; no owner PASS or formal closure recorded.
**Environment:** Connected WOMATE Supabase project `bwnwhsvssgponrzvwlpt` (ACTIVE_HEALTHY), GitHub `Babesby/womatelbg` main. Read-only checks, 27 Dec 2026.

## Test 1 — Application error monitoring (IN PROGRESS / NOT YET VERIFIED)

### Verified evidence
- Supabase unified logs query returned sources in the default last-24-hour window: `edge_logs` (6,548), `postgres_logs` (1,469), `postgrest_logs` (690), `pgbouncer_logs` (381), `auth_logs` (364), `function_logs` (178), `function_edge_logs` (136), `auth_audit_logs` (96), `storage_logs` (81), `realtime_logs` (4). This confirms log ingestion, **not** alerting, error triage, retention, privacy or incident response.
- Supabase health advisor returned no lints. This does not prove monitoring is operationally sufficient.
- Supabase security advisor returned an informational `rls_enabled_no_policy` category with 114 findings. This is **not** classified as a new regression or a finding requiring changes to previously closed 03.005; private schema tables may intentionally deny client access. Do not change RLS without separately established evidence and approval.

### Outstanding technical verification
- Inspect error severity and timestamps without copying personal log contents into evidence.
- Confirm whether automated alerting, destinations, ownership and escalation are configured. Dashboard log presence alone is insufficient.
- Confirm backup policy, restore feasibility, recovery objectives and incident response contacts/runbook in subsequent tests, not as a claim for Test 1.

### Owner action (only if connector access cannot establish it)
- Provide redacted screenshot of configured monitoring alert rules/destinations and notification receipt, if available. Do not share secrets, tokens or personal data.

### Decision
**Test 1: NOT YET VERIFIED / technical inspection in progress.** Do not archive as PASS or advance to Test 2 until evidence and owner acceptance. No configuration or application changes made.

## Follow-up technical investigation — 27 Dec 2026

- Owner cannot confirm whether automated alerts are configured. **Owner answer: UNKNOWN**, not PASS/FAIL.
- Additional read-only Supabase SQL confirms `pg_cron`, `pg_net`, and `supabase_vault` extensions installed. Extension availability **does not** prove an alert job, notification recipient, or delivery.
- No table names matching incident, alert, monitor or backup were found in accessible `information_schema.tables` query. This is **not** proof no external monitoring exists.
- GitHub `package.json` shows Vite/React dependencies and build audit scripts, but no listed Sentry client dependency. `vercel.json` confirms a Vercel deployment configuration; it does not establish alerting settings.
- GitHub code search for `alert`, `cron`, `monitoring`, `sentry`, `incident`, `backup` returned no indexed results; negative code-search results are inconclusive.
- Supabase log ingestion remains confirmed. **Automatic production error notification: NOT VERIFIED.** Do not claim implementation or PASS. No production changes made.

### Implementation plan (not executed)
1. Inventory existing Vercel/Supabase monitoring and notification rules; avoid duplicate services and unnecessary costs.
2. Define actionable error thresholds and minimum alert routing for production failures, auth/storage outages and database availability; use redacted summaries and no PII in alert messages.
3. Configure alerting through an approved supported provider only after confirming owner/team destination, free-tier implications and credentials.
4. Perform one controlled, non-disruptive test notification; collect receipt time, routing and acknowledgement evidence. Never generate a production outage.
5. Record provider, scope, responsible responder, escalation procedure, timestamps and owner acceptance before archiving Test 1.

**Current gate: 03.009 Test 1 remains IN PROGRESS / NOT YET VERIFIED; release OPEN.**

## Hosting confirmation and safest monitoring approach — 27 Dec 2026

- Owner confirms **Vercel** as production host. Supabase remains the connected backend.
- Read-only inspection of `cron.job` shows six active scheduled jobs for application operations (deletion, finance snapshot, cohort workflow, email queue, matching, graduation). None is established as a dedicated production error alerting job. No jobs were altered.
- Existing Supabase unified logs remain available. Attempted fetch of conventional `.github/workflows/monitoring.yml` and `api/health.js` returned 404; this is not proof that no monitoring or health endpoint exists elsewhere.
- Vercel project settings, alerts, notification delivery and production function logs are **not accessible through currently connected tools**. Do not claim they are absent or configured.

### Low-risk implementation decision
1. **First preference:** inspect existing Vercel project Observability/Logs/Notifications and any configured incident or monitoring integration; reuse supported native alerts and existing team notification destinations if available. No new database cron job or dependency by default.
2. Check that monitoring covers production deployment/runtime errors and availability, with defined severity, owner, notification channel and escalation. Supabase logs are a separate backend evidence stream; Vercel alerts alone do not prove backend alert coverage.
3. If native Vercel alerts are unavailable on the current plan, propose a minimal no-cost-compatible external uptime check with a single approved destination, only after owner approval and confirmation of provider limitations; do not promise comprehensive runtime error coverage from uptime checks.
4. Use one non-disruptive provider test-notification function where available; do not deliberately crash production or insert sensitive data into logs.
5. Archive Test 1 only after evidence of actual configured alerts, delivery and ownership. **Current status: NOT YET VERIFIED; 03.009 OPEN.**

### Only manual step currently required
An authorised Vercel team member must inspect the WOMATE production project's monitoring/notification settings and provide a redacted screenshot or textual summary of configured alerts and destinations, plus whether a provider test notification can be sent. Do not share API keys, credentials, private logs, or personal data. If the provider has no supported alert feature, report that rather than marking PASS.
