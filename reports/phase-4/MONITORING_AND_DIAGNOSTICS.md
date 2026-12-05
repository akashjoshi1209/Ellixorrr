# Ellixorrr — Monitoring and Diagnostics Inventory (Phase 4)

Date: 2026-11-25
Repository: `C:\Users\joshi\ellixorrr`
Release basis: `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` (`chore: add request-scoped Supabase transport diagnostics`) with uncommitted Phase 1–4 work
Scope: Source-level diagnostics inventory and explicit gaps. No monitoring provider, alert, dashboard, or live setting was created or changed.

**Status vocabulary:** Verified locally · Verified in staging · Verified in production · Requires authorization · Requires credentials · Blocked · Not applicable.

Incident handoff: `INCIDENT_RESPONSE_AND_RECOVERY.md` at repository root (use §0 shared rules and the scenario matching the symptom).

---

## 1. Summary

Ellixorrr has **privacy-safe, source-level diagnostics** for redirect validation, user feedback codes, and enquiry inserts (the latter added at HEAD `1c8ebf2`). It has **no health/readiness/liveness route, no application error boundary, no instrumentation/Web Vitals hook, no monitoring provider, no alert routing, no WAF/rate-limit evidence, and no backup/restore proof**. Diagnostics are local/log-side only; alerting and observability are operator responsibilities that remain unconfigured.

Status: existing diagnostics **Verified locally**; monitoring/alerting/backup **Blocked** / **Requires authorization**.

---

## 2. Current diagnostics inventory (source-verified)

### 2.1 Safe redirect diagnostics

- `src/lib/navigation.ts` — `safeRedirectPath()` validates untrusted redirect targets (`?redirectTo=`). It rejects non-strings, empty/oversized values (>512 chars), control characters/space/backslash, non-`/` and `//` protocol-relative targets, query strings and fragments, percent-encoding, `.`/`..` traversal segments, non-locale first segments, doubled slashes, and auth-route targets. It returns only a locale-prefixed path inside this app, or `null`.
- `getAppOrigin()` resolves the redirect origin from `NEXT_PUBLIC_APP_URL` (dev fallback `http://localhost:3000`, production fallback `https://ellixorrr.dpdns.org`) and **never** from Supabase.
- `src/proxy.ts` builds localized auth/dashboard redirects from these helpers; `copyCookies()` preserves refreshed cookies across redirects.
- Source-verified; no live redirect-attack test performed. Status: **Verified locally**.

### 2.2 Allowlisted feedback codes / transport probe

- `src/lib/feedback.ts` declares fixed `ERROR_CODES` and `SUCCESS_CODES` allowlists (e.g. `invalid_credentials`, `email_not_confirmed`, `enquiry_failed`, `rate_limited`; `registered`, `enquiry_submitted`, …). Unknown input is discarded — `getErrorMessage()` / `getSuccessMessage()` resolve only allowlisted codes, so a crafted query string cannot render attacker-controlled text. `mapAuthErrorToCode()` maps Supabase auth errors to a stable code without exposing raw text.
- `src/lib/supabase/enquiry-diagnostics.ts` (HEAD commit `1c8ebf2`):
  - `createEnquiryFetchProbe()` wraps `fetch` per request, recording a single allowlisted transport category from `code`/`name` plus up to three `cause` levels; it never returns arbitrary strings. Categories include `ENOTFOUND`, `EAI_AGAIN`, `ECONNRESET`, `ECONNREFUSED`, `ETIMEDOUT`, `UND_ERR_*`, `CERT_HAS_EXPIRED`, `TimeoutError`, `AbortError`, normalized to `other`/`none`.
  - `logEnquiryInsertError()` emits only `[CONTACT_ENQUIRY_INSERT_FAILED]` with a regex-validated uppercase code (≤12 chars, else `unknown`), a bounded integer status (0–599, else `null`), and an allowlisted transport category. Raw errors, messages, stacks, URLs, headers, credentials, and submitted values are never inspected for logging.
- Used in `src/actions/auth.ts`: the probe is attached to the enquiries `insert` call and, on error, only the allowlisted triple is logged before returning `enquiry_failed`.
- Status: **Verified locally**; coverage via `npx vitest run` (10 files / 85 tests) **Verified locally**.

### 2.3 Request-scoped Supabase diagnostics from HEAD commit

- HEAD `1c8ebf2` introduced the request-scoped transport classification described in §2.2. Each enquiry owns its own probe state, so concurrent requests cannot share a classification.
- Supabase clients validate public env values via `src/lib/supabase/env.ts` with a clear, **value-free** error; the service-role key is deliberately not read by the application.
- No live Supabase project identity, RLS state, or diagnostic stream was inspected. Status of source: **Verified locally**; live behavior **Requires authorization** / **Requires credentials**.

### 2.4 What is observable today

| Signal | Source | Consumer today | Status |
|---|---|---|---|
| Safe redirect rejection | `safeRedirectPath()` returns `null` | Caller falls back to safe destination; no metric emitted | Verified locally |
| Feedback code in URL | `src/lib/feedback.ts` | Localized message from dictionary | Verified locally |
| Enquiry insert failure | `console.error` allowlisted triple | Server log only; no aggregation or alert | Verified locally |
| Supabase env misconfiguration | Value-free thrown error | Build/runtime log; no alert | Verified locally |

---

## 3. Explicit gaps

