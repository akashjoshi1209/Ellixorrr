# Ellixorrr Phase 16.5 — Staging Password-Reset Delivery Investigation

Date: 2026-11-27  
Repository: `C:\Users\joshi\ellixorrr`  
Status: **UNVERIFIED — read-only investigation complete; controlled delivery test not performed**  
Production: **UNTOUCHED / NOT READY — NO-GO**  
Supervisor authorization: ChatGPT `response-021.md`  
Supporting decisions: `response-020.md`, `response-022.md`

## 1. Executive conclusion

The staging password-reset implementation and Supabase Auth configuration were inspected read-only. The application builds a locale-specific reset redirect, the staging Supabase project allowlists all three locale reset URLs, and the reset page can exchange PKCE/token-hash/implicit recovery material in the browser before accepting a new password.

**End-to-end email delivery remains UNVERIFIED.** No reset email was observed in an inbox, no recovery link was redeemed, and no password was changed. The earlier synthetic submit that reached `error=rate_limited` is preserved as the authoritative observed result; it was not retried or bypassed.

Production remains `NOT READY — NO-GO`. No production service, production Supabase project, SMTP setting, DNS/SSL/Cloudflare setting, environment value, plan, or customer data was changed.

## 2. Scope and safety boundary

Performed:

- Read-only source inspection of the forgot-password/reset-password flow.
- Read-only Supabase staging dashboard inspection through the Purple DP browser window using sidebar links and text-only UIA state.
- Read-only review of current official Supabase documentation.

Not performed:

- No hosted password-reset request was submitted in this workstream.
- No SMTP setting was enabled, disabled, saved, or tested.
- No email address, password, token, connection string, API key, or `.env.local` value was inspected, printed, copied, hashed, staged, or exposed.
- No staging database reset, migration, export, restore, or password change occurred.
- No customer message, purchase, plan upgrade, production access, or production deployment occurred.
- No rollback control was clicked.
- No direct address-bar navigation was used for Supabase settings; all navigation used sidebar links.

## 3. Local application flow evidence

### 3.1 Request initiation

`src/actions/auth.ts:182-217` defines `forgotPasswordAction`:

- Lines 185-192 validate the submitted email with `forgotPasswordSchema`.
- Lines 196-204 call `supabase.auth.resetPasswordForEmail(validated.data.email, { redirectTo: \`${getAppOrigin()}/${locale}/auth/reset-password\` })`.
- Lines 206-212 map failures through `mapAuthError(error)` into the allowlisted feedback code.
- Lines 214-216 redirect to a generic `reset_link_sent` success code on no error.

`src/lib/validations.ts:16-20` and `src/lib/validations.ts:80-84` require a valid email of at most 254 characters.

`src/lib/navigation.ts:122-143` defines `getAppOrigin()`:

1. `NEXT_PUBLIC_APP_URL` when set,
2. `http://localhost:3000` in development,
3. `https://ellixorrr.dpdns.org` as the production fallback.

No environment value was read or printed. The staging deployment is expected to supply the staging origin through configuration; this report does not claim to have verified that value from a secret-bearing file.

### 3.2 Rate-limit feedback mapping

`src/lib/feedback.ts:106-111` maps messages containing `rate limit` or `too many requests`, or an error with status `429`, to the allowlisted code `rate_limited`. This means `error=rate_limited` is a client-visible throttling outcome; it is not evidence that an email was delivered, and it is not evidence that the reset flow succeeded.

### 3.3 Recovery-link handling

`src/app/[locale]/auth/reset-password/page.tsx:24-33` reads only the *presence* of `code`, `token_hash`, or the `access_token`/`refresh_token` pair on the server; token values are not rendered into server HTML.

`page.tsx:44-60` checks for an existing recovery session with `supabase.auth.getUser()` and falls back to the recovery-link flow when token refresh cannot persist cookies during server rendering.

`page.tsx:71-93` shows the recovery-session component until a session exists, then renders the new-password form.

`src/app/[locale]/auth/reset-password/ResetPasswordSession.tsx:20-35` documents the supported recovery material and states that tokens are removed from the address bar and history after exchange.

`ResetPasswordSession.tsx:47-108` performs exactly one exchange (guarded by `startedRef`), supports:

- PKCE `code` via `exchangeCodeForSession(code)`,
- `token_hash` via `verifyOtp({ type: "recovery", token_hash })`,
- implicit `access_token`/`refresh_token` via `setSession(...)`,

then calls `window.location.replace(window.location.pathname)` to remove the recovery material and re-render the authenticated page.

`src/actions/auth.ts:219-252` validates the new password, calls `supabase.auth.updateUser({ password })`, maps errors, and on success redirects to `password_reset` on the login page. `src/lib/validations.ts:22-25` and `86-94` require 8–128 characters and matching confirmation fields.

## 4. Supabase staging dashboard evidence (Purple DP, read-only)

Identity verified in the browser before inspection:

