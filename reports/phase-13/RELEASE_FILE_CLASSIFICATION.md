# Phase 13 — Release File Classification and Phase 12 Correction

## Date
2026-11-26

## Repository
`C:\Users\joshi\ellixorrr`

## Scope

This report resolves the Phase 12 file-count and classification inconsistencies and establishes the authoritative classification used by the Phase 13 selective release candidate.

No Git history was changed. No files were staged, committed, pushed, tagged, reset, cleaned, or stashed. No Render configuration was changed and no deployment was triggered.

## Authoritative Evidence

| Source | Use |
|---|---|
| `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase6-release-final-20261125T151100\RELEASE_INVENTORY.json` | 407-row Phase 6 inventory; authoritative original classification and SHA-256 values |
| `reports/phase-12/RELEASE_FILE_AUDIT.md` | Phase 12 release audit; corrected below |
| `reports/phase-12/STAGING_BRANCH_PREPARATION.md` | Phase 12 branch preparation; corrected below |
| `reports/phase-12/COMMIT_PLAN.md` | Phase 12 commit plan; corrected below |
| `reports/phase-12/PRODUCTION_DEPLOYMENT_PROTECTION.md` | Render protection audit; stale count corrected below |
| `reports/phase-12/untracked-files.txt` | Path-level Phase 12 untracked evidence |
| `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\git-status-short.txt` | Independent pre-Phase-13 Git status capture |
| `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\modified-tracked.txt` | Independent modified-tracked capture |
| `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\untracked.txt` | Independent untracked capture |

## Phase 12 Inconsistencies Corrected

| Location | Reported | Verified finding | Correction |
|---|---|---|---|
| `RELEASE_FILE_AUDIT.md:1` | “Phase 11 — Release File Audit” | File is in `reports/phase-12/` and was produced in Phase 12. | Treat as Phase 12 evidence with a stale heading. |
| `RELEASE_FILE_AUDIT.md:73-84` | “Untracked Tests (11)” but only 8 paths listed | Missing from the enumeration: `tests/enquiry-diagnostics.test.ts`, `tests/security.test.ts`, and `tests/locales.test.ts` (the last is modified tracked, not untracked). | The test set is 11 unique files: 8 untracked, 2 clean tracked, 1 modified tracked. |
| `RELEASE_FILE_AUDIT.md:104-113` and `:138-147` | `54 + 5 + 3 + 11 + 1 = 103` | The arithmetic equals 74, not 103. `public/llms.txt` is already inside the 54 modified tracked files, and `tests/locales.test.ts` is also already inside the 54. | Use the corrected arithmetic below. |
| `STAGING_BRANCH_PREPARATION.md:16-17` | 307 untracked, 361 total | Conflicts with the same report at `:185` (311 untracked) and with its own path list. | Stale header; do not use. |
| `STAGING_BRANCH_PREPARATION.md:181-222` | 311 untracked; duplicated sections | 311 is also stale; the captured path list contains 318 nonblank untracked paths. | Use 318 for the Phase 12 path-level baseline. |
| `reports/phase-12/untracked-files.txt` | 321 raw lines | 3 lines are blank; 318 nonblank path lines. | Normalize by removing blank lines and the `?? ` prefix. |
| `COMMIT_PLAN.md:12` | 361 uncommitted entries | Based on stale 307 untracked count. | Current pre-Phase-13 baseline is 372. |
| `PRODUCTION_DEPLOYMENT_PROTECTION.md:45,59,78,102` | 354 uncommitted entries | Stale count from an earlier phase; no path-level list supports it. | Current pre-Phase-13 baseline is 372; production remains protected because none of it is committed. |

## Corrected 103-File Arithmetic

The Phase 12 total of 103 is retained, but its composition is corrected:

| Step | Count | Explanation |
|---|---:|---|
| Modified tracked files | 54 | Independent `git diff --name-only` capture |
| Runtime-critical untracked source | 5 | `PortalChrome.tsx`, `AuthShell.tsx`, `portal-labels.ts`, `services.ts`, `supabase/env.ts` |
| Supabase migrations | 3 | `001`, `002`, `003`; already clean tracked |
| Additional tests beyond the 54 modified tracked | 10 | 8 untracked tests plus 2 clean tracked tests; avoids double-counting `tests/locales.test.ts` |
| Missing 29 from Phase 6 Required classification | 29 | Clean tracked required build/config, runtime source, components, and shared libraries omitted by Phase 12 |
| De-duplication/correction additions | 2 | `.env.example` (placeholder-only, authorized for inclusion) and `next-env.d.ts` (Phase 6 Required generated file) |
| **Unique total** | **103** | De-duplicated; no path appears twice |

Equivalent reconciliation: `74 (Phase 12 arithmetic) - 2 (double-counted `public/llms.txt` and `tests/locales.test.ts`) + 29 + 2 = 103`.

`public/llms.txt` remains in the 103-file set as one of the 54 modified tracked files. It is not added a second time as a separate “static asset” group.

## Classification of the 407-Entry Phase 6 Inventory

The 407-row Phase 6 inventory is classified into the required taxonomy below. “Temporary tooling” includes local verification and QA scripts; “generated evidence” includes non-Markdown evidence artifacts such as result sets and generated JSON evidence.

