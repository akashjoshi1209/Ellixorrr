# Ellixorrr Phase 5 — Release File Manifest

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Release basis:** `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`.  
**Evidence boundary:** `git status --porcelain=v1 --untracked-files=all` plus file/size/hash inspection. No commit, archive, push, or deploy was created. `.env.local` was never inspected or printed.  
**Status vocabulary (the only values assigned in Status columns):** Verified locally; Verified in staging; Verified in production; Requires authorization; Requires credentials; Blocked; Not applicable.

## 1. Inventory summary

| Measure | Count | Status |
| --- | --- | --- |
| Total `git status` entries | 289 | Verified locally |
| Modified tracked files | 54 | Verified locally |
| Untracked entries | 235 | Verified locally |
| Untracked QA evidence files (`reports/phase-4/browser-qa/`, `reports/visual-transformation/`) | 196 | Verified locally |
| Untracked non-evidence files | 39 (including this manifest) | Verified locally |
| Untracked runtime-critical `src/` files | 5 | Verified locally |

A fresh clone of `master` at this HEAD would **omit** every untracked file, including five files imported by the application and all Phase 3–5 evidence documents. Capturing the release as a commit or an explicit archive is an authorized-owner action and has not been performed.

## 2. Runtime-critical files that are untracked

These files are imported by the current source and are required for the working tree to build. Their absence from a clone is a release blocker, not a cosmetic gap.

| File | Role | Status |
| --- | --- | --- |
| `src/lib/services.ts` | Canonical service vocabulary (`Websites`, `Applications`, `Automations`, `Custom Solutions`). | Verified locally |
| `src/lib/portal-labels.ts` | Shared portal label/role strings. | Verified locally |
| `src/lib/supabase/env.ts` | Validates the two public Supabase values and feeds browser/server/proxy clients with value-free errors. | Verified locally |
| `src/components/portals/PortalChrome.tsx` | Shared customer/admin portal shell. | Verified locally |
| `src/components/ui/AuthShell.tsx` | Shared auth-page shell. | Verified locally |

## 3. Modified tracked files (complete list)

### Application source — 45 files

| Group | Files | Status |
| --- | --- | --- |
| Server Actions | `src/actions/admin.ts`, `src/actions/auth.ts` | Verified locally |
| Admin pages | `src/app/[locale]/admin/page.tsx`, `admin/customers/page.tsx`, `admin/enquiries/page.tsx`, `admin/projects/page.tsx` | Verified locally |
| Auth pages | `auth/forgot-password/page.tsx`, `auth/login/page.tsx`, `auth/register/page.tsx`, `auth/reset-password/page.tsx`, `auth/reset-password/ResetPasswordSession.tsx` | Verified locally |
| Customer pages | `dashboard/page.tsx`, `dashboard/profile/page.tsx`, `dashboard/projects/page.tsx`, `dashboard/projects/[id]/page.tsx` | Verified locally |
| App shell / SEO routes | `[locale]/layout.tsx`, `[locale]/page.tsx`, `[locale]/not-found.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/globals.css` | Verified locally |
| Brand/nav/sections | `Logo.tsx`, `LanguageSwitcher.tsx`, `SiteHeader.tsx`, `BrandIntro.tsx`, `ContactCTA.tsx`, `Hero.tsx`, `Process.tsx`, `SectionShell.tsx`, `Services.tsx`, `SiteFooter.tsx`, `WhyEllixorrr.tsx`, `Work.tsx`, `FeedbackBanner.tsx`, `SubmitButton.tsx` | Verified locally |
| Locale dictionaries | `src/i18n/locales/en.ts`, `hi.ts`, `mr.ts` | Verified locally |
| Libraries | `src/lib/feedback.ts`, `src/lib/site-config.ts`, `src/lib/structured-data.ts`, `src/lib/validations.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/proxy.ts`, `src/lib/supabase/server.ts` | Verified locally |
| Tests | `tests/locales.test.ts` | Verified locally |

### Documentation and configuration — 9 files

| File | Status |
| --- | --- |
| `.gitignore` | Verified locally |
| `README.md` | Verified locally |
| `docs/phase4-stage1-report.md` | Verified locally |
| `public/llms.txt` | Verified locally |
| `reports/FINAL_SEO_AEO_GEO_IMPLEMENTATION_REPORT.md` | Verified locally |
| `reports/PHASE_4_AEO_GEO_REPORT.md` | Verified locally |
| `reports/STAGE_2D_REPORT.md` | Verified locally |
| `supabase/README.md` | Verified locally |
| — | — |

`supabase/README.md` contains stale guidance that says to apply `001` → `002` → `003` in filename order. The authoritative order is `001` baseline, then `003` hardening only if needed; `002` is historical and must not be applied after `003`. Do not use that README as the final runbook.

## 4. Untracked non-evidence files

