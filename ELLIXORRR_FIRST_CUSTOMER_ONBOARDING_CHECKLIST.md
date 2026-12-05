# Ellixorrr — First Customer Onboarding Checklist

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Release basis:** `master` at `1c8ebf2`; all Phase 1–5 work remains uncommitted.  
**Scope:** Internal operating checklist and reusable message templates for the first real customer. No message in this document is sent by this work.

This checklist is **source-grounded and preparation-only**. It does not claim that live operations, authenticated flows, SMTP delivery, staging, or Supabase policies are working. Evidence labels use only: `Verified locally`, `Verified in staging`, `Verified in production`, `Requires authorization`, `Requires credentials`, `Blocked`, `Not applicable`.

Canonical values are exact and must not be renamed:

- Services: `Websites`, `Applications`, `Automations`, `Custom Solutions`.
- Enquiry status: `new` → `reviewing` → `contacted` → `converted` → `closed`.
- Project status: `enquiry`, `planning`, `in_progress`, `review`, `completed`, `on_hold`.
- Roles: `customer`, `admin` only. No third role and no client-supplied role value.
- Locales: `en`, `hi`, `mr`. Canonical database values stay English; display labels are localized in `src/lib/portal-labels.ts`.

No pricing, contractual commitment, response time, delivery deadline, support guarantee, SLA, RTO/RPO, uptime target, legal/tax/financial policy, client name, testimonial, logo, certification, registration, or statistic is approved in the repository. Do not create or imply any of them.

---

## 0. Preconditions before the first real customer

| # | Check | Evidence status |
|---|---|---|
| 1 | The exact release candidate is captured including all untracked required files, and `.env.local` is excluded. | Requires authorization |
| 2 | All four gates pass on that exact candidate and the deployed revision is proven to match it. | Requires authorization |
| 3 | The intended Supabase project is identified; schema, `003` state, RLS, grants, triggers and role constraint are verified. | Requires credentials |
| 4 | Supabase Auth Site URL, localized redirect allowlist, confirmation/recovery, cookies, SMTP, sender identity and templates are configured and tested. | Requires credentials |
| 5 | The first admin is provisioned through a trusted, authorized path; no self-service admin flow is assumed. | Requires authorization |
| 6 | A genuine staging environment with synthetic data has passed the lifecycle dry run in `reports/phase-5/FIRST_CUSTOMER_DRY_RUN.md`. | Requires credentials |
| 7 | Backup, restore, monitoring and alert ownership are confirmed by the authorized owners. | Requires authorization |
| 8 | Public enquiries are known to persist and surface in `/admin/enquiries`. | Requires credentials |
| 9 | Canonical origin, `robots.txt`, sitemap, `llms.txt`, hreflang and authentication callback origins agree. | Requires authorization |
| 10 | The public portfolio approval list remains empty until written permission and verifiable artifacts exist. | Verified locally |

Do not accept a real customer enquiry into an unverified environment. If a precondition is unmet, keep the public contact channels (`ellixorrr@gmail.com`, `+91 94040 44607`, WhatsApp `919404044607`) available and record the enquiry manually without creating personal records in an unverified system.

---

## 1. Enquiry review procedure

Source flow: localized contact form → `submitEnquiryAction` (`src/actions/auth.ts`) → server-side `enquirySchema` validation → Supabase `enquiries` insert with `status = 'new'` and `customer_id = user?.id ?? null` → allowlisted feedback → admin review at `/${locale}/admin/enquiries`.

| # | Action | Owner | Evidence status |
|---|---|---|---|
| 1 | Confirm the public form accepted the submission; record only the enquiry ID and allowlisted feedback code, never the raw body in chat or tickets. | `[authorized owner]` | Requires credentials |
| 2 | Open `/${locale}/admin/enquiries`, locate the row by ID, and read `name`, `email`, `phone`, `business_name`, `service_type`, `project_description`, `status`, `created_at`, `customer_id`. | `[authorized owner]` | Requires credentials |
| 3 | Set status to `reviewing` through the admin status action only. | `[authorized owner]` | Requires credentials |
| 4 | Check for duplicate or incomplete submissions before responding. Do not create a project until scope is understood. | `[authorized owner]` | Requires authorization |
| 5 | Use template T1 to acknowledge receipt using the contact detail the visitor supplied. Do not promise a reply time. | `[authorized owner]` | Requires authorization |
| 6 | Ask only the questions in Section 2; record answers in the internal record template from `ELLIXORRR_BUSINESS_OPERATIONS_PLAYBOOK.md` §10. | `[authorized owner]` | Requires authorization |
| 7 | Move to `contacted` only after a factual outbound response has been sent. | `[authorized owner]` | Requires authorization |
| 8 | When requirements are sufficient, move to `converted` and start Section 3. Otherwise move to `closed` with a factual internal reason. | `[authorized owner]` | Requires authorization |

