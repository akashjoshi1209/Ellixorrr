# Phase 13 — Independent Release Build Verification

## Date
2026-11-26

## Repository
`C:\Users\joshi\ellixorrr`

## Scope

The selective 103-file release candidate was copied into an isolated directory outside the working tree and verified independently of the live repository. The repository itself was not staged, committed, pushed, tagged, reset, cleaned, or stashed. No Render configuration was changed and no deployment was triggered.

## Isolation and Preservation

| Item | Value |
|---|---|
| Snapshot root | `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\snapshot\source` |
| Excluded from snapshot | `.git`, `node_modules`, `.next`, `.env.local` |
| Snapshot file count | 476 |
| `.env.local` files in snapshot | 0 |
| Release manifest files present | 103 / 103 |
| Missing release files | 0 |
| Source/snapshot SHA-256 mismatches | 0 |
| High-confidence secret hits | 0 |

Evidence: `reports/phase-13/evidence/snapshot-summary.txt`, `reports/phase-13/evidence/RELEASE_FILE_SHA256.txt`, and `reports/phase-13/evidence/SNAPSHOT_MANIFEST_SHA256.txt`.

`.env.local` was never inspected, copied, hashed into the release manifest, or exposed. The only sensitive-category file included is `.env.example`, verified separately as 29 lines with zero non-empty assigned values.

## Gate Results

| Gate | Command | Exit | Result |
|---|---|---:|---|
| Install | `corepack pnpm install --frozen-lockfile` | 0 | Pass |
| Typecheck | `corepack pnpm exec tsc --noEmit` | 0 | Pass |
| Lint | `corepack pnpm lint` | 0 | Pass |
| Tests, first run | `corepack pnpm test` | 1 | Failed for environment reason; see below |
| Tests, clean rerun | `corepack pnpm test` with `NEXT_PUBLIC_*` removed | 0 | Pass |
| Production build | `corepack pnpm build` | 0 | Pass |

Exit-code evidence: `reports/phase-13/evidence/install.exit.txt`, `typecheck.exit.txt`, `lint.exit.txt`, `test.exit.txt`, `test-rerun.exit.txt`, and `build.exit.txt`.

## Install Evidence

The isolated install used `pnpm v12.18.0`, reported the lockfile as up to date, skipped resolution, installed 402 packages, and completed with `Done in 10.9s`.

Evidence: `reports/phase-13/evidence/install.log`.

## Typecheck Evidence

`corepack pnpm exec tsc --noEmit` completed with `EXIT_CODE: 0`. No TypeScript diagnostic was emitted.

Evidence: `reports/phase-13/evidence/typecheck.exit.txt`.

## Lint Evidence

`corepack pnpm lint` completed with `EXIT_CODE: 0`. The log contains a PowerShell `NativeCommandError` artifact for the `$ eslint` child-process stream; this is a shell stream-formatting artifact, not an ESLint failure. The process exit code is `0`.

Evidence: `reports/phase-13/evidence/lint.log` and `reports/phase-13/evidence/lint.exit.txt`.

## Test Evidence

### First run — environment-induced failure

The first test run exited `1`:

- `Test Files`: `1 failed | 10 passed (11)`
- `Tests`: `2 failed | 85 passed (87)`
- Failed file: `tests/security.test.ts`
- Failure: `expected 'http://localhost:3000' to be 'https://ellixorrr.dpdns.org'`

The failure was caused by a placeholder `NEXT_PUBLIC_APP_URL=http://localhost:3000` in the isolated shell environment overriding the production-domain fallback expected by two tests. It was not a source-code regression.

Evidence: `reports/phase-13/evidence/test.log` and `reports/phase-13/evidence/test.exit.txt`.

### Clean rerun — pass

With `NEXT_PUBLIC_*` variables removed from the isolated shell environment, the rerun exited `0`:

- `Test Files`: `11 passed (11)`
- `Tests`: `87 passed (87)`
- `Duration`: `639ms`

Evidence: `reports/phase-13/evidence/test-rerun.log` and `reports/phase-13/evidence/test-rerun.exit.txt`.

## Production Build Evidence

`corepack pnpm build` exited `0`. Build details:

- Next.js `16.4.6 (Turbopack)`
- `next.config.ts` evaluated in `180ms`
- Compiled successfully in `4.3s`
- TypeScript finished in `4.1s`
- Static generation: `44/44` pages in `351ms`
- Route table: 20 app routes plus `Proxy (Middleware)`
- Static routes include `/_not-found`, `/apple-icon.png`, `/icon.png`, `/icon.svg`, `/robots.txt`, and `/sitemap.xml`
- Dynamic routes include locale pages, admin pages, auth pages, dashboard pages, and `[...rest]`

Build-time placeholder values were used for Supabase URL, Supabase publishable key, `NEXT_PUBLIC_APP_URL=https://staging.example.test`, and `NEXT_PUBLIC_SITE_URL=https://staging.example.test`. No real credentials or `.env.local` values were used.

Evidence: `reports/phase-13/evidence/build.log` and `reports/phase-13/evidence/build.exit.txt`.

## Pre-Build Environment Note

A production-like `NEXT_PUBLIC_APP_URL` is required for the two affected security assertions. On Render, the correct environment value must be set by the authorized operator; it must not be sourced from this local verification environment. The local release build succeeded with placeholder URLs, and the clean test rerun confirms source correctness when the placeholder override is absent.

## Conclusion

All release gates that are required before a staging commit are green:

- Frozen-lockfile install: **PASS**
- Typecheck: **PASS**
- Lint: **PASS**
- Tests: **PASS** on clean environment, 11 files / 87 tests
- Production build: **PASS**
- Secret and sensitive-file isolation: **PASS**

This verification supports **staging = conditionally ready**. It does not authorize staging, commit, push, Render changes, or deployment. Production remains **NOT READY / NO-GO**.
