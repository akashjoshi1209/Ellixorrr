# Ellixorrr Phase 6 — Staging Setup Runbook (prepared, not executed)

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Document type:** owner-operated setup procedure. No step in this runbook was executed by this audit lane.  
**Evidence boundary:** repository reads, same-day read-only reports, and local read-only commands only. No staging service, staging URL, staging Supabase project, credential, account, email, DNS record, certificate, deployment, migration, or database row was created or verified.

**Status values used in this report:** `Verified`, `Partially verified`, `Unverified`, `Requires credentials`, `Requires authorization`, `Blocked`.

---

## 0. Definitive current statement

| Statement | Value | Status |
| --- | --- | --- |
| Staging service created by this lane | **None.** | Verified |
| Staging service identified from the repository | **None.** | Blocked |
| Staging origin verified | **None.** The literal placeholder `<STAGING_ORIGIN>` is used everywhere below; no value was invented. | Blocked |
| Staging Supabase project verified | **None.** The placeholder `<STAGING_SUPABASE_PROJECT_REF>` is used; no project reference was invented. | Blocked |
| Staging credentials supplied or inspected | **None.** `.env.local` was not inspected or printed. | Requires credentials |
| Staging acceptance tests executed | **None.** The 43 prepared items in `reports/phase-6/STAGING_ACCEPTANCE_REPORT.md` remain unexecuted. | Blocked |
| Local production build treated as staging | **No.** A local build is compilation/local behavior evidence only. | Verified |

> **Do not onboard a real customer and do not deploy to production from local evidence.** Staging must be established and verified by an authorized owner through the provider's own external procedures.

---

## 1. Placeholder register

Replace these placeholders only with values confirmed by the authorized owner through the provider's secure interface. Never paste values into this repository, a ticket, a chat message, a screenshot, or a report.

| Placeholder | Meaning | Owner must confirm |
| --- | --- | --- |
| `<STAGING_ORIGIN>` | Full HTTPS origin of the staging deployment, e.g. a scheme+host placeholder only. No production hostname is assumed. | That it is isolated from the production origin and not indexed. |
| `<STAGING_HOST>` | Hostname or platform endpoint for the staging app service. | Platform ownership and that it is not the production service. |
| `<STAGING_SUPABASE_PROJECT_REF>` | Project reference of a dedicated staging Supabase project. | Staging vs production environment; no production project reuse. |
| `<STAGING_PLATFORM_SERVICE>` | Authorized platform service/project that serves `<STAGING_ORIGIN>`. | Account, service, and permitted deploy procedure. |
| `<RELEASE_ARCHIVE_SHA256>` | SHA-256 of the captured working-tree archive. | The exact uncommitted release candidate, including the five untracked runtime files. |
| `[authorized platform owner]` | Named human or role approved by the business owner. No name is invented here. | Authority to create/deploy/roll back staging. |
| `[authorized Supabase owner]` | Named human or role with staging project access. | Authority to verify project ref, migrations, policies, and auth settings. |
| `[authorized email owner]` | Named human or role controlling the staging SMTP sink/provider. | Authority to configure non-production delivery without real recipients. |

No production project reference, production service identifier, real account, real email recipient, analytics ID, key, token, or secret appears in this runbook.

---

## 2. Non-negotiable data and access rules

1. Use **synthetic data only**: `customer-a@example.test`, `customer-b@example.test`, `admin@example.test`, and synthetic enquiries whose content has no customer information.
2. Use a **non-production Supabase project** dedicated to staging. Do not copy production rows into staging. Do not restore a production database into staging unless the owner has a documented, approved sanitization procedure; none exists in this repository.
3. Do **not** use a production service-role key anywhere. `SUPABASE_SERVICE_ROLE_KEY` is declared in `.env.example`, unused in `src/`, and must remain server-side/owner-managed. Never place it in a `NEXT_PUBLIC_*` variable, browser bundle, CI log, report, or staging config visible to application code.
4. Do **not** send email to real customers or staff. Configure staging SMTP to a controlled non-production sink or sandbox with synthetic addresses only.
5. Do **not** request search-console submission, request indexing, or allow public crawl of staging. Use platform-level access control; if a source-level `noindex` change is needed, it requires separate owner authorization. Do not submit the staging sitemap.
6. Do **not** change production DNS, production SSL, production canonical origin, production secrets, production accounts, or production data.
7. Do **not** invite or onboard a real customer until every staging sign-off gate in §9 passes.

