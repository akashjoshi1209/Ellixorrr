# Ellixorrr Phase 6 — Staging Acceptance Report (prepared, not executed)

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Document type:** Acceptance package for an authorized operator. No acceptance test in this report has been run.  
**Evidence boundary:** repository reads and local read-only observations only. No staging service, staging URL, or staging Supabase project was identified or verified. `.env.local` was not inspected or printed; no credential, key, account identifier, or live row appears here. No deployment, migration, account creation, email, or external message was performed.

## 1. Status determination

| Item | Determination |
| --- | --- |
| Staging environment | None identified or verified. |
| Staging acceptance execution | **No staging test executed.** Zero items are Verified in staging. |
| Status values assigned below | Only `Requires credentials`, `Requires authorization`, `Blocked`, `Unverified`. |
| Reserved but intentionally unused | `Verified`, `Partially verified` — may be assigned only after a real staging run with attached evidence. |
| Local build on `http://localhost:3010` | Local QA only. It is **not** staging. |
| Synthetic lifecycle test | In-memory fakes. It is **not** a staging test and **not** a database test. |

> **Local evidence cannot substitute for staging evidence.** A local production build, a passing synthetic test, or source-level inspection cannot satisfy any staging acceptance item. No production item can be marked complete from local evidence.

### Local evidence only (not staging evidence)

| Artifact | What it actually proves | Status |
| --- | --- | --- |
| `tests/first-customer-lifecycle.test.ts` | Action-level sequencing, payload shape, allowlisted feedback, role gating and owner-scoped reads against an in-memory Supabase-shaped fake. No RLS, persistence, email, session refresh, or live behavior. | Unverified |
| `reports/phase-5/FIRST_CUSTOMER_DRY_RUN.md` | Synthetic local test plus local browser QA on `http://localhost:3010`. | Unverified |

## 2. Test matrix

Legend: `ReqCred` = Requires credentials, `ReqAuth` = Requires authorization. Every row is an unexecuted handoff item.

### 2.1 Application

| ID | Test | Prerequisite | Synthetic data requirement | Exact procedure / check | Expected result | Evidence to capture | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-01 | Staging startup | Staging host provisioned; exact release revision deployed by authorized owner | None | Open the staging origin; confirm the served build ID or revision matches the release candidate | Staging boots on the intended revision, no startup error | Response headers, build ID or revision record, timestamp | Requires authorization |
| A-02 | Health check | Staging host and platform health route enabled | None | Request the configured health endpoint; then stop and restart one instance and re-request | `200` healthy when up, unhealthy when down, alert fires on down state | Probe config, request/response log, alert notification | Blocked |
| A-03 | Public routes | Staging HTTPS origin live | None | Request `/en`, `/hi`, `/mr` and one unknown path | Locales `200` with one `H1`; unknown path returns the 404 surface, not a redirect loop | Status codes, rendered H1 counts, screenshots | Requires credentials |
| A-04 | Localization | Locale routes reachable | None | Switch `en` → `hi` → `mr` using `hrefLang` links; reload each; inspect `htmlLang` | Locale persists across reload, `htmlLang` matches, all copy translated, no mixed-language fallback | Screenshots per locale, `htmlLang` and `hrefLang` values | Requires credentials |
| A-05 | Contact flow | Staging Supabase project connected; allows synthetic inserts | One synthetic enquiry with `example.test` email, canonical service `Websites` | Submit empty form; then submit the synthetic enquiry in staging | Empty submit shows validation, writes nothing; valid submit shows `enquiry_submitted` and persists with `status: new`, `customer_id: null` | Form feedback text, staging row ID, timestamp, no PII | Requires credentials |
| A-06 | Static assets | Staging CDN/cache configured | None | Load each locale with cache disabled and with warm cache; request one image, font, CSS and JS asset | All assets `200`, correct MIME type, no mixed-content or 404 console errors | Network waterfall, status codes, MIME types | Requires credentials |
| A-07 | Error states | Staging error logging enabled | None | Force a 404, a validation error, and one simulated server failure | Friendly localized error UI shown; no stack trace or secrets in response or browser console | Screenshots, sanitized log excerpt, request IDs | Requires authorization |

### 2.2 Authentication

