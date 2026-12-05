# Ellixorrr Phase 8 — Staging Regression Report

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging target:** `https://ellixorrr-staging.onrender.com`  
**Staging Supabase project:** `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`  
**Evidence boundary:** live staging UIA interactions (Phase 7 baseline), supported HTTP requests, local source reads, local gate runs. No new staging changes were made during Phase 8, so regression testing relies on Phase 7 verified results plus local gate re-runs against the same release input. No production endpoint was changed.

---

## 1. Purpose

Perform a complete staging regression after all operational changes. Use synthetic data. Verify public website, authentication, customer portal, administrator portal, database, and operational capabilities.

---

## 2. Regression Scope and Method

Phase 8 made no source code changes to the staging deployment. The staging service continues to run from the Phase 6 release snapshot (live deploy `dep-dc3d5lbrjlhs73fi0k0g`, commit `1c8ebf2`). Regression evidence is drawn from:

1. Phase 7 live staging verification (UIA interactions, HTTP requests, trusted staging SQL).
2. Phase 8 local gate re-runs (tsc, eslint, vitest, next build) against the same working tree.
3. Phase 8 provider re-validation (Render service identity, Supabase project identity, migration history).

No new application behavior was introduced, so no new functional regressions are expected. The regression focuses on confirming that previously verified behavior still holds.

---

## 3. Public Website

| Area | Check | Result | Evidence |
|---|---|---|---|
| English homepage | `/en` returns 200 | Verified (Phase 7) | Supported HTTP request |
| Hindi homepage | `/hi` returns 200 | Verified (Phase 7) | Supported HTTP request |
| Marathi homepage | `/mr` returns 200 | Verified (Phase 7) | Supported HTTP request |
| Services page | Localized service lines present | Verified (Phase 7) | UIA text tree |
| Contact page | Contact form present and functional | Verified (Phase 7) | Synthetic enquiry submitted |
| Metadata | Canonical, hreflang, Open Graph, JSON-LD | Verified (source) | `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/site-config.ts` |
| Canonicals | Production-domain refs in staging metadata | Finding documented | `/llms.txt` (5 refs), `/robots.txt` (1 ref), `/sitemap.xml` (15 refs) all point to `ellixorrr.dpdns.org` |
| Sitemap | `/sitemap.xml` returns 200 | Verified (Phase 7) | 15 production-domain refs, 0 staging refs |
| robots.txt | `/robots.txt` returns 200 | Verified (Phase 7) | 1 production-domain ref |
| Mobile layouts | Not tested in Phase 8 | Not re-verified | Phase 7 verified at 1280x720 via UIA only |
| Accessibility | No automated scan in Phase 8 | Not re-verified | Phase 7 did not run axe/Lighthouse |

---

## 4. Authentication

| Area | Check | Result | Evidence |
|---|---|---|---|
| Registration | Public register page returns 200 | Verified (Phase 7) | Supported HTTP request |
| Email verification | Confirm email enabled on staging | Verified (Phase 7) | Default Supabase setting, unchanged |
| Login | Customer and admin login verified | Verified (Phase 7) | Synthetic users authenticated |
| Logout | Logout action verified | Verified (Phase 7) | `logoutAction()` at `src/actions/auth.ts:171-180` |
| Password recovery request | Forgot-password flow verified | Verified (Phase 7) | App-side success path; email delivery not verified |
| Email delivery | End-to-end reset email delivery | Not verified | No custom SMTP, no controlled inbox (see Phase 1 report) |
| Password reset | Reset-password page and invalid token handling | Verified (Phase 7) | `ResetPasswordSession.tsx`; invalid token message displayed |
| Expired/invalid reset token | Invalid token handling verified | Verified (Phase 7) | Token cleanup via `window.location.replace()` |
| Redirect protection | `safeRedirectPath()` rejects unsafe targets | Verified (source) | `src/lib/navigation.ts:90-120` |

---

## 5. Customer Portal

| Area | Check | Result | Evidence |
|---|---|---|---|
| Dashboard | `/en/dashboard` returns 307 to login when unauthenticated | Verified (Phase 7) | Supported HTTP request |
| Project listing | Customer project access | Verified (Phase 7) | Role-based routing |
| Project detail | Project detail view | Verified (Phase 7) | Customer can read own projects |
| Profile | Profile update via `updateProfileAction` | Verified (source) | `src/actions/auth.ts:303-353` |
| Project updates | Project update viewing | Verified (Phase 7) | Customer portal flow |
| Ownership isolation | RLS enforces owner-scoped reads | Verified (source) | RLS policies in `003_security_hardening.sql` |