---

## 3. Exact external actions required of owners

The audit lane performed none of the following. Each item is an owner action performed through the provider's normal interface.

### 3.1 Authorized platform owner

| # | External action | Evidence owner must capture | Status |
| ---: | --- | --- | --- |
| P-01 | Confirm the authorized account and `<STAGING_PLATFORM_SERVICE>` are distinct from production. | Redacted account/service inventory and owner confirmation. | Requires authorization |
| P-02 | Create or identify an isolated staging host `<STAGING_HOST>` and HTTPS origin `<STAGING_ORIGIN>`. | Origin string, platform screenshot/settings export with secrets redacted. | Requires authorization |
| P-03 | Configure platform-level access control so staging is not publicly indexable. | Access-control setting and a read-only check that crawlers cannot index. | Requires authorization |
| P-04 | Confirm a platform rollback mechanism and a known prior staging revision before deploying. | Documented rollback path and prior revision/build identifier. | Requires authorization |
| P-05 | Deploy the captured release archive to staging using the platform's own procedure. Do not push to production. | Deploy log, `<RELEASE_ARCHIVE_SHA256>`, build identifier, timestamp. | Requires authorization |
| P-06 | Set staging build-time environment values via the provider's secret/config interface; never print them. | Redacted binding inventory showing names and staging targets only. | Requires credentials |
| P-07 | Trigger a fresh staging build so `NEXT_PUBLIC_*` values are inlined for `<STAGING_ORIGIN>`. | Build log with redacted values, build ID, origin. | Requires credentials |
| P-08 | Rehearse rollback on staging to the known prior revision, then redeploy the intended release. | Before/after revision IDs, rollback log, owner record. | Requires authorization |
| P-09 | Configure health checks, alert routing, sanitized logs, and retention. Never log raw errors, emails, tokens, or customer values. | Probe config, alert rule, sanitized log excerpt, named owner acknowledgement. | Requires authorization |

### 3.2 Authorized Supabase owner

| # | External action | Evidence owner must capture | Status |
| ---: | --- | --- | --- |
| S-01 | Create or identify a dedicated staging Supabase project and record `<STAGING_SUPABASE_PROJECT_REF>`; confirm it is not production. | Redacted project identifier and environment confirmation. | Requires credentials |
| S-02 | Read applied migration history read-only. Confirm compatibility with `001` plus authoritative `003` and no conflicting `002` after `003`. | Migration history listing. | Requires credentials |
| S-03 | Run `supabase/tests/003_security_hardening.test.sql` before applying `003`, expecting the documented vulnerable baseline signals. | Full sanitized output; confirm the transaction rolls back. | Requires credentials |
| S-04 | Apply `supabase/migrations/003_security_hardening.sql` in full, once, as one transaction, as the table owner. Never apply `002` after `003`. | Apply log, transaction boundaries, owner confirmation. | Requires authorization |
| S-05 | Rerun the rollback-only suite and confirm exactly 30 `PASS` assertions. | Full `PASS` output and rollback confirmation. | Requires credentials |
| S-06 | Run the read-only RLS, policy, grants, function, trigger, ownership, `search_path`, and role-constraint checks in `SUPABASE_ACCESS_AND_STAGING_RUNBOOK.md`. | Query outputs with no live customer data. | Requires credentials |
| S-07 | Configure staging Auth Site URL, redirect allowlist, confirmation/recovery behavior, cookies, and localized reset paths under `<STAGING_ORIGIN>`. | Redacted settings export and callback outcomes. | Requires credentials |
| S-08 | Provision synthetic customer A, customer B, and admin accounts. Do not promote or impersonate any real account. | Synthetic identifiers only, role values, audit timestamp. | Requires authorization |
| S-09 | Record backup scope, retention, restore owner, and perform one restore rehearsal into a disposable staging target. | Backup settings, restore log, before/after counts. | Requires authorization |

### 3.3 Authorized email owner

