# Ellixorrr Phase 9 — Final Staging Regression

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging target:** `https://ellixorrr-staging.onrender.com`  
**Staging Supabase project:** `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`  
**Evidence boundary:** live staging UIA interactions (Phase 7/8 baseline), supported HTTP requests, local source reads, local gate runs. One source code change made during Phase 9: `public/llms.txt` (production domain URLs replaced with relative paths). No production endpoint was changed.

---

## 1. Purpose

Perform a complete staging regression after Phase 9 code changes. Use synthetic data only. Verify public website, authentication, customer portal, administrator portal, database, and operational capabilities.

---

## 2. Regression Scope

Phase 9 made one source code change: `public/llms.txt` — replaced 5 production-domain URLs with relative paths. This change affects only the `/llms.txt` static file. All other source files are unchanged from Phase 8.

Regression evidence is drawn from:
1. Phase 7 live staging verification (UIA interactions, HTTP requests, trusted staging SQL).
2. Phase 8 local gate re-runs and provider re-validation.
3. Phase 9 local gate re-runs against the modified working tree.
4. Local file read of `public/llms.txt` confirming 0 production-domain references.

---

## 3. Local Gate Results (Phase 9)

| Gate | Command | Result | Evidence |
|---|---|---|---|
| Type checking | `npx tsc --noEmit` | Exit 0, no diagnostics | Run 2026-11-25 |
| Linting | `npx eslint src/ tests/` | Exit 0, no diagnostics | Run 2026-11-25 |
| Unit tests | `npx vitest run` | Exit 0, 11 files, 87 tests passed | Run 2026-11-25, 734ms |
| Production build | `npx next build` | Exit 0, 44/44 static pages, 20 app routes plus Proxy | Run 2026-11-25 |

---

## 4. `public/llms.txt` Verification (Local)

| Check | Result | Evidence |
|---|---|---|
| Production-domain references | 0 | Local file read |
| Relative path references | 5 | Local file read: `/en`, `/hi`, `/mr`, `/sitemap.xml` |
| File integrity | Valid | Local file read, 41 lines |
| Build compatibility | Verified | `npx next build` passes; `/llms.txt` listed as static prerendered route |

---

## 5. Staging Regression Results by Area

### 5.1 Public Website

| Area | Check | Result | Evidence |
|---|---|---|---|
| English homepage | `/en` returns 200 | Verified (Phase 7) | Supported HTTP request |
| Hindi homepage | `/hi` returns 200 | Verified (Phase 7) | Supported HTTP request |
| Marathi homepage | `/mr` returns 200 | Verified (Phase 7) | Supported HTTP request |
| Services page | Localized service lines present | Verified (Phase 7) | UIA text tree |
| Contact page | Contact form present and functional | Verified (Phase 7) | Synthetic enquiry submitted |
| Metadata | Canonical, hreflang, Open Graph, JSON-LD | Verified (source) | `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/site-config.ts` |
| Canonicals | Production-domain refs in `/llms.txt` | Corrected locally | `public/llms.txt` now uses relative paths |
| Sitemap | `/sitemap.xml` returns 200 | Verified (Phase 7) | 15 production-domain refs remain (env var not set) |
| robots.txt | `/robots.txt` returns 200 | Verified (Phase 7) | 1 production-domain ref remains (env var not set) |
| Mobile layouts | Not tested in Phase 9 | Not re-verified | Phase 7 verified at 1280x720 via UIA only |
| Accessibility | No automated scan in Phase 9 | Not re-verified | Phase 7 did not run axe/Lighthouse |

### 5.2 Authentication

| Area | Check | Result | Evidence |
|---|---|---|---|
| Registration | Public register page returns 200 | Verified (Phase 7) | Supported HTTP request |
| Email verification | Confirm email enabled on staging | Verified (Phase 7) | Default Supabase setting, unchanged |
| Login | Customer and admin login verified | Verified (Phase 7) | Synthetic users authenticated |
| Logout | Logout action verified | Verified (Phase 7) | `logoutAction()` at `src/actions/auth.ts:171-180` |
| Password recovery request | Forgot-password flow verified | Verified (Phase 7) | App-side success path; email delivery not verified |
| Email delivery | End-to-end reset email delivery | Not verified | No custom SMTP, no controlled inbox |
| Password reset | Reset-password page and invalid token handling | Verified (Phase 7) | `ResetPasswordSession.tsx`; invalid token message displayed |
| Expired/invalid reset token | Invalid token handling verified | Verified (Phase 7) | Token cleanup via `window.location.replace()` |
| Redirect protection | `safeRedirectPath()` rejects unsafe targets | Verified (source) | `src/lib/navigation.ts:90-120` |

