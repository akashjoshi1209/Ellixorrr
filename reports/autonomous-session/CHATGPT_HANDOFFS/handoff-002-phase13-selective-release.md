# ChatGPT Handoff 002 — Phase 13 Selective Release Verification

## Purpose

Manual transfer fallback for ChatGPT review. Browser automation could not submit this to the open ChatGPT tab: `get_browser_state` refused with `browser_consent_required`, and `browser_prepare` refused because existing-profile attachment requires an explicit grant. The ChatGPT tab was not closed or navigated.

## Paste This Into ChatGPT

```text
Phase 13 final release verification is complete. Please review the evidence and advise which authorizations, if any, to grant. No commit, push, tag, reset, clean, stash, Render change, or deployment has been performed.

Current state:
- Branch: staging-release
- HEAD: 1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc
- Staged entries: 0
- Pre-report Git baseline: 54 modified tracked + 318 untracked = 372 status entries
- Release manifest: exactly 103 unique files
- Commit boundary: exactly 69 paths; 34 manifest paths are already clean at HEAD
- Staging: CONDITIONALLY READY
- Production: NOT READY / NO-GO

Phase 12 reconciliation:
- reports/phase-12/untracked-files.txt has 321 raw lines, 3 blank, 318 nonblank paths.
- Current independent capture is exactly the same 318 untracked paths.
- Stale counts 354, 361, and 365 are additive report artifacts, not lost paths.
- Phase 12 total 103 was correct by assertion but wrong in composition. public/llms.txt and tests/locales.test.ts were double-counted.
- Corrected 103 composition: 54 modified tracked + 5 runtime-critical untracked + 3 migrations + 10 additional tests + 29 clean required files + 2 corrections.

Classification decisions:
- supabase/tests/003_security_hardening.test.sql is a DB test and database verification gate, not one of the 11 Vitest app tests and not a replacement for next-env.d.ts.
- next-env.d.ts remains in the 103-file release set as a Phase 6 Required generated file and requires explicit force-add if committed.
- .env.example is included: 29 lines, 0 non-empty assigned values.
- .env.local was never inspected, copied, hashed, exposed, or staged.

Verification gates:
- Isolated snapshot: 476 files, 0 .env.local, 103/103 release files present, 0 hash mismatches, 0 high-confidence secret hits.
- Install: PASS, exit 0, pnpm v12.18.0, frozen lockfile, 402 packages.
- Typecheck: PASS, exit 0.
- Lint: PASS, exit 0.
- First test run: exit 1 only because placeholder NEXT_PUBLIC_APP_URL=http://localhost:3000 overrode the expected production fallback in two security tests.
- Clean test rerun: PASS, 11 files / 87 tests.
- Production build: PASS, Next.js 16.4.6 Turbopack, 44/44 static pages.

Migration rule:
- Apply 001_initial_schema.sql, then 003_security_hardening.sql.
- Do not apply 002_security_hardening.sql after 003.
- 003 supersedes 002, is self-contained, and is idempotent.

Render:
- Production srv-dc21gqd6e07s73em9k1g at https://ellixorrr.dpdns.org must remain on master.
- Staging srv-dc3cneajnfac73acrk4g at https://ellixorrr-staging.onrender.com currently tracks master and should move to staging-release only after authorization.

Reports for review:
- reports/phase-13/RELEASE_FILE_CLASSIFICATION.md
- reports/phase-13/SELECTIVE_RELEASE_MANIFEST.md
- reports/phase-13/RELEASE_BUILD_VERIFICATION.md
- reports/phase-13/STAGING_DEPLOYMENT_SEQUENCE.md
- reports/phase-13/COMMIT_AUTHORIZATION_REQUEST.md
- reports/phase-13/EXCLUSION_MANIFEST.tsv
- reports/phase-13/evidence/

Please advise which of these authorized actions to perform:
1. Stage exactly the 69 listed paths on staging-release.
2. Commit them with subject "Release: selective staging hardening and portal updates".
3. Push only staging-release.
4. Change Render staging from master to staging-release.
5. Update Render staging environment variables using operator-supplied values only.
6. Apply database verification in order: 001, 003, then the 003 DB test.
7. Deploy staging and verify runtime behavior.
8. Leave production untouched.

Do not proceed on any item without explicit authorization.
```

## Local Evidence Files

- `reports/phase-13/COMMIT_AUTHORIZATION_REQUEST.md`
- `reports/phase-13/RELEASE_BUILD_VERIFICATION.md`
- `reports/phase-13/SELECTIVE_RELEASE_MANIFEST.md`
- `reports/phase-13/RELEASE_FILE_CLASSIFICATION.md`
- `reports/phase-13/STAGING_DEPLOYMENT_SEQUENCE.md`
- `reports/phase-13/EXCLUSION_MANIFEST.tsv`
- `reports/phase-13/evidence/`

## Browser Preservation

The ChatGPT browser tab remains open. No navigation, close, or form submission was attempted after the browser tool refusal.
