# Phase 11 — Commit Plan

## Date
2026-11-25

## Repository
C:\Users\joshi\ellixorrr

## Current State
- Branch: staging-release
- HEAD: 1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc
- Uncommitted entries: 361 (54 modified tracked + 307 untracked)

## Proposed Commit Plan

### Commit 1: Source Code Changes
**Purpose:** Apply all source code modifications to the staging-release branch
**Files:** 54 modified tracked files

| Category | Files |
|---|---|
| Authentication actions | src/actions/admin.ts, src/actions/auth.ts |
| Admin pages | src/app/[locale]/admin/customers/page.tsx, src/app/[locale]/admin/enquiries/page.tsx, src/app/[locale]/admin/page.tsx, src/app/[locale]/admin/projects/page.tsx |
| Auth pages | src/app/[locale]/auth/forgot-password/page.tsx, src/app/[locale]/auth/login/page.tsx, src/app/[locale]/auth/register/page.tsx, src/app/[locale]/auth/reset-password/ResetPasswordSession.tsx, src/app/[locale]/auth/reset-password/page.tsx |
| Dashboard pages | src/app/[locale]/dashboard/page.tsx, src/app/[locale]/dashboard/profile/page.tsx, src/app/[locale]/dashboard/projects/[id]/page.tsx, src/app/[locale]/dashboard/projects/page.tsx |
| Layout pages | src/app/[locale]/layout.tsx, src/app/[locale]/not-found.tsx, src/app/[locale]/page.tsx |
| Global assets | src/app/globals.css, src/app/robots.ts, src/app/sitemap.ts |
| Brand component | src/components/brand/Logo.tsx |
| Navigation | src/components/nav/LanguageSwitcher.tsx, src/components/nav/SiteHeader.tsx |
| Section components | src/components/sections/BrandIntro.tsx, ContactCTA.tsx, Hero.tsx, Process.tsx, SectionShell.tsx, Services.tsx, SiteFooter.tsx, WhyEllixorrr.tsx, Work.tsx |
| UI components | src/components/ui/FeedbackBanner.tsx, src/components/ui/SubmitButton.tsx |
| Localization | src/i18n/locales/en.ts, hi.ts, mr.ts |
| Library files | src/lib/feedback.ts, src/lib/site-config.ts, src/lib/structured-data.ts, src/lib/supabase/client.ts, src/lib/supabase/proxy.ts, src/lib/supabase/server.ts, src/lib/validations.ts |
| Supabase docs | supabase/README.md |
| Test | tests/locales.test.ts |

**Dependencies:** None (standalone source code changes)
**Tests:** All 11 test files must pass after this commit
**Risk:** Low (standard source code changes)

### Commit 2: Runtime-Critical Untracked Source Files
**Purpose:** Add runtime-critical source files that are not currently tracked
**Files:** 5 files
| File | Classification |
|---|---|
| src/components/portals/PortalChrome.tsx | Application source |
| src/components/ui/AuthShell.tsx | Application source |
| src/lib/portal-labels.ts | Application source |
| src/lib/services.ts | Application source |
| src/lib/supabase/env.ts | Configuration |

**Dependencies:** Commit 1 must be applied first
**Tests:** All 11 test files must pass after this commit
**Risk:** Low (new source files, no existing code modified)

### Commit 3: Untracked Test Files
**Purpose:** Add untracked test files to the repository
**Files:** 11 test files
| File |
|---|
| tests/admin-validation.test.ts |
| tests/contact-consistency.test.ts |
| tests/first-customer-lifecycle.test.ts |
| tests/portal-labels.test.ts |
| tests/profile-action.test.ts |
| tests/seo.test.ts |
| tests/services.test.ts |
| tests/supabase-env.test.ts |

**Dependencies:** Commit 1 must be applied first
**Tests:** All 11 test files must pass after this commit
**Risk:** Low (new test files)

### Commit 4: Static Asset Change
**Purpose:** Apply metadata correction to public/llms.txt
**Files:** 1 file
| File | Change |
|---|---|
| public/llms.txt | 5 production-domain URLs replaced with relative paths (/en, /hi, /mr, /sitemap.xml) |

**Dependencies:** Commit 1 must be applied first
**Tests:** All 11 test files must pass after this commit
**Risk:** Low (single static asset change)

## Commit Order

| Commit | Scope | Files | Authorization Required |
|---|---|---|---|
| 1 | Source code changes | 54 tracked files | Yes |
| 2 | Runtime-critical untracked source files | 5 files | Yes |
| 3 | Untracked test files | 11 files | Yes |
| 4 | Static asset fix | public/llms.txt | Yes |

## Rollback Considerations

If any commit fails:
1. `git reset --hard HEAD~1` to undo the last commit
2. Fix the issue
3. Re-commit

## Rollback Considerations (Staging Service)

If the staging deploy fails:
1. Render Dashboard → Deploys page → Rollback to previous deploy
2. Or revert the `staging-release` branch commit and push again
3. Production remains unaffected as it tracks `master`

## Required User Authorization

The following actions require explicit user authorization:
1. Commit local changes to GitHub `staging-release` branch
2. Push to GitHub
3. Trigger a redeploy on Render staging
4. Update Render environment variables (NEXT_PUBLIC_SITE_URL, PHASE7_PUBLIC_LLMS_B64)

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

## Required User Authorization

The following actions require explicit user authorization:
1. Commit local changes to GitHub `staging-release` branch
2. Push `staging-release` branch to GitHub
3. Configure Render staging service to track `staging-release` branch instead of `master`
4. Update Render staging environment variables (NEXT_PUBLIC_SITE_URL, PHASE7_PUBLIC_LLMS_B64)

Do not proceed with any of these actions without explicit user authorization.