| Category | Count |
|---|---:|
| required app source | 39 |
| runtime-critical source | 34 |
| build/deployment config | 10 |
| Supabase migrations | 3 |
| DB tests | 1 |
| app tests | 11 |
| public assets | 10 |
| required docs | 19 |
| historical reports | 33 |
| generated evidence | 2 |
| temporary tooling | 244 |
| sensitive/excluded files | 1 |
| **Total** | **407** |

### DB Test Classification

The single DB test is `supabase/tests/003_security_hardening.test.sql`. Phase 6 classifies it as `Required`. It is deliberately not counted among the 11 Vitest app tests and is not one of the 103 application release paths enumerated in `SELECTIVE_RELEASE_MANIFEST.md`. It must be treated as a required database verification gate before accepting the migration sequence.

### Sensitive File Classification

`.env.example` is the only sensitive-category row in the Phase 6 inventory and is classified as `Required contract, placeholders only`. It was inspected and contains 29 lines with zero non-empty assigned values. Per the latest instruction, it is included in the 103-file release manifest.

`.env.local` exists locally but is ignored by Git, is not present in the 372-entry status baseline, was not inspected, was not copied into the isolated snapshot, and is excluded from all commit planning.

## Classification of the 103-File Selective Release Manifest

| Category | Count |
|---|---:|
| required app source | 39 |
| runtime-critical source | 34 |
| app tests | 11 |
| build/deployment config | 8 |
| Supabase migrations | 3 |
| required docs | 3 |
| historical reports | 3 |
| public assets | 1 |
| sensitive/excluded files (placeholder-only, authorized inclusion) | 1 |
| **Total** | **103** |

The 103-file set is a selective subset of the 407-row Phase 6 inventory. It excludes the DB test, most historical reports, generated evidence, and temporary tooling.

## Classification of the 372-Entry Pre-Phase-13 Git Status Baseline

The independent pre-Phase-13 status baseline has 54 modified tracked entries and 318 untracked entries. Clean tracked files, including 29 required files and the DB test, do not appear in this status baseline.

| Category | Count |
|---|---:|
| temporary tooling | 205 |
| historical reports | 86 |
| required app source | 26 |
| runtime-critical source | 24 |
| required docs | 16 |
| app tests | 9 |
| generated evidence | 3 |
| build/deployment config | 1 |
| public assets | 1 |
| sensitive/excluded files (`.env.example`) | 1 |
| **Total** | **372** |

## Git Count Reconciliation

| Evidence source | Modified tracked | Untracked | Total | Status |
|---|---:|---:|---:|---|
| Phase 10/protection report | not path-listed | not path-listed | 354 | Stale; superseded |
| `reports/phase-11/GIT_INVENTORY_RECONCILIATION.md:18-20` | 54 | 311 | 365 | Earlier observation |
| `reports/phase-12/STAGING_BRANCH_PREPARATION.md:15-17` | 54 | 307 | 361 | Stale header; contradicted by same report |
| `reports/phase-12/STAGING_BRANCH_PREPARATION.md:183-185` | 54 | 311 | 365 | Stale section; contradicted by path list |
| `reports/phase-12/untracked-files.txt` (nonblank, normalized) | 54 | 318 | 372 | Path-level Phase 12 evidence |
| Independent pre-Phase-13 capture | 54 | 318 | 372 | Authoritative baseline |

### Proof of Preservation

- Phase 12 `untracked-files.txt` raw lines: 321.
- Blank lines: 3.
- Nonblank normalized paths: 318.
- Independent current untracked paths: 318.
- Set comparison: **identical**, 0 added and 0 removed.
- Modified tracked paths: 54 in both the Phase 12 reports and the independent capture.
- Branch: `staging-release`.
- HEAD: `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`.
- Staged entries: 0.
- Captured status re-check: identical to `git-status-short.txt`.
- All five runtime-critical untracked files are present.
- Phase 6 backup exists with matching SHA-256: `C5835FA2FCA5B6524C71B34F1032C568618D2F1503878AA2FB44F13FF20D4835`.
- Phase 6 immutable snapshot re-verification: 407/407 files matched; 0 missing; 0 hash mismatches.

The literal “361 entries” figure is a stale aggregate, not a surviving path set. The underlying path-level evidence is preserved as 54 modified tracked files plus 318 untracked files. No original path-level entry was lost.

The five Phase 13 reports created from this work are additional evidence-only untracked files. They are not in the 103-file release manifest and do not change the release candidate.

## Migration Order Rule

`supabase/migrations/003_security_hardening.sql` states at lines 5-7 that it supersedes `002_security_hardening.sql` and is self-contained and idempotent; line 28 repeats that every statement is idempotent.

Required rule: **do not apply `002_security_hardening.sql` after `003_security_hardening.sql`.** Forward application order is `001_initial_schema.sql` then `003_security_hardening.sql`; `002` is a superseded historical migration.

## Conclusion

The authoritative selective release candidate is exactly 103 unique files. Phase 12’s total was correct by assertion but wrong in composition. The path-level working tree evidence is preserved, count discrepancies are additive/stale-report artifacts rather than losses, and all release-critical files remain present and unchanged.