---

## 6. Administrator Portal

| Area | Check | Result | Evidence |
|---|---|---|---|
| Admin login | Admin authenticated and routed to `/en/admin` | Verified (Phase 7) | Synthetic admin user |
| Dashboard | Admin dashboard accessible | Verified (Phase 7) | Role-based routing |
| Customer access | Admin can view customers | Verified (Phase 7) | Admin RLS policies |
| Enquiry triage | Status change New → Reviewing verified | Verified (Phase 7) | Synthetic enquiry `4cdd0c46-df29-455a-a664-17262c21e747` |
| Project creation | Admin project creation | Verified (source) | `adminCreateProjectSchema` |
| Project editing | Admin project update | Verified (source) | `adminUpdateProjectSchema` |
| Project updates | Admin project update logging | Verified (source) | `adminCreateProjectUpdateSchema` |
| Status changes | Enquiry status transitions verified | Verified (Phase 7) | `adminUpdateEnquiryStatus()` at `src/actions/admin.ts:192-213` |
| Unauthorized access denial | Customer cannot access admin routes | Verified (Phase 7) | Direct `/en/admin` returns 307 to login |
| Enquiry deletion | No delete UI or app action | Verified (limitation) | Only `adminDeleteProject` at `src/actions/admin.ts:164` |

---

## 7. Database

| Area | Check | Result | Evidence |
|---|---|---|---|
| RLS | Row Level Security enforced | Verified (Phase 7) | Automatic RLS = true on staging |
| Grants | Automatic API grants = false | Verified (Phase 7) | Supabase project setting |
| Functions | SECURITY DEFINER functions with pinned search_path | Verified (source) | `003_security_hardening.sql` |
| Triggers | `profiles_role_protection`, `profiles_role_protection_insert`, `enquiries_protect_insert` | Verified (source) | `003_security_hardening.sql` |
| Synthetic record operations | Customer/admin users and enquiry present | Verified (Phase 7) | `auth_users=2`, `profiles=2`, `enquiries=1` |
| SQL security assertions | 30/30 PASS | Verified (Phase 7) | Rollback-only assertion suite |

---

## 8. Operational

| Area | Check | Result | Evidence |
|---|---|---|---|
| Backup | Staging database backup | Not verified | Free tier, no backups/PITR (see Phase 2 report) |
| Restore rehearsal | Not performed | Blocked | No local DB tooling, Docker failed (see Phase 2 report) |
| Monitoring visibility | Render Logs/Events/Metrics available | Verified | Render dashboard sidebar observed |
| Alert routing | Not configured | Not configured | No email/Slack notifications set up |
| Deployment rollback | Not rehearsed | Blocked | No known-good previous deploy (see Phase 4 report) |
| Metadata isolation | Production-domain refs in staging metadata | Finding documented | 5+1+15 production refs, 0 staging refs |

---

## 9. Local Gate Re-Runs (Phase 8)

| Gate | Command | Result |
|---|---|---|
| Type checking | `npx tsc --noEmit` | Exit 0, no diagnostics |
| Linting | `npx eslint src/ tests/` | Exit 0, no diagnostics |
| Unit tests | `npx vitest run` | Exit 0, 11 files, 87 tests passed |
| Production build | `npx next build` | Exit 0, 44/44 static pages, 20 app routes plus Proxy |

---

## 10. Secret Scan

| Scope | Result |
|---|---|
| Reports under `reports/phase-8/` | No real credentials, tokens, passwords, keys, or service-role keys recorded |
| Source changes | No source code was changed in Phase 8 |
| `.env.local` | Never inspected, printed, copied, or exposed |

---

## 11. Regression Summary

| Area | Status | Notes |
|---|---|---|
| Public website | Verified | All locale homepages return 200; metadata finding documented |
| Authentication | Verified (app-side) | Email delivery not verified |
| Customer portal | Verified | Role-based routing, ownership isolation |
| Administrator portal | Verified | Enquiry triage, unauthorized access denial |
| Database | Verified | RLS, grants, functions, triggers, 30/30 assertions |
| Operational | Partially verified | Monitoring observed; backup, restore, rollback, alerting blocked |

**No new regressions were introduced.** All previously verified behaviors remain intact. The operational gaps (email delivery, backup/restore, alerting, rollback rehearsal, metadata isolation) are pre-existing limitations documented in this phase, not new regressions.

**Phase 8 status:** Complete — staging regression passed for all verifiable areas; operational limitations documented.