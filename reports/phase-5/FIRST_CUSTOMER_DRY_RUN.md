# Ellixorrr Phase 5 — First-Customer Dry Run

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Release basis:** `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`, uncommitted working tree.  
**Evidence boundary:** local synthetic test execution and fresh local browser QA only. No real customer, real admin, real enquiry, live database row, email, or external message was created or sent. `.env.local` was never inspected or printed.  
**Status vocabulary (the only values assigned in Status columns):** Verified locally; Verified in staging; Verified in production; Requires authorization; Requires credentials; Blocked; Not applicable.

## 1. What was actually run

| Artifact | What it does | Status |
| --- | --- | --- |
| `tests/first-customer-lifecycle.test.ts` | Two Vitest cases that call the **real** Server Actions and authorization helpers (`submitEnquiryAction`, `requireAdmin`, `adminUpdateEnquiryStatus`, `adminCreateProject`, `adminCreateProjectUpdate`, `requireCustomer`) against an in-memory Supabase-shaped fake. | Verified locally |
| `ELLIXORRR_FIRST_CUSTOMER_ONBOARDING_CHECKLIST.md` | Internal operating checklist and templates T1–T7 for enquiry → scope → kickoff → development → QA → delivery → handoff → support. No message in it was sent. | Verified locally |
| Fresh local browser QA on `http://localhost:3010` | Public homepages, auth surfaces, protected-route redirects, language switching, mobile menu, contact-form validation, axe checks. | Verified locally |

The synthetic test uses `example.test` identities and an in-memory store. It proves action-level sequencing, payload shape, allowlisted feedback codes, canonical status vocabulary, role gating, and owner-scoped reads **without** a database.

## 2. Steps covered by the synthetic lifecycle

| Step | Behavior asserted | Status |
| --- | --- | --- |
| 1 | Invalid anonymous enquiry rejected with `validation_failed`; no row written. | Verified locally |
| 2 | Valid anonymous enquiry written with `status: "new"`, `customer_id: null`, canonical service `Websites`; feedback `enquiry_submitted`. | Verified locally |
| 3 | Admin `requireAdmin` succeeds; enquiry moves `new` → `reviewing` → `converted` with allowlisted redirect feedback. | Verified locally |
| 4 | Customer attempting the admin project action is redirected to `/en/dashboard` and writes nothing. | Verified locally |
| 5 | Admin creates a project with canonical default `status: "enquiry"` and feedback `project_created`. | Verified locally |
| 6 | Admin project update records `author_id` from the admin profile, not client input. | Verified locally |
| 7 | A second customer's project exists in the store but is absent from the first customer's owner-scoped read. | Verified locally |
| 8 | Expired/absent session is redirected to `/en/auth/login` when entering the customer portal. | Verified locally |
| 9 | Unknown enquiry status values are rejected; the status vocabulary stays closed. | Verified locally |

## 3. Public-surface dry run (local build)

| Check | Result | Status |
| --- | --- | --- |
| `/en`, `/hi`, `/mr` | `200`, one `H1`, correct `htmlLang`, seven homepage sections, no overflow or console/network errors. | Verified locally |
| Four auth pages | `200`, one `H1`, no errors. | Verified locally |
| `/en/dashboard` and `/en/admin` | Both redirect to login with `redirectTo` preserved. | Verified locally |
| Language switch `hi` / `mr` | Navigates using `hrefLang` links. | Verified locally |
| Mobile navigation | Menu control opens a dialog with `aria-expanded="true"` at 390 px. | Verified locally |
| Empty contact submit | Validation feedback shown; no enquiry sent. | Verified locally |
| axe-core | 0 violations on seven surfaces. | Verified locally |

## 4. What this dry run does **not** prove

| Gap | Why it is not proven | Status |
| --- | --- | --- |
| RLS enforcement | In-memory fake, no Postgres policy evaluation. | Requires credentials |
| Real persistence and rollback | No local or live database; no CLI/`psql`/Docker available. | Blocked |
| Email delivery | No repository email layer; Supabase Auth/SMTP not contacted. | Requires credentials |
| Session refresh and expiry in a real browser against Supabase | No real auth project or authorized test accounts. | Requires credentials |
| Staging behavior | No staging environment exists. | Blocked |
| Production behavior | No deployment of this release exists. | Requires authorization |
| Admin provisioning | No real admin was created or promoted. | Requires authorization |
| Customer isolation across real sessions | Synthetic scoping only. | Requires credentials |
| Payment, delivery, or contractual process | Outside scope; no pricing, deadline, or legal/financial policy invented. | Not applicable |

## 5. Required authorized staging rehearsal before a real customer

This is a handoff, not work performed. The checklist templates are ready but must not be sent to a real customer until the rehearsal passes.

| Step | Evidence required | Status |
| --- | --- | --- |
| Create isolated staging project and staging Supabase project | Authorized operator confirms separation from production data. | Requires authorization |
| Apply compatible `001` + `003` schema; run 30-assertion rollback-only suite | All assertions `PASS`. | Requires credentials |
| Configure auth callbacks, confirmation, recovery, sender identity, templates, expiry | Verified in staging by authorized owner. | Requires credentials |
| Create synthetic staging admin and two staging customers | No production accounts touched. | Requires credentials |
| Execute the real enquiry → review → project → update → scoped-read → logout journey in a browser | All steps pass with real persistence and RLS. | Requires credentials |
| Verify password reset and email link delivery in staging | Actual message received and link works. | Requires credentials |
| Confirm rollback of the staging deployment | Platform-proven rollback to a known revision. | Requires authorization |
| Only then invite the first real customer using checklist templates | Explicit owner approval and staging sign-off. | Requires authorization |

## 6. Determination

The first-customer dry run is **synthetic and local only**. Application logic and public surfaces behave correctly in a fresh production build, but no real identity, database policy, email, staging environment, or deployed release was involved. No customer communication was sent. The operational package is prepared, not executed.
