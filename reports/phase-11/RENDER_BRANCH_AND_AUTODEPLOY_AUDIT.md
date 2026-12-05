# Phase 11 — Render Branch and Auto-Deploy Audit

## Date
2026-11-25

## Repository
C:\Users\joshi\ellixorrr

## Staging Render Service

| Property | Value |
|---|---|
| Service ID | srv-dc3cneajnfac73acrk4g |
| Service Name | ellixorrr-staging |
| Connected Repository | akashjoshi1209/Ellixorrr |
| Branch | master |
| Latest Deployed Commit | 1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc |
| Live Deploy ID | dep-dc3hnb2jnfac73apbbvg |
| Build Command | `for v in PHASE7_SOURCE_OVERLAY_B64 PHASE7_SOURCE_OVERLAY_B64_02 PHASE7_SOURCE_OVERLAY_B64_03 PHASE7_SOURCE_OVERLAY_B64_04 PHASE7_SOURCE_OVERLAY_B64_05 PHASE7_SOURCE_OVERLAY_B64_06 PHASE7_SOURCE_OVERLAY_B64_07; do printf %s "$(printenv "$v")"; done | base64 -d | tar -xJf - && printf %s "$PHASE7_PUBLIC_LLMS_B64" | base64 -d > public/llms.txt && corepack pnpm install --frozen-lockfile && corepack pnpm build` |
| Start Command | `./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT` |
| Auto-Deploy | Enabled (connected to GitHub master) |

## Production Render Service

| Property | Value |
|---|---|
| Service ID | srv-dc21gqd6e07s73em9k1g |
| Service Name | Ellixorrr |
| Connected Repository | akashjoshi1209/Ellixorrr |
| Branch | master |
| Latest Deployed Commit | 1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc |
| Live Deploy ID | dep-dc2m4v2vcj2c73fee7fg |
| Build Command | `corepack pnpm install --frozen-lockfile && corepack pnpm build` |
| Start Command | `./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT` |
| Auto-Deploy | Enabled |

## Key Findings

### 1. Both Staging and Production Share the Same Branch (`master`)

Both the staging and production Render services are configured to build from the **same Git branch (`master`)** of the same repository (`akashjoshi1209/Ellixorrr`). This means:

- Any commit pushed to `master` will trigger auto-deploys to **both** environments simultaneously.
- There is no separation between staging and production deployment targets.
- There is no way to test changes on staging without also deploying them to production (unless auto-deploy is disabled on production).

### 2. Both Deploy the Same Commit (`1c8ebf2`)

Both staging and production are currently deployed from commit `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`. The local working tree has 354 uncommitted entries that are **not** reflected in either deployment.

### 3. Render Build Configuration Differs Between Staging and Production

| Build Element | Staging | Production |
|---|---|---|
| Build Command | Overlay-based (base64 chunks) | `corepack pnpm install --frozen-lockfile && corepack pnpm build` |
| Start Command | `./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT` | `./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT` |
| Environment Variables | 11 variables (including PHASE7_*) | Unknown (not inspected) |

The staging build command uses base64-encoded overlay environment variables to inject source code changes that are **not** in GitHub. This is a workaround for the fact that the working tree changes are not committed.

### 4. Auto-Deploy Status

Both staging and production have **auto-deploy enabled** (default Render behavior). Any push to `master` will trigger auto-deploys to **both** environments simultaneously.

## Risks

### 1. No Staging/Production Separation

Both staging and production share the same branch (`master`). There is no way to test changes on staging without also deploying them to production.

### 2. Working Tree Not on GitHub

354 uncommitted entries exist locally but are NOT on GitHub. The Render deployment only sees what's in GitHub (commit `1c8ebf2`), so local changes are not reflected in either deployment unless the overlay environment variables are manually updated.

### 3. Overlay Mechanism is Fragile

The base64-encoded overlay approach is fragile and not a sustainable deployment strategy. It requires manual base64 encoding and environment variable management.

## Recommendation

Create a separate `staging-release` branch for the staging service, keeping `master` for production only. This allows:

- Testing changes on staging before production deployment
- Independent rollback of staging without affecting production
- Clear separation of concerns between staging and production

**Do not make any changes to Render service configuration without explicit authorization.**

## Files Created/Modified

- `reports/phase-11/RENDER_BRANCH_AND_AUTODEPLOY_AUDIT.md` (this file)