| # | External action | Evidence owner must capture | Status |
| --- | --- | --- | --- |
| E-01 | Configure staging SMTP to a non-production sink or sandbox. | Redacted provider setting; no real recipient list. | Requires credentials |
| E-02 | Approve staging-only sender identity and templates. | Template names/settings with no production branding claims invented. | Requires authorization |
| E-03 | Receive and verify confirmation and recovery messages for the synthetic accounts only. | Message receipt metadata, link expiry setting, outcome; never full message bodies with personal data. | Requires credentials |

---

## 4. Staging setup sequence

### Step 1 — Capture the exact release candidate

Owner action. Use the complete working tree, include the five untracked runtime files, and exclude `.env.local`, caches, browser profiles, cookies, key files, and generated build output. Record `<RELEASE_ARCHIVE_SHA256>`, file count, timestamp, and base HEAD. The verified pre-Phase-6 backup is a recovery baseline, not the release ID for new Phase 6 documentation.

**Do not** rely on `git archive` of HEAD or a fresh clone: both omit `src/lib/services.ts`, `src/lib/portal-labels.ts`, `src/lib/supabase/env.ts`, `src/components/portals/PortalChrome.tsx`, and `src/components/ui/AuthShell.tsx`.

Status: `Requires authorization`.

### Step 2 — Establish the isolated staging origin

Owner provisions `<STAGING_HOST>` and `<STAGING_ORIGIN>` through P-01 to P-03. Verify HTTPS, a non-indexable stance, and separation from the production origin. Do not alter production DNS, SSL, or canonical settings.

Status: `Requires authorization`.

### Step 3 — Establish the isolated staging database

Owner completes S-01 to S-06. Verify `<STAGING_SUPABASE_PROJECT_REF>` before any SQL, migration, or account action. The authoritative source order is `001_initial_schema.sql`, then `003_security_hardening.sql`; historical `002_security_hardening.sql` must not be applied after `003`.

Status: `Requires credentials`.

### Step 4 — Configure environment values without disclosure

