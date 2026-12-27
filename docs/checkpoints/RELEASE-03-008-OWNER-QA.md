# WOMATE Canopy master 03.008 — Sequential owner QA

**Scope:** Private storage, uploads and personal information protection.
**Release status:** OPEN — formal closure requires explicit owner approval after remaining tests.

## Closed / archived tests — never retest without demonstrated regression

- **Test 1 — Private file access control: CLOSED / PASS (owner-reported, 27 Dec 2026).** Owner accepted authorised access to a private test file and protection against unauthorised or expired-link access, as applicable. Feedback: none provided. No independent browser verification or screenshots supplied; no application changes made.

- **Test 2 — Private upload validation and safe rejection: CLOSED / PASS (owner-reported, 27 Dec 2026).** Owner accepted valid test document upload, safe rejection of unsupported file type with feedback, and preservation of the previously uploaded file. Feedback: none provided. No independent browser verification or screenshots supplied; no application changes made. Do not reopen without demonstrated regression.

- **Test 3 — Private file access after sign-out and reauthentication: CLOSED / PASS (owner-reported, 27 Dec 2026).** Owner accepted protected document-page access after sign-out and restored access to unchanged private test file following authorised reauthentication. Feedback: none provided. No independent browser verification or screenshots supplied; no application changes made. Do not reopen without demonstrated regression.

- **Test 4 — Private document metadata and personal information visibility: CLOSED / PASS (owner-reported, 27 Dec 2026).** Owner accepted appropriate document metadata visibility and protection of associated personal information from unauthorised test accounts. Feedback: none provided. No independent browser verification or screenshots supplied; no application changes made. Do not reopen without demonstrated regression.

- **Test 5 — Private upload ownership and cross-account isolation: CLOSED / PASS (owner-reported, 27 Dec 2026).** Owner accepted private upload ownership and isolation between unrelated test accounts, including denial of access to another account's authenticated document page. Feedback: none provided. No independent browser verification or screenshots supplied; no application changes made. Do not reopen without demonstrated regression.

- **Test 6 — Private upload persistence and safe retrieval after refresh: CLOSED / PASS (owner-reported, 27 Dec 2026).** Owner accepted persistence and intact retrieval of existing private test uploads after refresh and navigation. Feedback: none provided. No independent browser verification or screenshots supplied; no application changes made. Do not reopen without demonstrated regression.

## Active test queue — unfinished only

None. All six tests are individually CLOSED / PASS. **Release 03.008 remains OPEN pending explicit owner approval for formal closure.**

## Acceptance discipline

Archive each owner-reported PASS immediately and remove it from active testing. Investigate only reported failures; use test data and avoid destructive changes. Keep 03.008 OPEN until explicit release-level owner approval. Preserve earlier closed releases.

## Release closure gate

All six owner-reported PASS results are individually archived and removed from active testing. **Release 03.008 remains OPEN.** Do not update the master closure ledger, remove the release section from the master active checklist, or advance to 03.009 until the owner explicitly approves formal release closure. Preserve earlier closed work.