- Project: `ellixorrr-staging`
- Project reference: `tlqyxrrcsnqqprfufcjy`
- Profile: `joshiakash1712-dev`

### 4.1 URL Configuration

Observed at `/auth/url-configuration`:

- Site URL: `https://ellixorrr-staging.onrender.com`
- Redirect URLs include:
  - `https://ellixorrr-staging.onrender.com`
  - `https://ellixorrr-staging.onrender.com/en/auth/reset-password`
  - `https://ellixorrr-staging.onrender.com/hi/auth/reset-password`
  - `https://ellixorrr-staging.onrender.com/mr/auth/reset-password`

This matches the locale-specific `redirectTo` built by `forgotPasswordAction`. No URL was added, removed, or saved.

### 4.2 Rate Limits

Observed at `/auth/rate-limits`:

- Rate limit for sending emails: **2 emails/h**.
- Minimum interval per user: **60** seconds.
- Sign-ups and sign-ins: **30** requests per configured window.

No value was changed. The earlier synthetic submit that reached `error=rate_limited` was not retried.

### 4.3 Email templates

Observed at `/auth/templates` and `/auth/templates/reset-password`:

- Dashboard notice: “Set up custom SMTP to edit templates.”
- Dashboard notice: “Emails will be sent using the default templates. Set up custom SMTP to edit their subject and body.”
- Reset password subject: `Reset your password`.
- Reset password body preview:
  - “We received a request to reset your password. Follow the link below to choose a new one.”
  - “Reset password”
  - “If you didn't request this, you can safely ignore this email.”

No template value was edited or saved.

### 4.4 SMTP settings

Observed at `/auth/smtp`:

- `Toggle SMTP` reported `selected=false` in the UIA state.
- No SMTP host, port, user, sender address, or password field was exposed.
- No credentials were displayed or recorded.

For this assessment, custom SMTP is treated as **not enabled**. The project is therefore using the built-in Supabase Auth email provider.

## 5. Official Supabase documentation findings

### 5.1 Rate limits

Source: <https://supabase.com/docs/guides/auth/rate-limits.md>

- Supabase Auth enforces rate limits on authentication endpoints; some are configurable in **Authentication > Rate Limits**.
- Emails sent by Supabase Auth: **2 emails per hour with the built-in email provider**; the limit is configurable with custom SMTP or a Send Email hook.
- `/auth/v1/recover` password reset requests: **60 seconds** per user before a new request is allowed.
- Sign-ups/sign-ins, including `/auth/v1/recover`: **30 requests per 5 minutes by IP**, with bursts up to 30.
- Exceeded limits return **429 Too Many Requests**.
- The documentation states that the Auth rate limits also apply to tests.

### 5.2 Built-in SMTP limitations

Source: <https://supabase.com/docs/guides/auth/auth-smtp.md>

- The built-in SMTP server is for exploring and testing, **not for production**.
- Unless custom SMTP is configured, Supabase Auth delivers only to pre-authorized project team addresses; other addresses fail with `Email address not authorized`.
- The built-in service limit is currently 2 messages per hour and can change over time.
- There is **no SLA guarantee** on message delivery or uptime for the default service.
- Once custom SMTP settings are saved, a low limit of **30 messages per hour** is imposed until adjusted.

### 5.3 Redirect URLs and template variables

Source: <https://supabase.com/docs/guides/auth/redirect-urls>

- The `redirectTo` URL must match the configured Redirect URLs allowlist.
- Site URL is the default redirect when no `redirectTo` is supplied and is critical for confirmations and password resets.
- Exact redirect paths are recommended for production over broad wildcards.

Source: <https://supabase.com/docs/guides/auth/auth-email-templates>

- `{{ .RedirectTo }}` contains the redirect URL passed to `resetPasswordForEmail`.
- The default recovery template subject is `Reset your password` and uses `{{ .ConfirmationURL }}`.
- Email prefetching by security scanners can consume `{{ .ConfirmationURL }}`, producing an invalid/expired token result for the user.

### 5.4 Password-reset behavior

Source: <https://supabase.com/docs/guides/auth/passwords>

- `resetPasswordForEmail()` does **not** reveal whether an account exists for an email address.
- When no user is associated with the address, Supabase Auth does not send an email but the method still returns without an error.
- Signup confirmation and password-reset flows require an SMTP server.
- The built-in service is best-effort at 2 emails/hour; custom SMTP is recommended for production.

Source: <https://supabase.com/docs/guides/auth/testing-auth-flows>

- Hosted built-in email sends only to organization team addresses; other addresses fail with `email_address_not_authorized`.
- Hosted built-in email sends 2 emails/hour across the project while Confirm email is on; the 429 error code is `over_email_send_rate_limit`.
- Local Supabase captures every email in Mailpit, with no email leaving the machine and no hourly email limit.
- No hosted test inbox equivalent was verified for this staging project.

## 6. Prior observed result — preserved