| ID | Test | Prerequisite | Synthetic data requirement | Exact procedure / check | Expected result | Evidence to capture | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-08 | Registration | Staging Auth config and callbacks set; confirmations enabled | One synthetic customer identity at `example.test` | Register in staging; confirm via the received email link; inspect the created profile row | Account created, confirmation link works, profile row has role `customer` | Sanitized email receipt metadata, profile role value, timestamp | Requires credentials |
| A-09 | Login | A-08 complete | Same synthetic customer credentials | Log in with correct then incorrect password on `/{locale}/auth/login` | Correct credentials create a session; incorrect credentials show allowlisted error, no session | Response codes, session cookie attributes, error text | Requires credentials |
| A-10 | Logout | Active synthetic session | Same synthetic customer | Call logout from the dashboard; attempt to reopen a protected route | Session terminated; protected route redirects to login | Before/after session state, redirect target, timestamp | Requires credentials |
| A-11 | Password recovery | Staging SMTP sender, templates and expiry configured | Same synthetic customer identity | Request reset on `/{locale}/auth/forgot-password`, receive message, complete `/{locale}/auth/reset-password` within and after expiry | Message received; valid link resets password; expired link is rejected | Message receipt metadata, link expiry setting, outcome for both links | Requires credentials |
| A-12 | Session handling | Real Supabase Auth project in staging | Synthetic customer plus synthetic admin session | Idle beyond staging expiry; refresh token once before expiry; reuse session in a second browser | Expired session rejected; valid refresh extends session; no cross-browser session bleed | Session timestamps, refresh events, second-browser result | Requires credentials |
| A-13 | Redirect safety | Protected routes deployed in staging | Synthetic customer session | Request `/{locale}/dashboard` and `/{locale}/admin` while anonymous; supply a crafted external `redirectTo` value | Anonymous requests redirect to login with internal `redirectTo` preserved; external target is never honored | Request URLs, response `Location` headers | Requires credentials |

### 2.3 Customer

| ID | Test | Prerequisite | Synthetic data requirement | Exact procedure / check | Expected result | Evidence to capture | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-14 | Dashboard | Synthetic customer session | Customer A | Open `/{locale}/dashboard` authenticated | Dashboard renders customer A data only, no admin links | Screenshot, rendered project IDs | Requires credentials |
| A-15 | Projects list | A-14 complete | Two synthetic customers, each with one project | Open `/{locale}/dashboard/projects` as customer A | Only customer A project listed; customer B project absent | List contents, project IDs, row count | Requires credentials |
| A-16 | Project detail | A-15 complete | Customer A project with real persisted row | Open `/{locale}/dashboard/projects/[id]` for own and for customer B project ID | Own detail renders; other customer ID is not accessible | Two request outcomes, rendered IDs | Requires credentials |
| A-17 | Profile | A-14 complete | Synthetic customer with editable profile | Open `/{locale}/dashboard/profile`, update and save; reload | Changes persist; role field cannot be changed to `admin` | Before/after profile values, role value, persist timestamp | Requires credentials |
| A-18 | Project updates | A-16 complete | One admin-authored update on customer A project | View updates as customer A; attempt to create an update as customer A | Admin update visible in chronological order; customer cannot create one | Update list, author ID, denied action result | Requires credentials |
| A-19 | Ownership isolation | RLS policies applied in staging | Synthetic customers A and B with distinct projects | Repeat A-15 and A-16 with both real sessions; query the API with each session token | Neither session nor direct query can read or write the other's rows | Per-session query results, RLS denial evidence | Requires credentials |

### 2.4 Admin

