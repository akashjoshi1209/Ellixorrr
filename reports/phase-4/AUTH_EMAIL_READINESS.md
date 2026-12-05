# Ellixorrr Phase 4 — Auth and Email Readiness

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Release basis:** `master` at `1c8ebf2`; Phase 1–4 work, including this document, remains uncommitted.  
**Status vocabulary (only these values are assigned below):** Verified locally; Verified in staging; Verified in production; Requires authorization; Requires credentials; Blocked; Not applicable.

This document separates **application behavior that is verified from source** from **external Supabase Auth / email configuration that is not**. No live project was contacted, no account was created, no email was sent, no setting was changed, and `.env.local` was not inspected or printed. No provider name, approved sender address, tracking ID, key, or other secret is invented or reproduced here. No row is assigned `Verified in staging` or `Verified in production`; no staging or production auth/email evidence exists.

---

## 1. Posture summary

| Area | Finding | Status |
| --- | --- | --- |
| Auth Server Actions and helper logic | Read and verified in `src/actions/auth.ts`, `src/lib/navigation.ts`, `src/lib/feedback.ts`, `src/lib/profiles.ts`, and the reset-session components. | Verified locally |
| Public env validation | `src/lib/supabase/env.ts` validates the two public Supabase values and throws a value-free error; browser, server, and proxy clients use it. | Verified locally |
| Repository email layer | No email helper, SMTP configuration, or email template exists in the repository; checking it is not applicable. | Not applicable |
| Auth Site URL, redirect allowlist, confirmation, recovery, cookies | External state unknown. | Requires authorization |
| SMTP provider, sender identity, templates, rate limits, link expiry | External state unknown; no provider or address is assumed. | Requires credentials |
| First admin and real customer/admin test accounts | Not provisioned by this work. | Requires authorization |
| Live signup / login / recovery / isolation workflows | Not exercised. | Requires authorization |
| Live email delivery evidence | None. | Blocked |

---

## 2. Source-verified behavior table

