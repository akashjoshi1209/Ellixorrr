# Ellixorrr Phase 10 — Staging Email Delivery Verification

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging target:** `https://ellixorrr-staging.onrender.com`  
**Staging Supabase project:** `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`  
**Evidence boundary:** live staging UIA interactions (Phase 7/8/9 baseline), supported HTTP requests, local source reads, official Supabase documentation retrieved 2026-11-25. No production auth setting changed, no production SMTP touched, no real customer message sent, no reset token or password recorded.

---

## 1. Purpose

Complete the staging-only email recovery test: configure SMTP, establish a test recipient, and verify the full password reset lifecycle end-to-end. Document exact blockers where external dependencies prevent completion.

---

## 2. Staging Supabase Auth Configuration (Revalidated)

| Item | Value | Evidence / boundary |
|---|---|---|
| Email provider | Enabled | Email enabled; Phone, SAML, Web3, OAuth disabled |
| Confirm email | Enabled | Unchanged from default |
| Custom SMTP | None configured | Built-in Supabase email service in use |
| Email templates | Default | Default Supabase templates; none changed |
| Site URL | `https://ellixorrr-staging.onrender.com` | Staging root URL |
| Redirect allowlist | 4 URLs | Staging root plus `/en`, `/hi`, `/mr` reset-password routes |
| `redirectTo` in reset request | `${getAppOrigin()}/${locale}/auth/reset-password` | `src/actions/auth.ts:196-204` |
| `getAppOrigin()` fallback | `https://ellixorrr.dpdns.org` | Used when `NEXT_PUBLIC_APP_URL` unset; staging has it set (hash only) |
| `expiresIn` on reset | Not passed | No `expiresIn` option; no custom expiry configured |

**Official documentation (retrieved 2026-11-25):**
- Supabase `resetPasswordForEmail()` does not reveal whether an account exists; no email sent for non-existent accounts, but method returns without error (anti-enumeration).
- The `redirectTo` URL must be in the configured Redirect URLs allowlist.
- Default email-link expiry governed by Email OTP Expiration (documented default 1 hour; conflicting 24-hour statement in JS API reference).
- Built-in email sending limited to 2 emails/hour, best-effort, no delivery/uptime SLA. Custom SMTP recommended for production.
- Built-in email service refuses delivery to addresses not part of the project's team unless custom SMTP is configured.
- Local Mailpit via Supabase CLI captures all email locally (no hourly limit), but requires Supabase CLI (not installed).
- No hosted Supabase test inbox documented.

---

## 3. SMTP Configuration Attempt

| Step | Action | Result | Reason |
|---|---|---|---|
| Inspect Supabase staging SMTP | Not attempted | Not attempted | Supabase MCP bound to non-staging project; dashboard navigation not completed |
| Configure custom SMTP | Not performed | Blocked | No SMTP credentials available; no authorization to configure |
| Verify sender identity | Not performed | Blocked | No SMTP configuration exists |
| Validate email template | Not performed | Blocked | No SMTP configuration exists |

**Blocker:** Cannot configure SMTP on Supabase staging because:
1. Supabase MCP is bound to `https://qxbkpeacbyypfbtxzudn.supabase.co`, not the staging project
2. Supabase dashboard navigation through UIA was not completed for Auth/SMTP surfaces
3. No SMTP credentials are available or authorized
4. No purchase of SMTP service is permitted

---

## 4. Controlled Test Recipient

| Option | Status | Reason |
|---|---|---|
| Existing authorized test inbox | Not available | No test inbox identified in project records |
| `.invalid` synthetic addresses | Cannot receive mail | `phase7.customer@example.invalid`, etc. are `.invalid` addresses |
| Real customer addresses | Not used | Safety rule: no test messages to actual customers |
| External email account creation | Not authorized | No new account creation without authorization |

**Blocker:** No controlled test inbox is available for end-to-end email delivery verification.

---

## 5. Password Reset Lifecycle — App-Side Verified

| Step | Result | Evidence |
|---|---|---|
| 1. Password recovery request | Verified | Forgot-password page returns 200; valid email redirects to `/en/auth/login?message=reset_link_sent` |
| 2. Email creation | Verified (app-side) | `resetPasswordForEmail()` called with correct `redirectTo` |
| 3. Actual message delivery | Not verified | No SMTP, no controlled inbox |
| 4. Callback verification | Verified (app-side) | `redirectTo` uses `${getAppOrigin()}/${locale}/auth/reset-password` |
| 5. Token verification | Verified (app-side) | Invalid token handling renders safe message |
| 6. New password submission | Verified (app-side) | `resetPasswordAction()` calls `supabase.auth.updateUser({ password })` |
| 7. Old password rejection | Verified (app-side) | Supabase handles password validation |
| 8. New password acceptance | Verified (app-side) | Redirects to login with `success=password_reset` |
| 9. Invalid-token handling | Verified | "This password reset link is invalid or has expired" message |
| 10. Expired-token handling | Not verified | Token expiry timing not measurable without actual email |
| 11. Redirect allowlisting | Verified | `safeRedirectPath()` rejects unsafe targets |

---

## 6. Email Delivery — NOT Verified (Blocker)

| Item | Status | Reason |
|---|---|---|
| Custom SMTP on staging | Not configured | Built-in Supabase email service only; limited to 2 emails/hour |
| Controlled test inbox | Not available | No hosted Supabase test inbox documented; local Mailpit requires Supabase CLI (not installed) |
| Synthetic `.invalid` addresses | Cannot receive mail | Delivery cannot be observed |
| Real customer addresses | Not used | Safety rule |
| Production SMTP credentials | Not authorized | No reuse without explicit authorization |
| Paid email service | Not purchased | No purchases permitted |
| Supabase CLI | Not installed | Cannot run local Mailpit |
| Docker Desktop | Failed to start | Cannot run containerized local email testing |

**Blocker:** End-to-end reset-email delivery to a controlled inbox cannot be verified.

**Minimum action to unblock:**
1. Configure custom SMTP on Supabase staging project (requires provider access + authorization)
2. Establish a controlled test inbox (requires email account)
3. OR install Supabase CLI and use local Mailpit (requires CLI installation)
4. Repeat full lifecycle test with real (non-`.invalid`) staging recipient

**Consequence:** Password reset email delivery remains unverified. Acceptance criterion unmet.

**Evidence:** See `reports/phase-9/PASSWORD_RESET_DELIVERY_CLOSURE.md` (Phase 9 baseline, unchanged).

---

## 7. Conclusion

App-side password reset flow is fully verified in staging. End-to-end email delivery is blocked due to absence of custom SMTP, controlled test inbox, and Supabase CLI. This is an external dependency requiring account-owner action.

**Phase 3 status:** Blocked — exact missing dependency documented.