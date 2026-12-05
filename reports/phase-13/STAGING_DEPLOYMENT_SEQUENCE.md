# Phase 13 — Gated Staging Deployment Sequence

## Date
2026-11-26

## Repository
`C:\Users\joshi\ellixorrr`

## Status

**Not started. No staging, commit, push, Render configuration change, or deployment has been performed.**

This document is a proposed sequence only. Every step below requires explicit user authorization before execution.

## Current Deployment Architecture

| Surface | Current state | Intended state |
|---|---|---|
| GitHub `master` | Production source branch | Unchanged; production source branch |
| GitHub `staging-release` | Local branch at `1c8ebf2`; not yet used by Render | Push target for selective release commit |
| Render production service | `srv-dc21gqd6e07s73em9k1g` at `https://ellixorrr.dpdns.org`, branch `master`, deploy `dep-dc2m4v2vcj2c73fee7fg` | Unchanged |
| Render staging service | `srv-dc3cneajnfac73acrk4g` at `https://ellixorrr-staging.onrender.com`, branch `master`, deploy `dep-dc3hnb2jnfac73apbbvg` | Branch `staging-release` |
| Local branch | `staging-release` | Preserved |
| Local HEAD | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` | Preserved until authorized commit |

Production must remain on `master`. A push to `master` would trigger both production and staging because staging currently tracks `master`; therefore no `master` push is part of this plan.

## Preconditions

All preconditions must be confirmed before any staging action:

1. Explicit authorization to commit the exact 69 paths in `COMMIT_AUTHORIZATION_REQUEST.md`.
2. Explicit authorization to push only `staging-release`.
3. Explicit authorization to change the Render staging service branch from `master` to `staging-release`.
4. Explicit authorization for any Render environment-variable change.
5. Confirmation of the migration order rule: apply `001_initial_schema.sql`, then `003_security_hardening.sql`; do **not** apply `002_security_hardening.sql` after `003_security_hardening.sql`.
6. Confirmation that the required database verification file `supabase/tests/003_security_hardening.test.sql` is treated as a DB test gate, not as a Vitest app test and not as a replacement for `next-env.d.ts`.
7. Confirmation that `.env.local` remains excluded and that only placeholder `.env.example` values are committed.
8. Confirmation that the Phase 6 backup and immutable snapshot remain intact.

## Gated Sequence

### Step 1 — Freeze the release boundary

Verify and record:

- Branch: `staging-release`
- HEAD: `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`
- Staged entries: `0`
- Release manifest: exactly 103 unique paths
- Commit-required paths: exactly 69

No change is made in this step.

### Step 2 — Stage only the authorized 69 paths

If and only if authorized, stage the exact 69-commit-path list from `COMMIT_AUTHORIZATION_REQUEST.md`. Do not use `git add -A`, `git add .`, or any wildcard that could include evidence-only files, historical reports, generated artifacts, or `.env.local`.

`next-env.d.ts` requires an explicit force-add because it is ignored/untracked. `.env.example` is safe to include only because it contains placeholders and zero non-empty assigned values.

### Step 3 — Verify the staged boundary

Before committing, confirm:

- `git diff --cached --name-only` is exactly the 69 authorized paths.
- `.env.local` is absent.
- No Phase 13 evidence/report files are staged.
- No scripts, caches, screenshots, ZIPs, JSON result sets, or historical reports are staged beyond the three reports already included in the 103-file set.

If the staged set differs by even one path, stop.

### Step 4 — Commit on `staging-release`

Create one commit on `staging-release`. Proposed subject:

`Release: selective staging hardening and portal updates`

No commit exists yet. No commit message has been finalized without authorization.

### Step 5 — Push only `staging-release`

Push the local `staging-release` branch to the matching remote branch. Do not push `master`. Do not create or update tags.

### Step 6 — Configure Render staging

After the push is verified, change only the Render staging service branch from `master` to `staging-release`.

Do not change the production service. Do not change the production branch. Do not manually trigger a production deploy.

### Step 7 — Reconcile Render environment values

Verify, without exposing values in logs or reports:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `PHASE7_PUBLIC_LLMS_B64`
- `PHASE7_SOURCE_OVERLAY_B64_*`

The staging app/site URLs must resolve to the staging host. Supabase values must be the staging project values supplied by the operator. Any addition, removal, or modification requires explicit authorization.

The existing Render build command currently decodes overlay chunks and writes `public/llms.txt` before `pnpm install --frozen-lockfile` and `pnpm build`. Whether to retain or remove that overlay step after moving to a real GitHub branch is an explicit operator decision; this plan does not alter it.

### Step 8 — Apply database verification in the required order

Apply database changes only in this order:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/003_security_hardening.sql`
3. Run `supabase/tests/003_security_hardening.test.sql` as the DB verification gate

Do not apply `002_security_hardening.sql` after `003_security_hardening.sql`. `003` states that it supersedes `002`, is self-contained, and is idempotent.

### Step 9 — Deploy and verify staging

Trigger or allow the Render staging deploy from `staging-release`, then verify:

- Deploy uses the new commit, not `1c8ebf2`.
- Staging URL responds.
- Locale pages render.
- Auth pages render.
- Admin and dashboard routes render.
- `robots.txt`, `sitemap.xml`, and `llms.txt` are correct for staging.
- No production-domain URLs are unintentionally embedded in staging metadata.
- No runtime errors in Render logs.

### Step 10 — Preserve production

Confirm after staging verification:

- Production service remains on `master`.
- Production deploy history is unchanged except for unrelated external activity.
- No local commit was made on `master`.
- No production environment variable was modified.

## Stop Conditions

Stop immediately if any of the following occurs:

- The staged set is not exactly 69 paths.
- `.env.local` appears in any staged, copied, or reported context.
- Render staging still reports branch `master` after the intended switch.
- A push or deploy targets `master`.
- The migration order is ambiguous.
- Build or runtime verification fails on staging.
- Production configuration changes unexpectedly.

## Rollback

If staging fails:

1. Use the Render staging service **Deploys** page and roll back to the previous staging deploy (`dep-dc3hnb2jnfac73apbbvg` unless a newer deploy has been created).
2. If rollback needs a branch change, return staging to `master` only after explicit authorization.
3. Do not roll back production.
4. Do not revert or rewrite local Git history unless explicitly authorized.

## Authorization State

| Action | Authorized? | Status |
|---|---|---|
| Stage 69 paths | No | Not performed |
| Commit on `staging-release` | No | Not performed |
| Push `staging-release` | No | Not performed |
| Change Render staging branch | No | Not performed |
| Change Render environment variables | No | Not performed |
| Apply migrations / DB tests | No | Not performed |
| Deploy staging | No | Not performed |
| Touch production | No | Not performed |