Privacy rule: use stable IDs and allowlisted codes in records. Do not copy names, emails, phone numbers, message bodies, tokens, raw errors, or profile data into chat, tickets, screenshots, or reports.

---

## 2. Requirement gathering checklist

Ask only what is needed to scope one of the four existing services. Record facts; do not infer commitments.

| # | Question | Why it is needed |
|---|---|---|
| 1 | Which of the four services is the primary need: `Websites`, `Applications`, `Automations`, or `Custom Solutions`? | Maps to the canonical `service_type` accepted by `projectSchema`. |
| 2 | What business goal must the deliverable support? | Establishes the outcome without implying a deadline. |
| 3 | Who are the intended users, and in which locales (`en`, `hi`, `mr`, or other)? | Determines localization scope; only three locales are currently supported. |
| 4 | What is the current state (existing site/app, data, systems, vendors)? | Identifies migration or integration facts. |
| 5 | Which specific pages, screens, workflows or automations are required? | Forms the basis of the scope list. |
| 6 | Are there existing brand assets, domains, hosting, email or accounts to use? | Determines what must be provisioned by the owner. |
| 7 | What data will be collected or displayed, and is any of it personal or sensitive? | Triggers privacy handling rules before design work. |
| 8 | What does the customer consider a completed, acceptable result? | Defines acceptance facts for the delivery checklist. |
| 9 | Is the contact an individual, a business, and who is the authorized decision maker? | Determines the customer/profile association. |
| 10 | Are there written permissions for any logo, testimonial, case study or public portfolio item? | Publication is prohibited without permission and a verifiable artifact. |

Do not ask for or record payment details, contractual terms, or deadlines in the application database; none is supported by the current schema or approved by the repository.

---

## 3. Project scope checklist

| # | Item | Rule | Evidence status |
|---|---|---|---|
| 1 | Customer association | A project requires a valid `customer_id` UUID of an existing profile. Admin selects it; it is never accepted from a customer form. | Verified locally |
| 2 | Project name | `project_name` is required, 1–100 characters (`NAME` in `src/lib/validations.ts`). | Verified locally |
| 3 | Service category | One canonical `SERVICE_TYPES` value. | Verified locally |
| 4 | Description | Optional in `projectSchema`; if present, ≤ 5000 characters. | Verified locally |
| 5 | Status | Defaults to `enquiry` when omitted; use only the six canonical project statuses. | Verified locally |
| 6 | Dates | `start_date` and `expected_completion_date` are optional `YYYY-MM-DD` values; they are factual fields, not approved delivery commitments. | Verified locally |
| 7 | Project updates | Created by admin only; author comes from the verified profile, never the form. | Verified locally |
| 8 | Ownership | Customers can read only their own projects/profile in application code; live RLS isolation still requires staging verification. | Requires credentials |
| 9 | Deletion | Admin delete requires an exact ID and a one-row confirmation; treat deletion as destructive and confirm with the owner before use. | Verified locally |
| 10 | Publication | No customer name, logo, testimonial or case study is published without written permission and a verifiable artifact. | Verified locally |

Write the scope as an internal document using canonical tokens. Do not add fields to the database or invent a `assigned_to`/owner column; the schema has none.

---

## 4. Project kickoff procedure