Owner completes P-06 and P-07 using only staging values. Variable names are defined in `.env.example`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server/owner-only, unused by `src/`)
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GTM_ID` (leave unset unless a real, authorized staging container exists; no placeholder ID)

`NEXT_PUBLIC_*` values are inlined at build time, so the staging build must be produced after values are set. Never reuse a production build for staging or a staging build for production.

Status: `Requires credentials`.

### Step 5 — Configure non-production auth and email

Owner completes S-07 and E-01 to E-03. Required callback patterns are:

- `<STAGING_ORIGIN>/en/auth/reset-password`
- `<STAGING_ORIGIN>/hi/auth/reset-password`
- `<STAGING_ORIGIN>/mr/auth/reset-password`

Use only synthetic identities. No real message recipient, production sender, or production domain setting may be introduced.

Status: `Requires credentials`.

### Step 6 — Deploy and smoke-check staging

Owner completes P-05. Then check only the deployed staging origin:

| Check | Expected result | Evidence | Status |
| --- | --- | --- | --- |
| `<STAGING_ORIGIN>/` | Redirects to `/en` if the deployed source policy matches the repository. | Status chain, timestamp. | Unverified |
| `/en`, `/hi`, `/mr` | `200`, one `H1`, correct `htmlLang`, no horizontal overflow. | Screenshots, status codes. | Unverified |
| `/robots.txt`, `/sitemap.xml` | Staging is not indexable; public-route policy matches the approved staging configuration. | Response bodies, platform access-control evidence. | Unverified |
| Anonymous `/{locale}/dashboard` and `/{locale}/admin` | Redirect to localized login with safe internal `redirectTo`. | Redirect chain, no secrets. | Unverified |
| Public assets | `200` with correct MIME types; no mixed content. | Network log. | Unverified |

No item above is marked verified in this document because no staging origin exists.

### Step 7 — Execute the prepared acceptance matrix

Owner executes A-01 to A-43 from `reports/phase-6/STAGING_ACCEPTANCE_REPORT.md` against `<STAGING_ORIGIN>` and `<STAGING_SUPABASE_PROJECT_REF>`. Attach evidence per row. Do not accept a row on a local build, a synthetic unit test, or a source read.

Status: `Blocked`.

### Step 8 — Prove rollback

Owner completes P-04 and P-08. Rollback is not a verified capability until it succeeds on staging against a known prior revision and the evidence is recorded.

Status: `Blocked`.

---

## 5. Synthetic lifecycle drill — required staging evidence

Use only the synthetic accounts from §2. The drill must exercise real persistence and real RLS in the staging project.

| Phase | Synthetic action | Expected staging outcome | Evidence |
| --- | --- | --- | --- |
| Enquiry | Submit an empty form, then a synthetic enquiry with `service_type = Websites` and `customer-a@example.test`. | Empty submit writes nothing; valid submit stores `status = new`, `customer_id` null or caller-owned, allowlisted feedback. | Feedback text, staging row ID, timestamp. |
| Customer A | Register/confirm/login; open dashboard and projects. | Role `customer`; only customer A rows visible. | Profile role, rendered project IDs. |
| Customer B | Register/confirm/login; attempt to read customer A project detail directly. | Denied; no cross-customer row. | Request outcome, RLS denial evidence. |
| Admin | Provision synthetic admin; open admin customers/enquiries/projects. | Admin sees both synthetic customers and the synthetic enquiry; customer session is redirected away. | Screenshot, redirect target, row IDs. |
| Project work | Admin creates a project for customer A, edits it, adds an update, and transitions enquiry/project status through allowlisted values. | Persisted canonical values; `author_id` from admin profile; unknown status rejected. | Before/after values, feedback codes. |
| Profile safety | Customer A attempts to change `role` to `admin`. | Rejected by trigger/RLS; role remains `customer`. | Denial evidence, stored role. |
| Logout | Log out customer A and admin; retry protected routes. | Sessions terminated; protected routes redirect to login. | Before/after session state, redirect chain. |

No production row, real customer, real admin, production service-role key, or real email recipient is involved.

---

## 6. Stop conditions

Stop the staging rollout and preserve evidence if any of the following occurs:

1. `<STAGING_SUPABASE_PROJECT_REF>` cannot be positively confirmed as non-production.
2. Migration history is incompatible with `001` + authoritative `003`, or a conflicting `002` appears after `003`.
3. Any assertion in the 30-assertion suite fails, or the suite leaves residual state.
4. RLS is missing/not forced as expected, an extra permissive INSERT policy exists, an unexpected owner appears, or `created_at` defaults are not `now()`.
5. A real customer record, production key, production service-role credential, or real email recipient is discovered.
6. Staging is publicly indexable or a search-console indexing request is made.
7. Rollback to a known prior staging revision fails.
8. A secret, raw error, token, or personal value appears in logs or evidence.

Do not bypass a stop condition by disabling RLS, hand-editing rows, reapplying `002`, or using production credentials.

---

## 7. Evidence package checklist

Owner should retain, outside the repository and with secrets redacted:

1. Release archive hash, file count, base HEAD, and capture timestamp.
2. Staging host/origin/service identifiers with owner confirmation of isolation.
3. Redacted environment binding inventory and fresh staging build identifier.
4. Staging Supabase project ref confirmation and read-only migration history.
5. Pre- and post-`003` rollback-only SQL suite output showing exactly 30 `PASS` after migration and rollback confirmation.
6. Read-only RLS/policy/grant/function/trigger/ownership/`search_path` outputs.
7. Auth callback, confirmation, recovery, SMTP sink, template, and expiry evidence.
8. Synthetic lifecycle evidence per step in §5.
9. Health, logging, alert, backup, restore, and rollback evidence.
10. Written owner approval that all 14 sign-off criteria in `reports/phase-6/STAGING_ACCEPTANCE_REPORT.md` pass.

---

## 8. Determination and production handoff

| Gate | Current value | Status |
| --- | --- | --- |
| Staging environment exists and is verified | **No.** No service or origin identified. | Blocked |
| Staging database exists and is verified | **No.** No project ref identified. | Blocked |
| Synthetic lifecycle executed in staging | **No.** | Blocked |
| Rollback proven in staging | **No.** | Blocked |
| Production deployment | **Not performed and not authorized by this document.** | Requires authorization |

Production may be considered only after an authorized owner records all staging evidence, confirms no production data or credentials were used, re-evaluates the ten deployment authorization conditions in `reports/phase-5/GO_LIVE_AUDIT.md`, and issues a new dated release decision. This runbook does not authorize deployment, migration, account creation, email delivery, indexing, or customer onboarding.