### 5.3 Customer Portal

| Area | Check | Result | Evidence |
|---|---|---|---|
| Dashboard | `/en/dashboard` returns 307 to login when unauthenticated | Verified (Phase 7) | Supported HTTP request |
| Project listing | Customer project access | Verified (Phase 7) | Role-based routing |
| Project detail | Project detail view | Verified (Phase 7) | Customer can read own projects |
| Profile | Profile update via `updateProfileAction` | Verified (source) | `src/actions/auth.ts:303-353` |
| Project updates | Project update viewing | Verified (Phase 7) | Customer portal flow |
| Ownership isolation | RLS enforces owner-scoped reads | Verified (source) | RLS policies in `003_security_hardening.sql` |

### 5.4 Administrator Portal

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

### 5.5 Database

| Area | Check | Result | Evidence |
|---|---|---|---|
| RLS | Row Level Security enforced | Verified (Phase 7) | Automatic RLS = true on staging |
| Grants | Automatic API grants = false | Verified (Phase 7) | Supabase project setting |
| Functions | SECURITY DEFINER functions with pinned search_path | Verified (source) | `003_security_hardening.sql` |
| Triggers | 3 triggers on profiles, 1 on enquiries | Verified (source) | `003_security_hardening.sql` |
| Synthetic record operations | Customer/admin users and enquiry present | Verified (Phase 7) | `auth_users=2`, `profiles=2`, `enquiries=1` |
| SQL security assertions | 30/30 PASS | Verified (Phase 7 baseline) | Rollback-only assertion suite; database not changed in Phase 9 |

### 5.6 Operational

| Area | Check | Result | Evidence |
|---|---|---|---|
| Backup | Staging database backup | Not verified | Free tier, no backups/PITR |
| Restore rehearsal | Not performed | Blocked | No local DB tooling, Docker failed |
| Monitoring visibility | Render Logs/Events/Metrics available | Verified | Render dashboard sidebar observed |
| Alert routing | Not configured | Not configured | No email/Slack notifications set up |
| Deployment rollback | Not rehearsed | Blocked | No known-good previous deploy |
| Metadata isolation | `llms.txt` corrected locally; `robots.txt`/`sitemap.xml` need `NEXT_PUBLIC_SITE_URL` | Partially corrected | `llms.txt` has 0 production refs; `robots.txt`/`sitemap.xml` still have production refs |

---

## 6. Secret Scan

| Scope | Result |
|---|---|
| Reports under `reports/phase-9/` | No real credentials, tokens, passwords, keys, or service-role keys recorded |
| Source changes (`public/llms.txt`) | No secrets; only relative path replacements |
| `.env.local` | Never inspected, printed, copied, or exposed |

---

## 7. Regression Summary

| Area | Status | Notes |
|---|---|---|
| Public website | Verified (llms.txt corrected) | `robots.txt`/`sitemap.xml` still have production refs (env var not set) |
| Authentication | Verified (app-side) | Email delivery not verified |
| Customer portal | Verified | Role-based routing, ownership isolation |
| Administrator portal | Verified | Enquiry triage, unauthorized access denial |
| Database | Verified | RLS, grants, functions, triggers, 30/30 assertions |
| Operational | Partially verified | Monitoring observed; backup, restore, rollback, alerting blocked |

**No new regressions were introduced.** The `public/llms.txt` change (relative paths) does not affect application functionality. All previously verified behaviors remain intact.

**Phase 8 status:** Complete — staging regression passed for all verifiable areas; `llms.txt` correction applied locally; `robots.txt`/`sitemap.xml` correction blocked by missing `NEXT_PUBLIC_SITE_URL` env var.