| Gap | Evidence | Status |
|---|---|---|
| No health/readiness/liveness route | No `route.ts`/health file in `src/app` | Verified locally (gap) |
| No `error.tsx` / `global-error.tsx` | No files in `src/app` tree | Verified locally (gap) |
| No `instrumentation.ts` | No file in `src/` | Verified locally (gap) |
| No Web Vitals hook / RUM | No reporting hook | Verified locally (gap) |
| No monitoring provider | No Sentry/Datadog/etc. dependency or config | Verified locally (gap) |
| No alert routing / on-call | No owner, channel, or escalation address configured | Blocked / Requires authorization |
| No WAF / rate-limit evidence | `cf-cache-status: DYNAMIC` observed; no WAF/rate-limit config in repo | Blocked / Requires authorization |
| No backup / restore proof | No schedule, retention, restore test, or RTO/RPO in repo | Blocked / Requires authorization |
| No field CWV / Lighthouse | Not run | Blocked |

These gaps are also recorded in `RELEASE_AUDIT.md` §9 and §11. They must not be upgraded to "verified" by local passing tests.

---

## 4. Minimum monitoring / alert matrix an operator must configure

Nothing below exists today. An authorized operator with platform credentials must define and configure it.

| Signal | Suggested source | Alert condition | Routing owner (confirm before launch) |
|---|---|---|---|
| Availability of `/en`, `/hi`, `/mr` | External uptime probe / platform health | Non-200 or timeout | `[authorized hosting owner]` |
| 5xx rate on public + portal routes | Platform/CDN logs or APM | Sustained 5xx above threshold | `[authorized application owner]` |
| `CONTACT_ENQUIRY_INSERT_FAILED` count | Aggregated server logs | Any spike beyond baseline | `[authorized application owner]` |
| Supabase project paused / quota | Supabase dashboard alerts | Pause or quota threshold | `[authorized Supabase owner]` |
| Auth failure spike (allowlisted codes) | Aggregated feedback codes | Unusual `invalid_credentials` / `reset_failed` volume | `[authorized application owner]` |
| TLS certificate expiry / DNS change | CDN/DNS provider | Certificate nearing expiry or record drift | `[authorized hosting owner]` |
| Deployment regression | Deploy history + smoke check | New revision fails smoke after deploy | `[authorized application owner]` |
| Backup success / restore test | Hosting + Supabase owner | Missed backup or failed restore test | `[authorized Supabase owner]` |

Requirements for the matrix:

1. Define thresholds, evaluation windows, and suppression rules before enabling alerts (avoid noisy alerts that train operators to ignore them).
2. Record a named owner and delivery channel per alert; do not invent names or addresses — replace only bracketed fields with owner-confirmed values.
3. Add a health/readiness endpoint and application error boundary so alerts have reliable signals; both are currently absent.
4. After any incident, adjust the matrix as directed by `INCIDENT_RESPONSE_AND_RECOVERY.md` §10.

Status: **Requires authorization** / **Requires credentials** / **Blocked** (no provider exists).

---

## 5. Privacy rules for logs and alerts

These rules follow the existing source design and must be preserved when monitoring is added:

- Log **only** allowlisted codes, bounded status values, and allowlisted transport categories. Do **not** log raw errors, stacks, messages, submitted form values, emails, phone numbers, or tokens.
- Do **not** paste Supabase/auth errors verbatim into tickets, chat, screenshots, dashboards, or alerts if they may contain personal data (`INCIDENT_RESPONSE_AND_RECOVERY.md` §0.5).
- Do **not** use the service-role key in browser code, client components, CI logs, or shared documents.
- Preserve evidence (timestamp, route, method, status, request id, deployment id) without copying customer data.
- Keep dashboards and alert payloads free of credentials and personal identifiers; aggregate counts rather than raw records.
- If customer data may be exposed, stop broad access, preserve logs, and escalate to the authorized data owner (`INCIDENT_RESPONSE_AND_RECOVERY.md` §0.7).

Status: privacy-safe source behavior **Verified locally**; enforcement in external monitoring tools **Requires authorization**.

---

## 6. Incident handoff

When a diagnostic signal fires or a user reports a problem:

1. Open `INCIDENT_RESPONSE_AND_RECOVERY.md` and apply §0 shared rules (preserve evidence, narrow containment, no manual data edits, privacy).
2. Match the symptom to the scenario: §1 application unavailable, §2 database connection, §3 authentication, §4 contact form, §5 customer data access, §6 unauthorized access/privilege escalation, §7 deployment regression, §8 domain/SSL, §9 backup restoration.
3. Use the allowlisted diagnostics in §2 here as the safe evidence source; never substitute raw error text.
4. Escalate per §10 and close only when verification steps pass and the root cause is recorded without secrets or personal data.

Status of handoff document: prepared from source evidence; live platform, Supabase, DNS, SMTP, monitoring, and backup procedures still require authorized verification (**Requires authorization** / **Requires credentials**).

---

## 7. Status summary

| Area | Status |
|---|---|
| Safe redirect / feedback codes / enquiry transport diagnostics (source) | Verified locally |
| Request-scoped HEAD `1c8ebf2` diagnostics | Verified locally |
| Local test/build gates covering diagnostics | Verified locally |
| Health route, error boundaries, instrumentation, Web Vitals, monitoring provider, alerts, WAF/rate-limit, backups | Blocked |
| Monitoring/alert matrix configuration | Requires authorization |
| Privacy enforcement in external tools | Requires authorization |
| Incident handoff | Requires authorization / Requires credentials |
