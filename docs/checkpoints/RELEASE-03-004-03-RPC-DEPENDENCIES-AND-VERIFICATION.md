# WOMATE Canopy 03.004.03 — Caller and delegated authorization verification

Date: 2026-12-27. Environment: connected GitHub main and Supabase `bwnwhsvssgponrzvwlpt`. **Status: partial technical verification; open remediation gates.** No production writes or destructive probes.

## Verified
- `src/canopy/canopyAdmissionsApi.js` calls `womate_public_cohort_admissions_state`, `womate_submit_cohort_application_v2`, `womate_public_application_status`, `womate_accept_cohort_offer`, and `womate_reveal_selection_scratch`. This is confirmed caller tracing for **5 of the 41** public privileged RPCs, not all 41.
- `private.womate_asia_submit_inner`, `private.womate_asia_receipt_inner`, and `private.womate_asia_application_rate_check` exist; `has_function_privilege('anon',...,'EXECUTE')` returned false for each. Public wrapper can still invoke delegated helpers with definer privileges, so private helper code must be inspected for validation and abuse control.
- `womate_application_receipt` validates Asia receipt token as 64 lowercase hex and calls `private.womate_asia_application_rate_check` for Asia submit/edit. Other scope branch delegates without the same explicit wrapper rate-check.
- `canopy_public_collaboration_send_message` checks request ID and SHA-256 access-token hash, requires accepted status, bounds message to 1–1200 chars and enforces 8 visitor messages/5 minutes per request.
- `canopy_visitor_submit_organisation_review` checks request/token and HTTPS URL formats and lengths; no explicit per-request throttle in function body.
- `womate_2027_set_public_selection_consent` checks selected application and active matching code, but code hash uses MD5 and no explicit attempt throttle is visible in body. This is not evidence of a practical compromise; investigate code entropy and online attempt controls.
- `womate_reveal_selection_scratch` validates a 64-hex bearer token, matches SHA-256 digest, requires sent queue, valid cohort, unexpired offer and active invitation. Response includes selection code and applicant details for valid token; protect token secrecy, TTL and abuse limits.
- `womate_verify_selected_card` matches email and MD5-hashed code, checks expiry, and writes last verification timestamp. No explicit attempt-rate limit in function body. Prioritize code entropy, brute-force controls, expiry and replay review.

## Open work — do not overstate coverage
- Full caller mapping for **remaining 36** of the 41 privileged public RPCs not established by the targeted GitHub file reads; dynamic RPC callers may be elsewhere.
- No authenticated/anonymous negative runtime tests were run; these could modify real records or reveal applicant data.
- No full review of private helper bodies, token entropy, global API throttling, or 41-function dependency graph completed.
- No safe production fix identified that can be proven non-breaking without staged tests. Therefore no grant revocations, function rewrites or migrations applied.

## Safe remediation and rollback plan
1. In staging, snapshot function definitions, grants and caller inventory; ensure no production learner or applicant records are copied without privacy controls.
2. Add bounded failed-attempt controls for selected-card verification and consent operations only after confirming token format and legitimate workflows. Avoid using IP alone; use safe per-code/per-identity controls with expiry and generic errors.
3. Run authenticated, anonymous, expired, malformed and replay tests with synthetic identities. Check response minimization and that no notifications or external emails are triggered.
4. Use versioned migrations, capture prior grants/function definitions, and include reverse migration. Re-query grants and run tests after deployment.
5. Complete all 41 caller traces and inspect private helper implementations; document any accepted public exposure.
6. Re-run Supabase Security Advisor and classify findings.

**Next checkpoint: 03.004.04 — Complete RPC dependency mapping and isolated security test harness.** This is technical-only; no owner manual QA required.
