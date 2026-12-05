# Phase 11 — Staging Release Branch Plan

## Date
2026-11-25

## Repository
C:\Users\joshi\ellixorrr

## Current State

### Git State
- Branch: master
- HEAD: 1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc
- Uncommitted entries: 361 (54 modified tracked + 307 untracked)

### Render Staging Service
- Service ID: srv-dc3cneajnfac73acrk4g
- URL: https://ellixorrr-staging.onrender.com
- Connected Repository: akashjoshi1209/Ellixorrr
- Branch: master
- Latest Deployed Commit: 1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc
- Build Command: `for v in PHASE7_SOURCE_OVERLAY_B64 PHASE7_SOURCE_OVERLAY_B64_02 PHASE7_SOURCE_OVERLAY_B64_03 PHASE7_SOURCE_OVERLAY_B64_04 PHASE7_SOURCE_OVERLAY_B64_05 PHASE7_SOURCE_OVERLAY_B64_06 PHASE7_SOURCE_OVERLAY_B64_07; do printf %s "$(printenv "$v")"; done | base64 -d | tar -xJf - && printf %s "$PHASE7_PUBLIC_LLMS_B64" | base64 -d > public/llms.txt && corepack pnpm install --frozen-lockfile && corepack pnpm build`
- Start Command: `./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT`
- Auto-Deploy: Enabled

### Render Production Service
- Service ID: srv-dc21gqd6e07s73em9k1g
- Connected Repository: akashjoshi1209/Ellixorrr
- Branch: master
- Latest Deployed Commit: 1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc
- Build Command: `corepack pnpm install --frozen-lockfile && corepack pnpm build`
- Start Command: `./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT`
- Auto-Deploy: Enabled

## Proposed Solution

### Create a `staging-release` Branch

| Property | Value |
|---|---|
| Branch Name | `staging-release` |
| Base Branch | `master` (1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc) |
| Render Service | srv-dc3cneajnfac73acrk4g (staging) |
| Production Service | srv-dc21gqd6e07s73em9k1g (remains on master) |

### Files to Include in Staging Release

**Required application source (54 modified tracked files):**
- `src/actions/admin.ts`
- `src/actions/auth.ts`
- `src/app/[locale]/**/*.tsx` (all locale pages)
- `src/app/globals.css`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/components/brand/Logo.tsx`
- `src/components/nav/LanguageSwitcher.tsx`
- `src/components/nav/SiteHeader.tsx`
- `src/components/sections/*.tsx` (9 section files)
- `src/components/ui/FeedbackBanner.tsx`
- `src/components/ui/SubmitButton.tsx`
- `src/i18n/locales/en.ts`, `hi.ts`, `mr.ts`
- `src/lib/feedback.ts`
- `src/lib/site-config.ts`
- `src/lib/structured-data.ts`
- `src/lib/supabase/client.ts`
- `src/lib/supabase/proxy.ts`
- `src/lib/supabase/server.ts`
- `src/lib/validations.ts`
- `supabase/README.md`
- `tests/locales.test.ts`

**Required runtime-critical untracked source files (5 files):**
- `src/components/portals/PortalChrome.tsx`
- `src/components/ui/AuthShell.tsx`
- `src/lib/portal-labels.ts`
- `src/lib/services.ts`
- `src/lib/supabase/env.ts`

**Required migrations (already tracked):**
- `supabase/migrations/001_initial_schema.sql`
- `supabase/migrations/002_security_hardening.sql`
- `supabase/migrations/003_security_hardening.sql`

**Required tests (already tracked):**
- `tests/locales.test.ts`

**Untracked tests (9 files):**
- `tests/admin-validation.test.ts`, `tests/contact-consistency.test.ts`, etc.

**Static assets:**
- `public/llms.txt` (modified)

### Files NOT to Include

**Sensitive/excluded:**
- `.env.example` (contains sensitive values)

**Documentation (not needed for deployment):**
- `README.md` (modified)
- `docs/phase4-stage1-report.md` (modified)
- `reports/FINAL_SEO_AEO_GEO_IMPLEMENTATION_REPORT.md`
- `reports/PHASE_4_AEO_GEO_REPORT.md`
- `reports/STAGE_2D_REPORT.md`

**Generated evidence (not needed for deployment):**
- `reports/*/*.json` (axe-results.json, qa-results.json)
- `reports/*/*.png` (screenshots)
- `reports/phase-4/browser-qa/*` (many PNG files)

**Temporary/local files:**
- `reports/autonomous-session/*` (SESSION_STATE.md, TASK_LOG.md, etc.)
- `scripts/__pycache__/*` (generated)
- `scripts/capture_visual_*.py` (local tooling scripts)

## Proposed Commit Plan

### Commit 1: Source Code Changes
Files:
- `src/actions/admin.ts`
- `src/actions/auth.ts`
- `src/app/[locale]/**/*.tsx` (16 files)
- `src/app/globals.css`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/components/brand/Logo.tsx`
- `src/components/nav/LanguageSwitcher.tsx`
- `src/components/nav/SiteHeader.tsx`
- `src/components/sections/*.tsx` (9 section files)
- `src/components/ui/FeedbackBanner.tsx`
- `src/components/ui/SubmitButton.tsx`
- `src/i18n/locales/en.ts`, `hi.ts`, `mr.ts`
- `src/lib/feedback.ts`
- `src/lib/site-config.ts`
- `src/lib/structured-data.ts`
- `src/lib/supabase/client.ts`
- `src/lib/supabase/proxy.ts`
- `src/lib/supabase/server.ts`
- `src/lib/validations.ts`
- `supabase/README.md`
- `tests/locales.test.ts`

