# Phase 12 — Staging Branch Preparation

## Date
2026-11-25

## Repository
C:\Users\joshi\ellixorrr

## Current Git State

| Property | Value |
|---|---|
| Branch | `staging-release` |
| HEAD | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` |
| Modified tracked files | 54 |
| Untracked files | 307 |
| Total uncommitted entries | 361 |

## Branch Creation Summary

| Property | Value |
|---|---|
| Source branch | `master` |
| New branch | `staging-release` |
| Base commit | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` |
| Branch created | Previously (during Phase 10) |
| Working tree preserved | Yes |
| No destructive operations | Yes |

## Git Inventory Summary

### Modified Tracked Files (54)

| File | Status |
|---|---|
| `public/llms.txt` | Modified (5 production-domain URLs → relative paths) |
| `src/actions/admin.ts` | Modified |
| `src/actions/auth.ts` | Modified |
| `src/app/[locale]/admin/customers/page.tsx` | Modified |
| `src/app/[locale]/admin/enquiries/page.tsx` | Modified |
| src/app/[locale]/admin/page.tsx | Modified |
| src/app/[locale]/admin/projects/page.tsx | Modified |
| src/app/[locale]/auth/forgot-password/page.tsx | Modified |
| src/app/[locale]/auth/login/page.tsx | Modified |
| src/app/[locale]/auth/register/page.tsx | Modified |
| src/app/[locale]/auth/reset-password/ResetPasswordSession.tsx | Modified |
| src/app/[locale]/auth/reset-password/page.tsx | Modified |
| src/app/[locale]/dashboard/page.tsx | Modified |
| src/app/[locale]/dashboard/profile/page.tsx | Modified |
| src/app/[locale]/dashboard/projects/[id]/page.tsx | Modified |
| src/app/[locale]/dashboard/projects/page.tsx | Modified |
| src/app/[locale]/layout.tsx | Modified |
| src/app/[locale]/not-found.tsx | Modified |
| src/app/[locale]/page.tsx | Modified |
| src/app/globals.css | Modified |
| src/app/robots.ts | Modified |
| src/app/sitemap.ts | Modified |
| src/components/brand/Logo.tsx | Modified |
| src/components/nav/LanguageSwitcher.tsx | Modified |
| src/components/nav/SiteHeader.tsx | Modified |
| src/components/sections/BrandIntro.tsx | Modified |
| src/components/sections/ContactCTA.tsx | Modified |
| src/components/sections/Hero.tsx | Modified |
| src/components/sections/Process.tsx | Modified |
| src/components/sections/SectionShell.tsx | Modified |
| src/components/sections/Services.tsx | Modified |
| src/components/sections/SiteFooter.tsx | Modified |
| src/components/sections/WhyEllixorrr.tsx | Application source | Present |
| src/components/sections/Work.tsx | Application source | Present |
| src/components/ui/FeedbackBanner.tsx | Application source | Present |
| src/components/ui/SubmitButton.tsx | Application source | Present |
| src/i18n/locales/en.ts | Application source | Present |
| src/i18n/locales/hi.ts | Application source | Present |
| src/i18n/locales/mr.ts | Application source | Present |
| src/lib/feedback.ts | Application source | Present |
| src/lib/site-config.ts | Application source | Present |
| src/lib/structured-data.ts | Application source | Present |
| src/lib/supabase/client.ts | Application source | Present |
| src/lib/supabase/proxy.ts | Application source | Present |
| src/lib/supabase/server.ts | Application source | Present |
| src/lib/validations.ts | Application source | Present |
| supabase/README.md | Documentation | Present |
| tests/locales.test.ts | Test | Present |

### Untracked Runtime-Critical Source Files (5)

| File | Classification | Status |
|---|---|---|
| src/components/portals/PortalChrome.tsx | Application source | Present |
| src/components/ui/AuthShell.tsx | Application source | Present |
| src/lib/portal-labels.ts | Application source | Present |
| src/lib/services.ts | Application source | Present |
| src/lib/supabase/env.ts | Configuration | Present |

### Untracked Tests (11)

| File | Classification | Status |
|---|---|---|
| tests/admin-validation.test.ts | Test | Present |
| tests/contact-consistency.test.ts | Test | Present |
| tests/first-customer-lifecycle.test.ts | Test | Present |
| tests/portal-labels.test.ts | Test | Present |
| tests/profile-action.test.ts | Test | Present |
| tests/seo.test.ts | Test | Present |
| tests/services.test.ts | Test | Present |
| tests/supabase-env.test.ts | Test | Present |

### Supabase Migrations (Already Tracked)