| # | Step | Owner | Evidence status |
|---|---|---|---|
| 1 | Confirm the customer profile exists and the authenticated account can log in. | `[authorized Supabase owner]` | Requires credentials |
| 2 | Confirm the enquiry is `converted` and the internal scope record is complete. | `[authorized owner]` | Requires authorization |
| 3 | Create the project through `/${locale}/admin/projects` with valid `customer_id`, canonical service, description and initial status `enquiry` or `planning`. | `[authorized admin]` | Requires credentials |
| 4 | Add the first factual project update through the admin update action; verify title, description, author and timestamp. | `[authorized admin]` | Requires credentials |
| 5 | Send template T4 with the factual project record and the next step. Do not state a deadline. | `[authorized owner]` | Requires authorization |
| 6 | Verify the customer sees the project in `/${locale}/dashboard/projects` and no other customer's project. | `[authorized customer]` | Requires credentials |
| 7 | Record the kickoff using the §10 record template; keep evidence IDs only. | `[authorized owner]` | Requires authorization |

---

## 5. Development workflow

1. Work from the exact captured release candidate; preserve all untracked required files.
2. Keep Forest Ledger and the exact base palette `#171717`, `#06110c`, `#A31C1B`, `#F1F0EB`, with derived accessible crimson `#e15553`. No redesign.
3. Preserve Next.js App Router, React, TypeScript, Tailwind CSS, Supabase SSR, Zod, Motion, `en`/`hi`/`mr`, exactly two roles, RLS-first access, safe redirects, server-side validation, allowlisted feedback codes, and all tests.
4. Do not introduce a new analytics provider, invented tracking ID, third role, new service, or unapproved pricing.
5. Run the four gates on every candidate: `npx tsc --noEmit`, `npx eslint src/ tests/`, `npx vitest run`, `npx next build`.
6. Apply database changes only through reviewed migrations. `003_security_hardening.sql` is authoritative; do not apply `002` after `003`; never change live policies without authorization.
7. Use synthetic data only in staging. Never insert a synthetic customer into production.
8. Record decisions in the internal log with evidence status; do not upgrade evidence labels without matching staging/production proof.

---

## 6. QA procedure

| # | Check | Evidence status |
|---|---|---|
| 1 | Four gates pass locally on the exact candidate. | Verified locally (on the current candidate) |
| 2 | Browser QA at 360, 390, 430, 768, 1024, 1440 and 1920 px: no horizontal overflow, one `h1`, correct `htmlLang`, no console errors or failed requests. | Verified locally |
| 3 | axe-core: zero violations across desktop/mobile `en`/`hi`/`mr` homepages and a login error surface. | Verified locally |
| 4 | Public routes, localized routes, sitemap, `robots.txt`, canonical/hreflang and 404 handling verified on the deployed origin. | Requires authorization |
| 5 | Contact form: invalid data rejected; valid data persisted; success only after confirmed persistence; failure communicated via allowlisted code; no duplicate submission. | Requires credentials |
| 6 | Auth: registration, confirmation, login, logout, forgot/reset, session refresh, expired session, locale and role redirects with controlled accounts. | Requires credentials |
| 7 | Customer: own projects/profile visible; other owners' records not visible. | Requires credentials |
| 8 | Admin: enquiries, customers, projects, updates and status transitions; delete safeguards. | Requires credentials |
| 9 | Localized presentation of canonical status and service values in all three locales. | Requires credentials |
| 10 | No personal data is sent to analytics; GTM remains env-gated with no invented ID. | Verified locally |

---

## 7. Delivery checklist

| # | Check | Evidence status |
|---|---|---|
| 1 | Every scoped item is implemented and reviewed against the internal scope record. | Requires credentials |
| 2 | Four gates pass on the exact delivered revision. | Requires authorization |
| 3 | Staging QA passed; deployed-origin QA passed where deployment is authorized. | Requires credentials |
| 4 | Project status updated to `review` only after an authorized internal review. | Requires authorization |
| 5 | Customer acceptance facts from Section 2 item 8 are checked and recorded; no invented approval. | Requires authorization |
| 6 | Project status set to `completed` only after the factual acceptance record exists. | Requires authorization |
| 7 | A final project update records the completion fact with verified admin author and timestamp. | Requires credentials |
| 8 | No testimonial, case study, logo or public portfolio item is added without written permission and a verifiable artifact. | Verified locally |

Send template T6 only with facts that have been verified. Do not imply warranty, support term, legal or financial commitment.

---

## 8. Customer handover checklist