### Commit 2: Runtime-Critical Untracked Source Files
Files:
- `src/components/portals/PortalChrome.tsx`
- `src/components/ui/AuthShell.tsx`
- `src/lib/portal-labels.ts`
- `src/lib/services.ts`
- `src/lib/supabase/env.ts`

### Commit 3: Untracked Tests
Files:
- `tests/admin-validation.test.ts`
- `tests/contact-consistency.test.ts`
- `tests/first-customer-lifecycle.test.ts`
- `tests/portal-labels.test.ts`
- `tests/profile-action.test.ts`
- `tests/seo.test.ts`
- `tests/services.test.ts`
- `tests/supabase-env.test.ts`

### Commit 4: Static Assets
Files:
- `public/llms.txt` (modified)

## Rollback Considerations

1. **Render automatic deploys**: If auto-deploy is enabled on staging, any push to `staging-release` will automatically trigger a redeploy. This is desirable for testing but means any mistake in the release will be immediately deployed.

2. **Rollback mechanism**: Render supports rolling back to any previous deploy. If a deploy fails, the previous deploy can be restored immediately.

3. **Production isolation**: Production remains on `master` branch and will NOT be affected by changes to `staging-release` branch, as long as the Render production service is not reconfigured to track `staging-release`.

## Required User Authorization

The following actions require explicit user authorization:
1. **Commit local changes to GitHub** (creates new commits on `staging-release` branch)
2. **Push `staging-release` branch to GitHub**
3. **Configure Render staging service to track `staging-release` branch** instead of `master`
4. **Update Render environment variables** (`NEXT_PUBLIC_SITE_URL`, `PHASE7_PUBLIC_LLMS_B64`, etc.) to match the new release

Do not proceed with any of these actions without explicit user authorization.

## Rollback Plan

If the staging deploy fails:
1. Use Render Dashboard → Deploys page → Rollback to previous deploy
2. Or revert the `staging-release` branch commit and push again
3. Production remains unaffected as it tracks `master`

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Production accidentally deployed to staging | Low | High | Keep production on `master`, staging on `staging-release` |
| Build fails on staging | Medium | Medium | Render rollback to previous deploy |
| Missing files in release | Medium | High | Verify all 54 + 5 + 11 files are included before push |
| Environment variables not updated | High | High | Manually update `NEXT_PUBLIC_SITE_URL` and `PHASE7_PUBLIC_LLMS_B64` on Render |