Phase 15 records at `reports/autonomous-session/SESSION_STATE.md:46` and `:74` state:

- The forgot-password UI rendered and a synthetic submit reached `error=rate_limited`.
- Reset-password without a token showed the invalid/expired state.
- End-to-end password-reset email delivery remained unverified.

The 2026-11-26 synthetic result is preserved exactly as `rate_limited`. It was not retried, and no attempt was made to exceed, reset, or bypass the hourly limit.

## 7. Verification matrix

| Check | Result | Basis |
|-------|--------|-------|
| Application request path exists | VERIFIED | `src/actions/auth.ts:182-217` |
| Locale-specific redirect construction | VERIFIED | `src/actions/auth.ts:196-204`; `src/lib/navigation.ts:122-143` |
| Staging redirect allowlist contains all three locale reset URLs | VERIFIED | Supabase staging UIA, `/auth/url-configuration` |
| Recovery material handling supports PKCE/token-hash/implicit flows | VERIFIED IN CODE | `ResetPasswordSession.tsx:47-108` |
| New-password action requires an authenticated recovery session and calls `updateUser` | VERIFIED IN CODE | `page.tsx:44-93`; `auth.ts:219-252` |
| Custom SMTP enabled | NO — built-in provider in use | `/auth/smtp`, `Toggle SMTP selected=false`; template notice |
| Email rate limit observed | 2 emails/h; 60s per-user minimum | `/auth/rate-limits` |
| API success proves delivery | NOT ACCEPTED | Official docs: no-user case returns no error; built-in SMTP best-effort |
| Email actually sent and received | UNVERIFIED | No inbox observation; no controlled recipient; no valid custom SMTP |
| Recovery link clicked and exchanged | UNVERIFIED | No recovery link was obtained |
| Password changed via recovery session | UNVERIFIED | No reset was executed in this workstream |
| Production readiness impact | BLOCKED / NO-GO | Delivery remains unverified; production untouched |

## 8. Why delivery cannot be claimed

A successful `resetPasswordForEmail()` call only means the Auth endpoint accepted the request. Official documentation explicitly says that no email is sent when the address has no associated user, while the method still returns without an error. With built-in SMTP, delivery is additionally restricted to pre-authorized team addresses, capped at 2 emails/hour, and provided without an SLA. The observed staging result was `error=rate_limited`, which is a throttling outcome mapped from 429/rate-limit signals; it cannot be converted into a delivery-success claim.

## 9. Conditions required for a controlled delivery test

A real delivery test should only proceed after explicit authorization and with all of the following:

1. A controlled, staging-only recipient that is either a pre-authorized member of the staging Supabase organization while built-in SMTP remains in use, or any controlled recipient only after valid custom SMTP is configured and verified.
2. Authoritative access to that recipient's inbox, limited to synthetic test mail.
3. A synthetic staging account whose password may be changed; no customer identity or customer mailbox.
4. Recorded request time, observed feedback code, message receipt time, link destination, redeem result, and final application state.
5. No retry designed to evade the 2/hour project limit or the 60-second per-user window.
6. Confirmation that no production project, production domain, production SMTP, or customer data is involved.

Until those conditions are satisfied, the correct status is `UNVERIFIED`.

## 10. Recommended supervisor disposition

Accept this Phase 16.5 report as a read-only configuration and code-path investigation. Preserve `rate_limited`. Keep production `NOT READY — NO-GO`. Request a separate explicit decision before any controlled email delivery test, SMTP change, or production-related email work.

## 11. Safety attestation

- Protected ChatGPT tab remained open; no tab switch, sign-out, account switch, or navigation away occurred during this workstream.
- Only the separate Supabase staging window was used for dashboard inspection.
- `Elixor` and `Ellic` were never opened.
- Golden DP remained limited to Render; Purple DP remained limited to Supabase.
- `.env.local` was never inspected, copied, hashed, staged, committed, printed, or exposed.
- No secret, connection string, password, token, or SMTP credential was displayed or stored.
- No report was committed or pushed; no `master`/`main` push, tag, reset, clean, stash, or force push occurred.
- No production change, purchase, DNS/SSL/Cloudflare/SMTP change, customer message, rollback, staging DB reset/migration/export, or password reset occurred.

## 12. Related files

- `reports/autonomous-session/CHATGPT_HANDOFFS/response-021.md`
- `reports/autonomous-session/CHATGPT_HANDOFFS/response-022.md`
- `reports/phase-16/STAGING_ROLLBACK_REHEARSAL.md`
- `reports/phase-16/MONITORING_AND_ALERTING.md`
- `reports/phase-16/STAGING_DATABASE_RECOVERY.md`
- `src/actions/auth.ts`
- `src/lib/navigation.ts`
- `src/lib/validations.ts`
- `src/lib/feedback.ts`
- `src/app/[locale]/auth/reset-password/page.tsx`
- `src/app/[locale]/auth/reset-password/ResetPasswordSession.tsx`
