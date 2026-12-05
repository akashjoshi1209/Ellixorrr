# Phase 14 — Staging Deployment Authorization Request

## Date
2026-11-26

## Status

**Plan only. Not executed. Separate explicit authorization is required before any step below may be performed.**

## Basis

- Local release branch: `staging-release`
- Local `HEAD`: `3e462941a449b3a260b01008df1f84fca2b3d90f`
- Local/remote `master`: `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`
- Four commits, 69 unique approved paths, 0 duplicates, 0 unapproved, 0 missing
- Remote `staging-release`: absent
- Render staging: `srv-dc3cneajnfac73acrk4g`, branch `master`, commit `1c8ebf2`
- Render production: `srv-dc21gqd6e07s73em9k1g`, branch `master`, commit `1c8ebf2`

## Exact 7-Step Sequence (Prepared, Not Executed)

### Step 1 — Push `staging-release` only

Create the remote branch from the verified local branch:

```sh
git push origin refs/heads/staging-release:refs/heads/staging-release
```

Constraints:

- No `--force`.
- No tag argument.
- No `master`, `main`, or other refspec.
- No remote branch deletion.

Verify after push:

- `refs/heads/staging-release` exists at `3e462941a449b3a260b01008df1f84fca2b3d90f`.
- `refs/heads/master` is still `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`.
- `refs/heads/main` is still `19150ce9cf3a10a68d158db760f36c1434c1b140`.

### Step 2 — Change Render staging to `staging-release`

After Step 1 succeeds:

1. Refresh `https://dashboard.render.com/web/srv-dc3cneajnfac73acrk4g/settings`.
2. Open the Branch inline editor read-only.
3. Confirm `staging-release` now appears in `Branch options` alongside `master` and `main`.
4. Select `staging-release` and click `Save changes`.
5. Leave Auto-Deploy at `On Commit`.
6. Do not edit build command, start command, root directory, pre-deploy command, filters, or credentials.
7. Do not touch the production service.

If `staging-release` does not appear after the push and refresh, stop.

### Step 3 — Remove obsolete overlay configuration only after confirming it is no longer needed

The obsolete candidate is the build-command prefix:

```sh
for v in PHASE7_SOURCE_OVERLAY_B64 ... PHASE7_SOURCE_OVERLAY_B64_07; do ... done | base64 -d | tar -xJf - && printf %s "$PHASE7_PUBLIC_LLMS_B64" | base64 -d > public/llms.txt &&
```

and the associated keys:

- `PHASE7_PUBLIC_LLMS_B64`
- `PHASE7_SOURCE_OVERLAY_B64`
- `PHASE7_SOURCE_OVERLAY_B64_02` … `PHASE7_SOURCE_OVERLAY_B64_07`

Gate:

- Do not remove any of these before a deploy from the real `staging-release` branch succeeds and the rendered `public/llms.txt` and source files are verified.
- Removal requires a separate explicit authorization and a fresh masked-key check.
- If the overlay is still needed, retain it unchanged.
- If authorized and confirmed unnecessary, simplify the build command to:

```sh
corepack pnpm install --frozen-lockfile && corepack pnpm build
```

Never reveal, copy, or log overlay values.

### Step 4 — Verify required staging environment variables

Using masked values only, confirm these keys still exist on `srv-dc3cneajnfac73acrk4g`:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `PHASE7_PUBLIC_LLMS_B64`
- `PHASE7_SOURCE_OVERLAY_B64` and `_02` through `_07`

Confirm that app/site URLs resolve to the staging host and Supabase values are the staging project values. Do not add, remove, or modify any value without explicit authorization.

### Step 5 — Deploy staging

With staging tracking `staging-release` and Auto-Deploy at `On Commit`, allow the configuration-change deploy to run, or trigger a manual staging deploy only if explicitly authorized.

Verify:

- Deploy source is `staging-release`.
- Deploy commit is `3e462941a449b3a260b01008df1f84fca2b3d90f`, not `1c8ebf2`.
- Build and start commands execute successfully.

### Step 6 — Run application regression

On `https://ellixorrr-staging.onrender.com`, verify:

- Root and locale pages render.
- Auth pages render.
- Admin and dashboard routes render.
- `robots.txt`, `sitemap.xml`, and `llms.txt` are correct for staging.
- No production-domain URLs are unintentionally embedded in staging metadata.
- No runtime errors appear in Render logs.

Record any failure and stop before further changes.

### Step 7 — Verify production remains untouched

Final confirmation:

- Production service `srv-dc21gqd6e07s73em9k1g` still shows branch `master` and commit `1c8ebf2`.
- `ellixorrr.dpdns.org` is unchanged.
- No production environment variable changed.
- No production deploy was triggered.
- Local `master` and remote `master` / `main` refs are unchanged.
- No tag was created or updated.

## Stop Conditions

Stop immediately if:

- The push is not exactly `staging-release`.
- Remote `staging-release` already exists and is not expected.
- `staging-release` is not selectable after the push.
- Any production setting changes.
- Any value is requested to be revealed.
- Staging deploy uses `1c8ebf2` instead of `3e46294`.
- Application regression fails.

## Rollback

If staging fails:

1. Use the staging service Deploys page to roll back to the prior verified staging deploy.
2. Return staging to `master` only with explicit authorization.
3. Do not roll back production.
4. Do not rewrite local Git history unless explicitly authorized.

## Authorization Matrix

| Action | Authorized? | Status |
|---|---|---|
| Read-only Phase 14 preflight | Yes | Complete |
| Push `staging-release` only | No | Not performed |
| Change Render staging branch | No | Not performed |
| Remove overlay configuration | No | Not performed |
| Change any environment variable | No | Not performed |
| Deploy staging | No | Not performed |
| Application regression execution | No | Not performed |
| Touch production | No | Not performed |

## Evidence

- `reports/phase-14/GITHUB_REMOTE_PREFLIGHT.md`
- `reports/phase-14/RENDER_STAGING_PREFLIGHT.md`
- `reports/phase-14/PRODUCTION_PROTECTION_CHECK.md`
- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase14\phaseA-git-verification.txt`
- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase14\phaseB-github-preflight.txt`

## Request

Please review the four Phase 14 reports. No deployment action will be taken until separate explicit authorization is given.