| # | Item | Rule |
|---|---|---|
| 1 | Access | Confirm the customer can sign in and reach `/${locale}/dashboard`. |
| 2 | Records | Confirm the customer sees only their project, project updates and profile. |
| 3 | Content | Hand over only assets the customer is entitled to receive; keep credentials out of handover documents. |
| 4 | Deployment | Hand over the verified origin and deployment identifier, not guessed values. |
| 5 | Status | Confirm the project record status matches the factual delivery state. |
| 6 | Evidence | Retain IDs, allowlisted codes and verification records; do not paste personal data. |
| 7 | Boundaries | State what is included and what is not, using the internal scope record. Do not invent a support term. |

---

## 9. Maintenance handover and support/escalation

- Maintenance scope is limited to what is explicitly recorded in the internal scope document. No repository source defines a retainer, support window, response time or SLA.
- Use template T7 for factual maintenance information only.
- Send no message to a real customer as part of this preparation work.
- Escalate immediately via `INCIDENT_RESPONSE_AND_RECOVERY.md` for: suspected data exposure, owner-isolation uncertainty, unexpected `admin` role, anonymous private-route access, enquiry/database/auth failure, SSL/domain failure, deployment regression, or any legal/financial implication.
- Do not bypass RLS, disable protections, create production test users, or promote an admin to work around a blocker.
- Owners to confirm before launch: `[authorized application owner]`, `[authorized Supabase owner]`, `[authorized hosting owner]`, `[authorized email owner]`. No people, phone numbers, RTO/RPO or vendor entitlements are invented here.

---

## 10. Reusable communication templates (never sent by this work)

Replace every `[bracketed]` field with a verified fact. Remove a sentence rather than guessing a value. Do not add prices, deadlines, guarantees, legal/tax/financial language, or unpublished proof.

### T1 — Enquiry acknowledgement

> Hello [name],  
> We have received your enquiry for [service_type] and recorded it as [enquiry id]. An authorized team member will review the requirement you submitted and respond through the contact channel you provided. We will not ask for payment details at this stage.  
> — Ellixorrr

### T2 — Requirement clarification

> Hello [name],  
> To scope [service_type] accurately, please confirm: [specific factual questions from Section 2]. This helps us describe the work precisely. No delivery time is implied by this request.  
> — Ellixorrr

### T3 — Proposal follow-up

> Hello [name],  
> Following your responses, the scoped items recorded are: [factual scope list]. The next step is [factual next step]. Any commercial or contractual terms will be provided separately by [authorized owner] if and when applicable.  
> — Ellixorrr

### T4 — Project kickoff

> Hello [name],  
> Your project [project_name] has been recorded with service category [service_type] and status [display label for canonical status]. You can view it in your dashboard at [verified origin]/[locale]/dashboard/projects/[id]. The first update records: [factual update title].  
> — Ellixorrr

### T5 — Progress update

> Hello [name],  
> Update for [project_name]: [factual title]. [Factual description of what changed and what was verified.] Current recorded status: [display label]. No delivery date is stated here.  
> — Ellixorrr

### T6 — Delivery

> Hello [name],  
> The recorded project status for [project_name] is now completed. The delivered items are: [factual scope list]. Verification performed: [factual checks and evidence references]. You can review the record in your dashboard at [verified origin]/[locale]/dashboard/projects/[id].  
> — Ellixorrr

### T7 — Maintenance

> Hello [name],  
> Maintenance items explicitly recorded for [project_name] are: [factual list from the internal scope record]. Items outside that record are not included. To report an issue, use the contact channel you already have for Ellixorrr and include the project ID [id].  
> — Ellixorrr

---

## 11. First-customer readiness sign-off

| # | Item | Evidence status |
|---|---|---|
| 1 | Section 0 preconditions all satisfied. | Requires authorization |
| 2 | Staging dry run passed and its report retained. | Requires credentials |
| 3 | Real enquiry handled end to end with verified persistence and allowlisted feedback. | Requires credentials |
| 4 | First admin and first customer accounts authorized and working; isolation verified. | Requires credentials |
| 5 | Project created, updated and completed with factual records only. | Requires credentials |
| 6 | No invented commitment, testimonial, portfolio proof, pricing, deadline or legal/tax/financial policy entered any customer-facing message. | Verified locally |
| 7 | Final release decision in `ELLIXORRR_GO_LIVE_AND_FIRST_CUSTOMER_REPORT.md` reviewed by the authorized owner. | Requires authorization |

This checklist is an internal operational artifact. It is not a published page, not a customer-facing promise, and not evidence that the first customer has been onboarded.
