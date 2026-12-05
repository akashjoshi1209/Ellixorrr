# Ellixorrr Phase 7 — Core Flow Acceptance Evidence

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Target:** `https://ellixorrr-staging.onrender.com`  
**Evidence boundary:** live staging UIA interactions, trusted staging SQL verification, supported HTTP requests, and local repository checks. No production account, production data, real customer message, secret value, or typed browser attachment was used.

---

## 1. Local gates rerun against the release input

| Gate | Result |
| --- | --- |
| `npx tsc --noEmit` | Exit 0; no diagnostics. |
| `npx eslint src/ tests/` | Exit 0; no diagnostics. |
| `npx vitest run` | Exit 0; 11 files, 87 tests passed. |
| `npx next build` | Exit 0; 44/44 static pages, 20 app routes plus Proxy. |

These gates confirm the release input remains buildable; staging proof comes from the live service checks below.

---

## 2. Authentication and role routing

| Check | Result | Evidence |
| --- | --- | --- |
| Customer login | Passed | `phase7.customer@example.invalid` authenticated and routed to `/en/dashboard`. |
| Admin login | Passed | `phase7.admin@example.invalid` authenticated and routed to `/en/admin`. |
| Role-based redirect source | Verified | `src/actions/auth.ts:108-129` checks `profile?.role === "admin"` before honoring `safeRedirectPath()`. |
| Redirect safety | Verified | `src/lib/navigation.ts:90-120` rejects absolute/protocol-relative/traversal/auth-route targets. |
| Customer cannot enter admin area | Passed | Direct unauthenticated `/en/admin` returned 307 to `/en/auth/login?redirectTo=%2Fen%2Fadmin`. |
| Customer cannot enter dashboard while unauthenticated | Passed | Direct `/en/dashboard` returned 307 to `/en/auth/login?redirectTo=%2Fen%2Fdashboard`. |
| Logout | Passed | `Log out` control ended the admin session before the password-reset checks. |
| No client-side role promotion | Verified | `src/actions/auth.ts:330-333` omits `role` from profile updates; admin role was granted only in trusted staging SQL. |

---

## 3. Public enquiry submission

| Item | Result |
| --- | --- |
| Method | `POST /en` through the live staging app's contact form path. |
| Duration | `20.46 s`. |
| Response | `{"success":"enquiry_submitted"}`. |
| Stored row | Exactly one staged enquiry, ID `4cdd0c46-df29-455a-a664-17262c21e747`, status initially `new`. |
| Duplicate check | No duplicate enquiries after retests. |
| Validation | Server-side `enquirySchema` at `src/lib/validations.ts:98-105`; insert sets `status: "new"` at `src/actions/auth.ts:258-296`. |
| External message | None. No email or customer contact was sent. |

Only synthetic names, `.invalid` addresses, and synthetic text were used.

---

## 4. Admin enquiry triage

| Check | Result |
| --- | --- |
| Admin login reached `/en/admin` | Passed. |
| `/en/admin/enquiries` displayed the synthetic enquiry | Passed. |
| Status control | Live select offered the allowlisted statuses from `src/lib/validations.ts:132-138`. |
| Status change | `New` → `Reviewing` through the live admin UI. |
| Authoritative database state | Trusted staging SQL returned `total_rows = 1`, `status = reviewing`. |
| Dashboard counter | Admin dashboard showed `NEW ENQUIRIES = 0`. |
| Update action | `adminUpdateEnquiryStatus()` at `src/actions/admin.ts:192-213`. |

No enquiry-delete action exists in the application; see `reports/phase-7/DATABASE_SECURITY_AND_DATA_VERIFICATION.md` section 7.

---

## 5. Forgot-password and reset-password flow

### 5.1 Forgot-password page