| Flow | Verified behavior (source) | Evidence | Status |
| --- | --- | --- | --- |
| Login | `supabase.auth.signInWithPassword({ email, password })` after Zod validation. Raw Supabase error is never echoed. Admin routes to `/{locale}/admin` first; customer routes to `/{locale}/dashboard`. A submitted `redirectTo` is honoured only if it passes `safeRedirectPath` and is role-compatible; otherwise role default wins. | `src/actions/auth.ts` `loginAction`, `src/lib/navigation.ts` | Verified locally |
| Login failure | Preserves only a trimmed email identifier, bounded to 254 characters, in the redirect query; the password is never carried into a URL. Failure uses allowlisted `invalid_credentials`. | `loginFailurePath`, `loginAction` | Verified locally |
| Registration | `supabase.auth.signUp` with `options.data.full_name` from validated input. Success redirects to localized login with allowlisted success code `registered`. | `registerAction` | Verified locally |
| Logout | `supabase.auth.signOut()` then redirect to localized home. | `logoutAction` | Verified locally |
| Forgot password | `supabase.auth.resetPasswordForEmail` with `redirectTo` built as `getAppOrigin()` + `/` + locale + `/auth/reset-password`. Success always redirects to allowlisted `reset_link_sent` (no account-existence disclosure). | `forgotPasswordAction` | Verified locally |
| Password update | `supabase.auth.updateUser({ password })` after validated password + confirmation. Success redirects to allowlisted `password_reset`. | `resetPasswordAction` | Verified locally |
| Reset origin | `getAppOrigin()` prefers `NEXT_PUBLIC_APP_URL` (trailing slash stripped); otherwise `http://localhost:3000` in development and `https://ellixorrr.dpdns.org` in production. It **never** falls back to the Supabase URL. | `src/lib/navigation.ts` `getAppOrigin` | Verified locally |
| Recovery landing | Localized `/{locale}/auth/reset-password` for `en`, `hi`, `mr`. The server reads only the **presence** of recovery material; token values are never rendered into server HTML. | `reset-password/page.tsx` | Verified locally |
| Recovery session | Browser client handles PKCE `code` via `exchangeCodeForSession`, `token_hash` via `verifyOtp({ type: "recovery" })`, and implicit `access_token` + `refresh_token` via `setSession`. A strict-mode guard prevents double redemption of a PKCE code. | `ResetPasswordSession.tsx` | Verified locally |
| Token hygiene | After a successful exchange, `window.location.replace(window.location.pathname)` strips recovery material from the address bar and history. Cookies are the only session store; no localStorage token storage. | `ResetPasswordSession.tsx`, `src/lib/supabase/client.ts` | Verified locally |
| Redirect validation | `safeRedirectPath` rejects non-strings, empty/oversized values, control characters/space/backslash, absolute URLs, protocol-relative `//`, query/fragment, percent-encoding, `.`/`..` segments, non-locale paths, and auth routes. | `src/lib/navigation.ts` | Verified locally |
| Feedback safety | Only allowlisted codes travel in URLs; unknown codes render nothing. Supabase errors are mapped to a fixed set; 429 maps to `rate_limited`. | `src/lib/feedback.ts` | Verified locally |
| Roles and gates | Exactly `customer` and `admin`. `requireAdmin` / `requireCustomer` derive role from `getCurrentProfile()` of the verified session; no client-supplied role is accepted. `updateProfileAction` omits `role` entirely. | `src/lib/profiles.ts`, `src/actions/auth.ts` | Verified locally |
| Cookie/session refresh | The proxy refreshes Supabase auth cookies and keeps `/auth/reset-password` reachable for signed-in users; Server Components cannot write cookies, so best-effort writes there are swallowed. | `src/proxy.ts`, `src/lib/supabase/proxy.ts`, `src/lib/supabase/server.ts` | Verified locally |
| Environment contract | `.env.example` has empty placeholders only for the six documented variables. `src/lib/supabase/env.ts` validates `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; `SUPABASE_SERVICE_ROLE_KEY` is unused in `src/`. | `.env.example`, `env.ts`, repository search | Verified locally |
| Local verification record | Phase 4 release audit records `npx vitest run`: 10 files, 85 tests passed (previously 9 files / 76 tests) after the env-validation change; 44/44 pages built. Not re-executed for this document. | `reports/phase-4/RELEASE_AUDIT.md` §4 | Verified locally |

**Correction to earlier prose:** some earlier notes described `getAppOrigin()` as falling back to the "request origin". The source does **not** do that: it uses `NEXT_PUBLIC_APP_URL`, then the development/production defaults stated above. The table follows the source.

---

## 3. Exact external configuration checklist

No value below is supplied by this document. The operator must supply the final origin and all provider/account details; do not reuse or infer values from this repository.

| # | Setting / action | Required configuration | Status |
| --- | --- | --- | --- |
| 1 | Supabase Auth **Site URL** | Set to the final application origin chosen by the operator (the app origin used by `NEXT_PUBLIC_APP_URL`). Do not point it at the Supabase URL. Confirm the target environment first. | Requires credentials |
| 2 | **Redirect allowlist — password reset** | Allowlist the exact `redirectTo` targets produced by `forgotPasswordAction` for every locale: `<APP_ORIGIN>/en/auth/reset-password`, `<APP_ORIGIN>/hi/auth/reset-password`, `<APP_ORIGIN>/mr/auth/reset-password`. These are absolute app URLs; the locale segment is preserved. | Requires authorization |
| 3 | **Redirect allowlist — confirmation and post-login** | Ensure allowlisted destinations exist for the localized login page and the localized post-login paths `dashboard` and `admin` for `en`, `hi`, `mr`, because confirmation defaults and `redirectTo` values can target those paths. The current code passes no `emailRedirectTo` on signup, so the live confirmation landing page is governed by Supabase Auth settings, not by this repository. | Requires authorization |
| 4 | **Email confirmation** | Decide enabled/disabled for signup. If enabled, confirm the confirmation email lands on an allowlisted localized page and that `loginAction` reports `email_not_confirmed` when appropriate. `registerAction` always redirects to login with `registered` regardless. | Requires authorization |
| 5 | **Password recovery** | Enable/confirm recovery email behavior and link format (PKCE `code`, `token_hash`, or implicit tokens) so the browser exchange in `ResetPasswordSession.tsx` can establish a recovery session. | Requires authorization |
| 6 | **Cookie domain / SameSite / Secure** | Confirm Supabase auth cookies are scoped to the deployed app origin and work with the proxy refresh path. Cross-subdomain behavior must be verified if the final origin is a subdomain. | Requires authorization |
| 7 | **SMTP provider** | Configure the live provider and its credentials in Supabase Auth; no provider is named or assumed by this repository, and no default/low-volume delivery is relied upon. | Requires credentials |
| 8 | **Sender identity** | Supply and verify the approved sender address/domain. It is not present in the repository and is intentionally not invented here. | Requires credentials |
| 9 | **Email templates** | Configure confirmation and recovery templates in Supabase Auth so links use allowlisted app URLs (and `{{ .RedirectTo }}` where applicable). No template files exist in this repository. | Requires authorization |
| 10 | **Rate limits and link expiry** | Confirm signup/reset/OTP rate limits and recovery-link expiry in live Auth settings. The app maps 429 to `rate_limited`; it does not configure limits itself. | Requires authorization |
| 11 | **First admin** | Provision one admin via a trusted path after `003` is applied (SQL Editor/table-owner session or service-role context). Application code contains no role-assignment path, and `003` contains the trusted-context branch that permits this. | Requires authorization |
| 12 | **Test accounts** | Provide real, authorized customer and admin accounts plus a separate authorized address for signup/recovery tests. Do not use live customer data. | Requires credentials |
| 13 | **Build-time environment** | Set `NEXT_PUBLIC_APP_URL` for the target origin in the deployed build; also set the two public Supabase values. Next.js inlines `NEXT_PUBLIC_*` at build time, so the build must be produced with the target environment. Never place the service-role key in a `NEXT_PUBLIC_*` variable. | Requires credentials |

---

## 4. Safe live test matrix

Run only in an environment the operator controls, with authorized addresses. Record outcomes externally; do not back-fill live results into this document.

| # | Scenario | Identity / input | Expected observable result | Status |
| --- | --- | --- | --- | --- |
| 1 | Signup | New authorized email + password + full name | `registerAction` redirects to localized login with `registered`; `handle_new_user()` creates exactly one profile with `role = 'customer'` (after `003` is applied and verified). | Requires authorization |
| 2 | Confirmation | Per live confirmation setting | Confirmation link lands on an allowlisted localized page; the account can then log in. If confirmation is disabled, record that explicitly. | Requires authorization |
| 3 | Customer login | Authorized customer account | Redirect to `/{locale}/dashboard`; no admin route reachable. | Requires authorization |
| 4 | Admin login | Authorized admin account | Redirect to `/{locale}/admin` even when a customer `redirectTo` was supplied. | Requires authorization |
| 5 | Safe `redirectTo` | Same-site, locale-prefixed, non-auth target | Honoured when role-compatible; off-site/protocol-relative/traversal/auth targets are rejected. | Requires authorization |
| 6 | Logout | Signed-in customer and admin | Session cleared, redirect to localized home; protected routes subsequently return to login with `redirectTo`. | Requires authorization |
| 7 | Forgot password — existing account | Authorized account address | Redirect shows `reset_link_sent`; email delivered through the configured provider. | Requires credentials |
| 8 | Forgot password — unknown address | Unregistered address | Same `reset_link_sent` result; no account-existence disclosure. | Requires authorization |
| 9 | Password reset — all locales | Links for `en`, `hi`, `mr` | Recovery session established from `code`/`token_hash`/implicit tokens; recovery material removed from address bar; new password accepted; `password_reset` code shown. | Requires authorization |
| 10 | Invalid / expired link | Malformed or expired recovery material | Invalid-link message with a "request new link" path; no session established. | Requires authorization |
| 11 | Role redirect enforcement | Admin on customer paths, customer on admin paths | `requireAdmin` / `requireCustomer` redirect to the correct role home; no cross-role access. | Requires authorization |
| 12 | Owner isolation | Two real customer accounts, one admin | Customer A cannot read customer B's projects/enquiries; admin can read all; enquiry inserts accept anonymous with `customer_id = null` or signed-in with own id only. | Requires authorization |
| 13 | Rate limiting | Repeated failed logins and reset requests | `rate_limited` appears where the live provider returns 429; no raw error text leaks into URLs. | Requires credentials |

**Non-destructive testing rule:** use rollback-only or throwaway fixtures for database assertions, authorized test accounts for auth flows, and never run destructive SQL or modify production customer data as part of this matrix.

---

## 5. Blocker classification

| Blocker | Classification | Boundary |
| --- | --- | --- |
| Repository email layer / SMTP / templates | Not applicable | No such layer exists; verification target is live Supabase Auth configuration. |
| Auth Site URL and localized redirect allowlist | Requires authorization | Must be set by an operator with project access. |
| Confirmation, recovery, cookie settings, rate limits, link expiry | Requires authorization | Live Auth settings are unknown and were not read. |
| SMTP provider, sender identity, template content, deliverability | Requires credentials | No provider or address is supplied by the repository. |
| First-admin provisioning | Requires authorization | Trusted path only; no application role-assignment code exists. |
| Real customer/admin test accounts | Requires credentials | Must be supplied and authorized by the operator. |
| Live signup/login/reset/isolation test results | Requires authorization | Matrix in section 4 was not executed. |
| Live email delivery evidence | Blocked | No email was sent and no inbox was accessed. |
| Staging/production verification of any row above | Not applicable | No staging or production evidence is available for this document. |
| Source-level behavior, env validation, local test record | Verified locally | Verifiable from the repository alone; not a substitute for live proof. |
| Supabase project identity / applied migration history | Requires credentials | Covered in `SUPABASE_READINESS.md`; unresolved here as well. |

---

## 6. Non-claims and handoff

- No statement here asserts that emails are delivered, that a redirect allowlist is configured, or that any live auth workflow succeeds.
- No provider names, sender addresses, approved domains, tracking IDs, keys, or other credential values are supplied or guessed.
- No account, email, setting, or live system was created or changed.
- All `Requires authorization`, `Requires credentials`, and `Blocked` rows remain open until an authorized operator executes section 3 and section 4 and attaches their own evidence to the launch record.
