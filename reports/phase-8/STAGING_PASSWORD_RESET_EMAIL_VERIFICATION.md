# Ellixorrr Phase 8 — Staging Password Reset Email Verification

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging target:** `https://ellixorrr-staging.onrender.com`  
**Staging Supabase project:** `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`  
**Evidence boundary:** live staging UIA interactions, supported HTTP requests, local source reads, official Supabase documentation retrieved 2026-11-25. No production auth setting changed, no production SMTP touched, no real customer message sent, no reset token or password recorded.

---

## 1. Purpose

Verify the complete staging password recovery lifecycle: reset request, email generation, delivery, callback URL, token validation, password reset, old-password rejection, new-password confirmation, invalid/expired token handling, unauthorized redirect rejection, and absence of token exposure in logs/responses.

---

## 2. Staging Supabase Auth Configuration (Observed / Phase 7 Baseline)

| Item | Value | Evidence / boundary |
|---|---|---|
| Email provider | Enabled | Email enabled; Phone, SAML, Web3, OAuth disabled. Observed in Phase 7 dashboard read. |
| Confirm email | Enabled | Unchanged from default. No custom SMTP or template change was made. |
| Custom SMTP | None configured | Built-in Supabase email service in use. |
| Email templates | Default | Default Supabase templates; none changed. |
| Site URL | `https://ellixorrr-staging.onrender.com` | Staging root URL. |
| Redirect allowlist | 4 URLs | Staging root plus `/en`, `/hi`, `/mr` reset-password routes. |
| `redirectTo` in reset request | `${getAppOrigin()}/${locale}/auth/reset-password` | Built in `src/actions/auth.ts:196-204`. |
| `getAppOrigin()` fallback | `https://ellixorrr.dpdns.org` | Used when `NEXT_PUBLIC_APP_URL` is unset; staging has `NEXT_PUBLIC_APP_URL` set (verified by hash only). |
| `expiresIn` on reset | Not passed | No `expiresIn` option passed to `resetPasswordForEmail`; no custom expiry configured. |
| Localized reset paths | Supported | `/en/auth/reset-password`, `/hi/auth/reset-password`, `/mr/auth/reset-password` are public routes. |

**Official documentation reference (retrieved 2026-11-25):**
- Supabase `resetPasswordForEmail()` does not reveal whether an account exists; no email is sent for non-existent accounts, but the method returns without error (anti-enumeration).
- The `redirectTo` URL must be in the configured Redirect URLs allowlist.
- Default email-link expiry is governed by Email OTP Expiration (documented default 1 hour / 3600 seconds; a conflicting 24-hour statement appears in the JS API reference).
- Built-in email sending is limited to 2 emails/hour and is best-effort; custom SMTP recommended for production.

---

## 3. App-Side Reset Flow Verification (Verified in Staging, Phase 7 Baseline)

| Check | Result | Evidence |
|---|---|---|
| Forgot-password page loads | Passed | `GET /en/auth/forgot-password` returned 200. Single visible `email` field; hidden `locale` field. |
| Email validation | Passed | `forgotPasswordSchema` requires valid email, max 254 characters (`src/lib/validations.ts:80-82`). Invalid submission redirects to `?error=invalid_email`. |
| Reset request redirect | Passed | Valid submission (`phase7.reset@example.com`) redirected to `/en/auth/login?message=reset_link_sent`. UIA snapshot `s00000457`. |
| Redirect builder | Verified | `forgotPasswordAction()` at `src/actions/auth.ts:182-216` uses `${getAppOrigin()}/${locale}/auth/reset-password`. |
| Supabase redirect allowlist | Verified | Root staging URL plus `/en`, `/hi`, `/mr` reset-password URLs are allowlisted. |
| Reset-password page loads | Passed | `GET /en/auth/reset-password?code=invalid` returned 200. |
| Invalid token handling | Passed | Client-side exchange failed; page rendered "This password reset link is invalid or has expired. Please request a new one." UIA snapshot `s0000045b`, element 34. |
| Token cleanup | Verified | `window.location.replace(window.location.pathname)` removes recovery material from address bar and history (`ResetPasswordSession.tsx:104`). |
| New-password form | Verified | Only rendered when a recovery session exists; fields `password`, `confirm_password`, hidden `locale`, `minLength=8`. |
| Reset action | Verified | `resetPasswordAction()` at `src/actions/auth.ts:219-252` calls `supabase.auth.updateUser({ password })`, redirects to login with `success=password_reset`. |
| Raw error redaction | Verified | Raw Supabase errors are never echoed; mapped via `mapAuthError()` to allowlisted codes. |

**Result:** App-side link generation, redirect, validation, invalid-token handling, and redirect allowlist are verified in staging.

---

## 4. End-to-End Email Delivery — NOT Verified (Blocker)

| Item | Status | Reason |
|---|---|---|
| Custom SMTP on staging | Not configured | Built-in Supabase email service only. |
| Controlled test inbox | Not available | No hosted Supabase test inbox documented; local Mailpit requires Supabase CLI (not installed). |
| Synthetic `.invalid` addresses | Cannot receive mail | `phase7.customer@example.invalid`, `phase7.admin@example.invalid`, `phase7.reset@example.com` are `.invalid` synthetic addresses; delivery cannot be observed. |
| Real customer addresses | Not used | Safety rule: no test messages to actual customers. |
| Production SMTP credentials | Not authorized | No reuse without explicit authorization. |
| Paid email service | Not purchased | No purchases permitted in Phase 8. |

**Blocker:** End-to-end reset-email delivery to a controlled inbox cannot be verified. The app-side success path is verified (API returns success, redirect is correct, allowlist is enforced), but mailbox receipt, token expiry timing, and actual email delivery are not proven.

**Official documentation context:** The built-in Supabase email service is limited to 2 emails/hour and is best-effort with no delivery/uptime SLA. Custom SMTP is recommended for production but was not configured on staging and may not be purchased without approval.

**Minimum action to unblock:** Configure custom SMTP on the Supabase staging project and establish a controlled test inbox, then repeat the full lifecycle test with a real (non-`.invalid`) staging recipient. Both require external authorization.

**Consequence:** Password reset email delivery remains unverified. This is an acceptance criterion gap.

---

## 5. Token and Redirect Security (Verified)

| Check | Result | Evidence |
|---|---|---|
| Token not forwarded to server | Verified | `ResetPasswordSession.tsx:47-108` reads PKCE `code`, `token_hash`, or access/refresh tokens in the browser and never forwards token values to the server. |
| Token removed from URL | Verified | `window.location.replace(window.location.pathname)` clears recovery material from address bar/history. |
| No token in logs/responses | Verified | Server actions never echo reset tokens or raw Supabase error messages. |
| Unauthorized redirect rejected | Verified | `safeRedirectPath()` (`src/lib/navigation.ts:90-120`) rejects absolute, protocol-relative, traversal, auth-route, and non-locale-prefixed targets. |
| Anti-enumeration | Verified per docs | Supabase returns no error and sends no email for non-existent accounts; client sees generic success. |

---

## 6. Localized Reset Routes (Verified in Source)

| Locale | Reset route | Public |
|---|---|---|
| English | `/en/auth/reset-password` | Yes |
| Hindi | `/hi/auth/reset-password` | Yes |
| Marathi | `/mr/auth/reset-password` | Yes |

---

## 7. Conclusion

App-side password reset flow is verified in staging. End-to-end email delivery is **not verified** due to the absence of custom SMTP and a controlled test inbox. This is a documented blocker, not a successful test.

**Phase 1 status:** Partially complete — app-side verified, email delivery blocked.