| Check | Result |
| --- | --- |
| Route | `GET /en/auth/forgot-password` returned 200. |
| Form field | Single visible `email` field; hidden `locale` field. Source: `src/app/[locale]/auth/forgot-password/page.tsx:40-61`. |
| Button label | `Send reset link` (`src/i18n/locales/en.ts:238`). |
| Validation | `forgotPasswordSchema` requires a valid email and max 254 characters (`src/lib/validations.ts:16-20,80-82`). |
| First UIA submission | Did not pass validation; redirected to `/en/auth/forgot-password?error=invalid_email`. Not treated as a valid-address test. |
| Cleared-field submission | `phase7.reset@example.com` redirected to `/en/auth/login?message=reset_link_sent`; UIA snapshot `s00000457`. |
| Redirect builder | `forgotPasswordAction()` at `src/actions/auth.ts:182-216` uses `${getAppOrigin()}/${locale}/auth/reset-password`. |
| Origin source | `getAppOrigin()` at `src/lib/navigation.ts:138-143` prefers `NEXT_PUBLIC_APP_URL`; staging value was verified by hash only. |
| Supabase redirect allowlist | Root staging URL plus `/en`, `/hi`, and `/mr` reset-password URLs; total 4 URLs. |
| Sign-in state | Checked after logout/fresh context; an active admin session had previously returned to `/en/admin`. |

The app-side success path is verified. Mailbox delivery is not verified; see section 5.3.

### 5.2 Reset-password page and invalid token

| Check | Result |
| --- | --- |
| Route | `GET /en/auth/reset-password?code=invalid` returned 200. |
| Invalid recovery material | Client-side exchange failed and the page rendered: `This password reset link is invalid or has expired. Please request a new one.` UIA snapshot `s0000045b`, element 34. |
| Recovery link | `Request a new reset link` pointed to `/en/auth/forgot-password` (same snapshot, element 35). |
| Token handling | `ResetPasswordSession.tsx:47-108` reads PKCE `code`, `token_hash`, or access/refresh tokens in the browser and never forwards token values to the server. |
| Token cleanup | `window.location.replace(window.location.pathname)` removes recovery material from the address bar and history (line 104). |
| New-password form | Only rendered when a recovery session exists; fields `password`, `confirm_password`, hidden `locale`, `minLength=8` (`src/app/[locale]/auth/reset-password/page.tsx:92-132`). |
| Update action | `resetPasswordAction()` at `src/actions/auth.ts:219-252`; redirects to login with `success=password_reset`. |
| Expiry | No `expiresIn` option is passed to `resetPasswordForEmail`; no custom expiry was configured or changed. |

No password was changed through the browser reset form because no usable reset email was available for a synthetic `.invalid` address. The admin login password was set via trusted staging SQL and is not recorded.

### 5.3 Email delivery limitation

| Item | Status |
| --- | --- |
| Supabase Auth `Confirm email` | Enabled and unchanged. |
| Email provider | Email enabled; Phone, SAML, Web3, and OAuth disabled. |
| Custom SMTP | None configured; no SMTP setting changed. |
| Templates | Default Supabase templates; none changed. |
| Delivery proof | Not verifiable with `.invalid` synthetic addresses and no custom SMTP/mailbox. |
| Impact | App-side link generation, redirect, validation, invalid-token handling, and allowlist are verified; end-to-end mailbox receipt and token expiry timing are not proven. |

---

## 6. Unauthenticated and unauthorized route behavior

| Route observed | HTTP | Result |
| --- | ---: | --- |
| `/` | 307 | Redirects to `/en`. |
| `/en/login` equivalent via `/en/auth/login` | 200 | Public. |
| `/en/auth/register` | 200 | Public. |
| `/en/auth/forgot-password` | 200 | Public. |
| `/en/auth/reset-password` | 200 | Public. |
| `/en/dashboard` | 307 | Redirects to login with `redirectTo`. |
| `/en/admin` | 307 | Redirects to login with `redirectTo`. |

The checks were read-only HTTP requests; no production endpoint was changed or deployed.

---

## 7. Determination

| Gate | Result |
| --- | --- |
| Customer and admin login with correct role routing | Verified |
| Logout and direct-route protection | Verified |
| Synthetic enquiry submission | Verified |
| Admin triage persistence | Verified |
| Forgot-password UI, validation, redirect, invalid-token handling | Verified |
| End-to-end reset email delivery | Not verified (documented limitation) |
| Real customer interaction | None performed |

Core application flows pass in staging. Email delivery remains an external, explicitly documented limitation and does not imply production readiness.