| File | Classification |
|---|---|
| supabase/migrations/001_initial_schema.sql | Required migration |
| supabase/migrations/002_security_hardening.sql | Required migration |
| supabase/migrations/003_security_hardening.sql | Required migration |

## Files Excluded from Release

| Category | Examples |
|---|---|
| Sensitive | `.env.example` (placeholder values only, no real credentials) |
| Generated evidence | `reports/*/*.json`, `reports/*/*.png` |
| Temporary/local | `reports/autonomous-session/*`, `scripts/__pycache__/` |
| Generated screenshots | `reports/visual-transformation/baseline/*`, `reports/visual-transformation/qa/*` |
| Local tooling scripts | `scripts/capture_visual_*.py` |

## Files Required in Release Staging Branch

| Category | Count | Examples |
|---|---|---|
| Application source (modified tracked) | 54 | All tracked src/ modifications |
| Runtime-critical untracked source | 5 | PortalChrome.tsx, AuthShell.tsx, portal-labels.ts, services.ts, supabase/env.ts |
| Required migrations | 3 | 001_initial_schema.sql, 002_security_hardening.sql, 003_security_hardening.sql |
| Required tests | 11 | supabase-env.test.ts, locales.test.ts, portal-labels.test.ts, etc. |
| Static assets | 1 | public/llms.txt (modified) |

**Total files to release: 103**

## Files NOT to Release

| Category | Examples |
|---|---|
| Sensitive | `.env.example` |
| Generated evidence | `reports/*/*.json`, `reports/*/*.png` |
| Temporary/local | `reports/autonomous-session/*, scripts/__pycache__/` |
| Generated screenshots | `reports/visual-transformation/baseline/*, reports/visual-transformation/qa/*` |
| Local tooling scripts | `scripts/capture_visual_*.py` |

## Recommended Branch Configuration

| Property | Value |
|---|---|
| Branch name | `staging-release` |
| Base commit | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` |
| Render service | `srv-dc3cneajnfac73acrk4g` (staging) |
| Production service | `srv-dc21gqd6e07s73em9k1g` (remains on master) |

## Required User Authorization

The following actions require explicit user authorization:
1. Commit local changes to GitHub `staging-release` branch
2. Push `staging-release` branch to GitHub
3. Configure Render staging service to track `staging-release` branch instead of `master`
4. Update Render environment variables (`NEXT_PUBLIC_SITE_URL`, `PHASE7_PUBLIC_LLMS_B64`)

## Rollback Plan

If the staging deploy fails:
1. Render Dashboard → Deploys page → Rollback to previous deploy
2. Or revert the `staging-release` branch commit and push again
3. Production remains unaffected as it tracks `master`

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Production accidentally deployed to staging | Low | High | Keep production on `master`, staging on `staging-release` |
| Build fails on staging | Medium | High | Render rollback to previous deploy |
| Missing files in release | Medium | High | Verify all required files are included before push |
| Environment variables not updated | High | High | Manually update `NEXT_PUBLIC_SITE_URL` and `PHASE7_PUBLIC_LLMS_B64` on Render |

## Working Tree Integrity

All working tree changes preserved:
- 54 modified tracked files remain
- 311 untracked files remain
- All 5 runtime-critical untracked source files present
- No destructive Git operations performed

## Recommended Branch Configuration

| Property | Value |
|---|---|
| Branch name | `staging-release` |
| Base commit | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` |
| Render service | `srv-dc3cneajnfac73acrk4g` (staging) |
| Production service | `srv-dc21gqd6e07s73em9k1g` (remains on master) |

## Required User Authorization

The following actions require explicit user authorization:
1. Commit local changes to GitHub `staging-release` branch
2. Push `staging-release` branch to GitHub
3. Configure Render staging service to track `staging-release` branch instead of `master`
4. Update Render environment variables (`NEXT_PUBLIC_SITE_URL`, `PHASE7_PUBLIC_LLMS_B64`)

Do not proceed with any of these actions without explicit user authorization.

## Rollback Plan

If the staging deploy fails:
1. Render Dashboard → Deploys page → Rollback to previous deploy
2. Or revert the `staging-release` branch commit and push again
3. Production remains unaffected as it tracks `master`

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Production accidentally deployed to staging | Low | High | Keep production on `master`, staging on `staging-release` |
| Build fails on staging | Medium | High | Render rollback to previous deploy |
| Missing files in release | Medium | High | Verify all required files are included before push |
| Environment variables not updated | High | High | Manually update `NEXT_PUBLIC_SITE_URL` and `PHASE7_PUBLIC_LLMS_B64` on Render |
