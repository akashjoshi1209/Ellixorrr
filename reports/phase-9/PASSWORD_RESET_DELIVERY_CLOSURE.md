# Ellixorrr Phase 9 — Password Reset Delivery Closure

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging target:** `https://ellixorrr-staging.onrender.com`  
**Staging Supabase project:** `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`  
**Evidence boundary:** live staging UIA interactions (Phase 7/8 baseline), supported HTTP requests, local source reads, official Supabase documentation retrieved 2026-11-25. No production auth setting changed, no production SMTP touched, no real customer message sent, no reset token or password recorded.

---

## 1. Purpose

Establish a complete staging-only end-to-end password reset email recovery test, or document the exact missing dependency preventing verification.

---

## 2. Staging Supabase Auth Configuration (Observed)

| Item | Value | Evidence / boundary |
|---|---|---|
| Email provider | Enabled | Email enabled; Phone, SAML, Web3, OAuth disabled (Phase 7 dashboard read) |
| Confirm email | Enabled | Unchanged from default |
| Custom SMTP | None configured | Built-in Supabase email service in use |
| Email templates | Default | Default Supabase templates; none changed |
| Site URL | `https://ellixorrr-staging.onrender.com` | Staging root URL |
| Redirect allowlist | 4 URLs | Staging root plus `/en`, `/hi`, `/mr` reset-password routes |
| `redirectTo` in reset request | `${getAppOrigin()}/${locale}/auth/reset-password` | `src/actions/auth.ts:196-204` |
| `getAppOrigin()` fallback | `https://ellixorrr.dpdns.org` | Used when `NEXT_PUBLIC_APP_URL` unset; staging has it set (hash only) |
| `expiresIn` on reset | Not passed | No `expiresIn` option; no custom expiry configured |
| `NEXT_PUBLIC_SITE_URL` | NOT SET | Not present in Render staging environment variables |

**Official documentation (retrieved 2026-11-25):**
- Supabase `resetPasswordForEmail()` does not reveal whether an account exists; no email sent for non-existent accounts, but method returns without error (anti-enumeration).
- The `redirectTo` URL must be in the configured Redirect URLs allowlist.
- Default email-link expiry governed by Email OTP Expiration (documented default 1 hour; conflicting 24-hour statement in JS API reference).
- Built-in email sending limited to 2 emails/hour, best-effort, no delivery/uptime SLA. Custom SMTP recommended for production.
- Built-in email service refuses delivery to addresses not part of the project's team unless custom SMTP is configured.
- Local Mailpit via Supabase CLI captures all email locally (no hourly limit), but requires Supabase CLI (not installed).
- No hosted Supabase test inbox documented.

---

## 3. App-Side Reset Flow (Verified in Staging, Phase 7/8 Baseline)

| Check | Result | Evidence |
|---|---|---|
| Forgot-password page loads | Passed | `GET /en/auth/forgot-password` returned 200 |
| Email validation | Passed | `forgotPasswordSchema` requires valid email, max 254 chars |
| Reset request redirect | Passed | Valid submission redirects to `/en/auth/login?message=reset_link_sent` |
| Redirect builder | Verified | `forgotPasswordAction()` uses `${getAppOrigin()}/${locale}/auth/reset-password` |
| Supabase redirect allowlist | Verified | 4 URLs allowlisted |
| Reset-password page loads | Passed | `GET /en/auth/reset-password?code=invalid` returned 200 |
| Invalid token handling | Passed | Safe invalid/expired token message rendered |
| Token cleanup | Verified | `window.location.replace()` clears recovery material from URL |
| New-password form | Verified | Only rendered with recovery session; `minLength=8` |
| Reset action | Verified | `resetPasswordAction()` calls `supabase.auth.updateUser({ password })` |
| Raw error redaction | Verified | Raw Supabase errors never echoed |
| Token not forwarded to server | Verified | Browser-side token handling only |
| Anti-enumeration | Verified per docs | No account existence revealed |

**Result:** App-side link generation, redirect, validation, invalid-token handling, and redirect allowlist are fully verified.

---

## 4. End-to-End Email Delivery — NOT Verified (Blocker)

| Item | Status | Reason |
|---|---|---|
| Custom SMTP on staging | Not configured | Built-in Supabase email service only |
| Controlled test inbox | Not available | No hosted Supabase test inbox documented; local Mailpit requires Supabase CLI (not installed) |
| Synthetic `.invalid` addresses | Cannot receive mail | `phase7.customer@example.invalid`, etc. are `.invalid` synthetic addresses |
| Real customer addresses | Not used | Safety rule: no test messages to actual customers |
| Production SMTP credentials | Not authorized | No reuse without explicit authorization |
| Paid email service | Not purchased | No purchases permitted in Phase 9 |
| Supabase CLI | Not installed | Cannot run local Mailpit for email capture |
| Docker Desktop | Failed to start | Cannot run containerized local email testing |

**Blocker:** End-to-end reset-email delivery to a controlled inbox cannot be verified. The app-side success path is verified (API returns success, redirect correct, allowlist enforced), but mailbox receipt, token expiry timing, and actual email delivery are not proven.

**Official documentation context:** Built-in Supabase email is limited to 2 emails/hour, best-effort, no SLA. Delivery to non-team addresses is refused unless custom SMTP is configured.

**Minimum action to unblock:**
1. Configure custom SMTP on Supabase staging project (requires provider access)
2. Establish a controlled test inbox (requires email account)
3. OR install Supabase CLI and use local Mailpit (requires CLI installation)
4. Repeat full lifecycle test with real (non-`.invalid`) staging recipient

**Consequence:** Password reset email delivery remains unverified. Acceptance criterion unmet.

---

## 5. Token and Redirect Security (Verified)

| Check | Result | Evidence |
|---|---|---|
| Token not forwarded to server | Verified | `ResetPasswordSession.tsx` reads tokens in browser only |
| Token removed from URL | Verified | `window.location.replace()` clears recovery material |
| No token in logs/responses | Verified | Server actions never echo tokens |
| Unauthorized redirect rejected | Verified | `safeRedirectPath()` rejects unsafe targets |
| Localized reset routes | Verified | `/en`, `/hi`, `/mr/auth/reset-password` are public routes |

---

## 6. Conclusion

App-side password reset flow is fully verified in staging. End-to-end email delivery is blocked due to absence of custom SMTP, controlled test inbox, and Supabase CLI. This is an external dependency requiring account-owner action.

**Phase 2 status:** Blocked — exact missing dependency documented.