| ID | Test | Prerequisite | Synthetic data requirement | Exact procedure / check | Expected result | Evidence to capture | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-20 | Admin dashboard | Synthetic admin provisioned in staging | Synthetic admin account | Open `/{locale}/admin` as admin and as customer | Admin view renders for admin; customer is redirected away | Screenshots, redirect targets | Requires credentials |
| A-21 | Customers | A-20 complete | Two synthetic customers | Open `/{locale}/admin/customers` | Both synthetic customers listed; no production identity appears | List contents, count, screenshot | Requires credentials |
| A-22 | Enquiries | A-05 complete | Synthetic enquiry with real persisted row | Open `/{locale}/admin/enquiries`; check the enquiry detail | Enquiry visible with canonical status and null owner | Enquiry ID, status value, screenshot | Requires credentials |
| A-23 | Project creation | A-21 complete | Customer A ID | Create a project via `adminCreateProject` in the staging UI | Project persists with `customer_id` = A, canonical default `status: enquiry`, feedback `project_created` | Project row ID, field values, feedback text | Requires credentials |
| A-24 | Project editing | A-23 complete | Customer A project | Edit project fields via `adminUpdateProject`; reload detail | Edits persist; no ownership or status field corruption | Before/after values, timestamp | Requires credentials |
| A-25 | Project updates | A-23 complete | Customer A project | Add an update via `adminCreateProjectUpdate` | Update persists with `author_id` from the admin profile, not client input | Update row, author ID, feedback text | Requires credentials |
| A-26 | Status changes | A-22 complete | Synthetic enquiry and project | Move enquiry `new` → `reviewing` → `converted`; submit an unknown status value | Canonical transitions persist with allowlisted feedback; unknown value rejected, status unchanged | Status history, feedback strings, rejection evidence | Requires credentials |
| A-27 | Project deletion guard | A-23 complete | Customer A project plus a second project | Call `adminDeleteProject` on own project then on a project outside authorized scope | Intended deletion succeeds; out-of-scope deletion is denied and data remains | Deletion result, surviving row IDs | Requires authorization |

### 2.5 Database

| ID | Test | Prerequisite | Synthetic data requirement | Exact procedure / check | Expected result | Evidence to capture | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-28 | Migration state | Authorized access to the isolated staging Supabase project | None | Read applied migration history read-only; confirm `001` then authoritative `003`, and no conflicting `002` after `003` | History compatible with `001` + `003`; no drift | Migration history listing, project environment confirmation | Requires credentials |
| A-29 | Migration application | A-28 confirms compatibility; owner approval recorded | None | Apply `003` in full via the platform's own mechanism within a transaction | Success with no partial application; rollback plan recorded | Apply log, transaction boundaries, approval record | Requires authorization |
| A-30 | RLS enablement | A-29 complete | None | Read `relrowsecurity` and `relforcerowsecurity` for `profiles`, `projects`, `project_updates`, `enquiries` | RLS enabled and forced on all four tables | Query output per table | Requires credentials |
| A-31 | Policies | A-29 complete | None | Enumerate active policies and compare with the authoritative policy set; check for stale permissive policies | Exact intended policies present; no stale permissive policy remains | Policy listing, diff against expected set | Requires credentials |
| A-32 | Functions | A-29 complete | None | Enumerate functions including `handle_new_user`; inspect ownership and pinned `search_path` | Intended definitions, correct owner, pinned `search_path` | Function definitions, owner and `search_path` output | Requires credentials |
| A-33 | Triggers | A-29 complete | Synthetic insert of a profile and a row with timestamps | Enumerate triggers and perform the synthetic inserts | Role protection and timestamp triggers fire as intended; role stays in `customer` or `admin` | Trigger listing, inserted row values | Requires credentials |
| A-34 | Grants and revokes | A-29 complete | None | Read effective grants on the four tables and relevant functions | Intended grants present; excess grants revoked | Grant listing, revoke evidence | Requires credentials |
| A-35 | 30-assertion suite | A-28 complete; SQL runner available in staging | No persistent rows; suite must roll back | Execute `supabase/tests/003_security_hardening.test.sql` in an isolated transaction | Exactly 30 assertions report `PASS`; transaction rolls back with no residual rows or policies | Full `PASS` output, rollback confirmation, run timestamp | Requires credentials |

### 2.6 Infrastructure