| Group | Files | Status |
| --- | --- | --- |
| Environment contract | `.env.example` (placeholder names only) | Verified locally |
| Root planning/docs | `DESIGN.md`, `PRODUCT.md`, `PORTFOLIO_CONTENT_INVENTORY.md`, `INCIDENT_RESPONSE_AND_RECOVERY.md`, `ELLIXORRR_BUSINESS_OPERATIONS_PLAYBOOK.md`, `ELLIXORRR_FIRST_CUSTOMER_ONBOARDING_CHECKLIST.md`, `ELLIXORRR_PHASE_3_BUSINESS_READINESS_REPORT.md`, `ELLIXORRR_PRODUCTION_LAUNCH_REPORT.md`, `ELLIXORRR_VISUAL_TRANSFORMATION_REPORT.md`, `ELLIXORRR_WEBSITE_TRANSFORMATION_REPORT.md`, `PRODUCTION_READINESS_CHECKLIST.md` | Verified locally |
| Phase 3 reports | `reports/THREE_ROLE_AUTHENTICATION_ARCHITECTURE_AUDIT.md`, `reports/phase-3/INITIAL_AUDIT.md`, `reports/phase-3/axe-results.json`, `reports/phase-3/phase8-interactions.json` | Verified locally |
| Phase 4 reports | `AUTH_EMAIL_READINESS.md`, `DEPLOYMENT_RUNBOOK.md`, `DOMAIN_SSL_EVIDENCE.md`, `MONITORING_AND_DIAGNOSTICS.md`, `RELEASE_AUDIT.md`, `SEO_ANALYTICS_READINESS.md`, `SUPABASE_READINESS.md` under `reports/phase-4/` | Verified locally |
| Phase 5 reports | `reports/phase-5/GO_LIVE_AUDIT.md`, `RELEASE_FILE_MANIFEST.md`, `SUPABASE_FINAL_VERIFICATION.md`, `DEPLOYMENT_VERIFICATION.md`, `FIRST_CUSTOMER_DRY_RUN.md` | Verified locally |
| Scripts | `scripts/capture_visual_baseline.py`, `scripts/capture_visual_qa.py` | Verified locally |
| Tests | `tests/admin-validation.test.ts`, `tests/contact-consistency.test.ts`, `tests/first-customer-lifecycle.test.ts`, `tests/portal-labels.test.ts`, `tests/profile-action.test.ts`, `tests/seo.test.ts`, `tests/services.test.ts`, `tests/supabase-env.test.ts` | Verified locally |

## 5. Exclusions from any release archive

| Path / pattern | Reason | Status |
| --- | --- | --- |
| `.env.local` | Contains local secrets; never inspected, copied, or printed. | Verified locally |
| `.next/`, `node_modules/`, build caches | Regenerable build/runtime artifacts. | Verified locally |
| `scripts/__pycache__/*.pyc` | Generated Python bytecode; not source. | Verified locally |
| Screenshots, browser profiles, session data, `reports/phase-4/browser-qa/` and `reports/visual-transformation/` raw evidence | Retain for audit but exclude from a deployable archive; may contain environment-specific paths. | Verified locally |
| Any key file, token, cookie jar, or credential file | Not created and not to be included. | Verified locally |

## 6. SQL artifact checksums (SHA-256, read-only)

| File | SHA-256 | Status |
| --- | --- | --- |
| `supabase/migrations/001_initial_schema.sql` | `5023F3304AC05C00969848BC62FDDC76EF6728B2B8BAF00D52A231E5D8E92A9A` | Verified locally |
| `supabase/migrations/002_security_hardening.sql` | `15E7DE8100C091B446E08520316A24EC095B4B1BAA6996D42AD1BE62F20286B5` | Verified locally |
| `supabase/migrations/003_security_hardening.sql` | `F6C21C9990B2077A08DC2BAD80DD0ED80D06F393F2EB6BA3A1A05F281D11FAD0` | Verified locally |
| `supabase/tests/003_security_hardening.test.sql` | `D9A91CA9EBEEF7E5779F59379793ACE1653EE0B4224E710D12CADF658D228868` | Verified locally |

## 7. Capture requirement before deployment

| Requirement | Finding | Status |
| --- | --- | --- |
| Authorized commit or explicit archive of the exact working tree, including all five untracked runtime files and all evidence docs | Not performed; no commit/push/archive created. | Requires authorization |
| Verify the captured archive reproduces the passing local gates | Not performed against a captured artifact; only the live working tree was tested. | Requires authorization |
| Confirm deployment provenance (archive hash ↔ deployed revision) | No deployment exists to compare. | Requires authorization |

## 8. Manifest determination

The release is **incomplete as a cloneable artifact**. The working tree builds and passes gates, but a fresh clone would not contain the same application. Capture and provenance verification must be completed by an authorized owner before any deployment. This manifest records that boundary; it does not perform the capture.
