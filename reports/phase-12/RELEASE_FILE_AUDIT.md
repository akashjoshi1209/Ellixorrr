# Phase 11 — Release File Audit

## Date
2026-11-25

## Repository
C:\Users\joshi\ellixorrr

## Release File Inventory

### Required for Release (54 modified tracked files)

| File | Classification |
|---|---|
| src/actions/admin.ts | Application source |
| src/actions/auth.ts | Application source |
| src/app/[locale]/admin/customers/page.tsx | Application source |
| src/app/[locale]/admin/enquiries/page.tsx | Application source |
| src/app/[locale]/admin/page.tsx | Application source |
| src/app/[locale]/admin/projects/page.tsx | Application source |
| src/app/[locale]/auth/forgot-password/page.tsx | Application source |
| src/app/[locale]/auth/login/page.tsx | Application source |
| src/app/[locale]/auth/register/page.tsx | Application source |
| src/app/[locale]/auth/reset-password/ResetPasswordSession.tsx | Application source |
| src/app/[locale]/auth/reset-password/page.tsx | Application source |
| src/app/[locale]/dashboard/page.tsx | Application source |
| src/app/[locale]/dashboard/profile/page.tsx | Application source |
| src/app/[locale]/dashboard/projects/[id]/page.tsx | Application source |
| src/app/[locale]/dashboard/projects/page.tsx | Application source |
| src/app/[locale]/layout.tsx | Application source |
| src/app/[locale]/not-found.tsx | Application source |
| src/app/[locale]/page.tsx | Application source |
| src/app/globals.css | Static asset |
| src/app/robots.ts | Application source |
| src/app/sitemap.ts | Application source |
| src/components/brand/Logo.tsx | Application source |
| src/components/nav/LanguageSwitcher.tsx | Application source |
| src/components/nav/SiteHeader.tsx | Application source |
| src/components/sections/BrandIntro.tsx | Application source |
| src/components/sections/ContactCTA.tsx | Application source |
| src/components/sections/Hero.tsx | Application source |
| src/components/sections/Process.tsx | Application source |
| src/components/sections/SectionShell.tsx | Application source |
| src/components/sections/Services.tsx | Application source |
| src/components/sections/SiteFooter.tsx | Application source |
| src/components/sections/WhyEllixorrr.tsx | Application source |
| src/components/sections/Work.tsx | Application source |
| src/components/ui/FeedbackBanner.tsx | Application source |
| src/components/ui/SubmitButton.tsx | Application source |
| src/i18n/locales/en.ts | Application source |
| src/i18n/locales/hi.ts | Application source |
| src/i18n/locales/mr.ts | Application source |
| src/lib/feedback.ts | Application source |
| src/lib/site-config.ts | Application source |
| src/lib/structured-data.ts | Application source |
| src/lib/supabase/client.ts | Application source |
| src/lib/supabase/proxy.ts | Application source |
| src/lib/supabase/server.ts | Application source |
| src/lib/validations.ts | Application source |
| supabase/README.md | Documentation |
| tests/locales.test.ts | Test |

### Runtime-Critical Untracked Source Files (5)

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

### Migration Files (Already Tracked)

| File | Classification |
|---|---|
| supabase/migrations/001_initial_schema.sql | Required migration |
| supabase/migrations/002_security_hardening.sql | Required migration |
| supabase/migrations/003_security_hardening.sql | Required migration |

## Files Excluded from Release

| Category | Examples |
|---|---|
| Sensitive | .env.example |
| Generated evidence | reports/*/*.json, reports/*/*.png |
| Temporary/local | reports/autonomous-session/*, scripts/__pycache__/ |
| Generated screenshots | reports/visual-transformation/baseline/*, reports/visual-transformation/qa/* |
| Local tooling scripts | scripts/capture_visual_*.py |

## Release File Summary

| Category | Count |
|---|---|
| Modified tracked source | 54 |
| Runtime-critical untracked source | 5 |
| Required migrations | 3 |
| Required tests | 11 |
| Static assets | 1 |
| **Total required for release** | **103** |

## Files NOT to Release

| Category | Examples |
|---|---|
| Sensitive | .env.example |
| Generated evidence | reports/*/*.json, reports/*/*.png |
| Temporary/local | reports/autonomous-session/*, scripts/__pycache__/ |
| Generated screenshots | reports/visual-transformation/baseline/*, reports/visual-transformation/qa/* |
| Local tooling scripts | scripts/capture_visual_*.py |

## Release File Checklist

| Item | Status |
|---|---|
| All 54 modified tracked files present | Yes |
| All 5 runtime-critical untracked files present | Yes |
| All 3 migration files present | Yes |
| All 11 untracked test files present | Yes |
| 1 static asset (llms.txt) present | Yes |
| No sensitive files included | Yes |
| No generated evidence included | Yes |
| No temporary/local files included | Yes |

## Release Candidate Summary

| Category | Count |
|---|---|
| Modified tracked source | 54 |
| Runtime-critical untracked source | 5 |
| Required migrations | 3 |
| Required tests | 11 |
| Static assets | 1 |
| **Total required for release** | **103** |

## Files NOT to Release

| Category | Examples |
|---|---|
| Sensitive | .env.example |
| Generated evidence | reports/*/*.json, reports/*/*.png |
| Temporary/local | reports/autonomous-session/*, scripts/__pycache__/ |
| Generated screenshots | reports/visual-transformation/baseline/*, reports/visual-transformation/qa/* |
| Local tooling scripts | scripts/capture_visual_*.py |