| ID | Test | Prerequisite | Synthetic data requirement | Exact procedure / check | Expected result | Evidence to capture | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-36 | Environment isolation | Staging host and staging Supabase project authorized | Synthetic values only | Compare configured variable names and target bindings; verify staging values are not production values without printing secrets | Staging uses isolated URLs, keys, callbacks and site URL; no production secret present | Redacted binding inventory, environment names, owner confirmation | Requires credentials |
| A-37 | Build-time environment | Staging deploy configuration accessible | Synthetic values only | Trigger a staging build and confirm `NEXT_PUBLIC_*` values resolve to staging targets | Correct staging values inlined; no placeholder or production value | Redacted build log, target URLs, build ID | Requires credentials |
| A-38 | HTTPS | Staging hostname provisioned | None | Request HTTP and HTTPS on staging; inspect redirect, certificate subject, SAN and expiry | HTTP redirects to HTTPS; valid certificate for the staging host; no mixed content | Redirect chain, certificate details, request date | Requires credentials |
| A-39 | Logs | Staging logging enabled by operations owner | Synthetic enquiry ID only | Exercise one success and one failure path; inspect staging application and platform logs | Errors traceable by request ID; no secrets, tokens, or customer PII logged | Sanitized log excerpt, request IDs, retention setting | Requires authorization |
| A-40 | Health checks | A-02 complete | None | Confirm platform health probe configuration and alert routing to a named owner | Probe is active; failure notifies the named owner | Probe config, alert rule, owner acknowledgement | Requires authorization |
| A-41 | Backup configuration | Authorized Supabase/project owner | None | Read backup scope, schedule, retention and named restore owner | Documented scope and retention with an assigned restore owner | Redacted backup settings, owner record | Requires authorization |
| A-42 | Restore rehearsal | A-41 complete; disposable staging target | Synthetic staging-only rows | Perform one restore into a disposable target and compare row counts and schema | Successful restore with no loss or cross-environment contamination | Restore log, before/after counts, timestamp | Requires authorization |
| A-43 | Rollback capability | Platform deployment history accessible | Known prior staging revision | Roll back a staging deployment using the platform mechanism, then confirm the served revision | Rollback completes and serving returns to the known prior revision | Rollback log, before/after revision IDs, owner record | Requires authorization |

## 3. Sign-off criteria — ALL must pass before any real customer onboarding

| # | Criterion | Evidence gate | Current status |
| --- | --- | --- | --- |
| S-01 | Isolated staging host and staging Supabase project exist, with documented separation from production | Owner confirmation plus environment identifiers | Requires authorization |
| S-02 | Exact release revision captured and deployed to staging with no push to production | Revision or archive hash matching the release candidate | Requires authorization |
| S-03 | Staging build-time environment set to isolated targets and verified without exposing secrets | Redacted binding inventory | Requires credentials |
| S-04 | Compatible `001` + authoritative `003` state confirmed and applied with a recorded rollback plan | Migration history and apply log | Requires authorization |
| S-05 | All 30 assertions report `PASS` in the isolated rollback-only suite | Full suite output with rollback confirmation | Requires credentials |
| S-06 | RLS enabled and forced on all four tables; exact policies, grants/revokes, functions, ownership, `search_path` and triggers verified | Read-only query outputs | Requires credentials |
| S-07 | Auth callbacks, confirmations, recovery links, SMTP sender, templates and expiry verified by real message receipt in staging | Message receipt metadata and link outcomes | Requires credentials |
| S-08 | Every Application, Authentication, Customer, Admin, Database and Infrastructure row A-01 to A-43 passes in staging | Attached evidence per row; no Unverified or Blocked row remaining | Blocked |
| S-09 | Synthetic admin and two synthetic customers provisioned; full enquiry → review → project → update → scoped-read → logout journey passes with real persistence and RLS | Per-step staging evidence | Requires credentials |
| S-10 | HTTPS, active health checks, sanitized logs and alert routing verified on the staging host | Probe, certificate, log and alert evidence | Requires authorization |
| S-11 | Backup configuration documented and one successful restore rehearsal completed | Backup settings and restore log | Requires authorization |
| S-12 | Staging deployment rollback proven to a known prior revision | Rollback log with revision IDs | Requires authorization |
| S-13 | Explicit written owner approval recorded after reviewing all evidence above | Approval record with date and scope | Requires authorization |
| S-14 | No real customer, real admin, real enquiry, production row, or external message was involved in acceptance testing | Evidence-boundary attestation | Requires authorization |

## 4. Determination

| Statement | Value |
| --- | --- |
| Staging executed | No |
| Acceptance items verified in staging | None |
| Current usable status values | `Requires credentials`, `Requires authorization`, `Blocked`, `Unverified` |
| Production items marked complete from local evidence | None |
| Real customer onboarding | Not permitted until every S-01 to S-14 criterion passes |

This report is a prepared acceptance package, not a record of testing. The local synthetic lifecycle test and the phase-5 dry run are local evidence only and cannot be used to mark any staging item Verified. No production status is claimed.
