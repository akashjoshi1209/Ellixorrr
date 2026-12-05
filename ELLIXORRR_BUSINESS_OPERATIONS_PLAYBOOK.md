# Ellixorrr Business Operations Playbook

Date: 2026-11-25  
Repository: `C:\Users\joshi\ellixorrr`  
Release basis: `master` at `1c8ebf2` with an uncommitted Phase 1–4 working tree  
Related evidence: `reports/phase-4/RELEASE_AUDIT.md`, `INCIDENT_RESPONSE_AND_RECOVERY.md`

This is a source-grounded operating runbook, **not a claim that live operations are already running**. Local evidence supports the code paths below; live Supabase, auth/email, deployment, monitoring, and backup state remain unverified. No repository email layer, SMTP configuration, templates, SLA, on-call rotation, backup schedule, restore test, approved pricing, or legal/tax/financial policy exists.

## Evidence-status vocabulary

Use only these labels in the status column of this playbook:

`Verified locally` · `Verified in staging` · `Verified in production` · `Requires authorization` · `Requires credentials` · `Blocked` · `Not applicable`

These are **evidence labels**, not workflow values. Workflow values below are canonical database tokens and must be used exactly: enquiry `new|reviewing|contacted|converted|closed`; project `enquiry|planning|in_progress|review|completed|on_hold`; role `customer|admin`. As of this date, nothing in this document is marked `Verified in staging` or `Verified in production`.

## 1. Operating principles

1. Local passing checks are not production proof. Do not upgrade an evidence label without corresponding staging or production evidence.
2. Role is derived from the authenticated profile, never from client input. Roles are exactly `customer` and `admin`.
3. Preserve privacy: no raw customer data, full error payloads, tokens, or credentials in tickets, chat, screenshots, or logs.
4. Use allowlisted feedback codes from the application; never surface raw Supabase/PostgREST messages.
5. Do not invent clients, testimonials, logos, certifications, registrations, statistics, pricing, deadlines, or response-time commitments.
6. Store canonical status tokens exactly as defined; translate them only in the locale layer (`en`, `hi`, `mr`).
7. Escalate before improvising: unauthorized access, suspected data exposure, isolation uncertainty, or an outage goes to the incident runbook.
8. Keep the working tree intact. All Phase 1–4 work is uncommitted, including reports and tests; a fresh clone would omit it.

## 2. Daily / weekly / monthly cadence

No live operating cadence is proven by the repository. Treat this as a **proposed cadence to activate only after launch authorization**.

| Cadence | Activity | Owner | Evidence status |
|---|---|---|---|
| Daily, only after live launch is authorized | Review new enquiries in `/admin/enquiries`; action canonical statuses; check that public contact channels still work. | `[authorized owner]` | Requires authorization |
| Daily, only after authenticated workflows are verified | Review customer-visible project status and project updates; confirm customers see only their own records. | `[authorized owner]` | Requires credentials |
| Daily | Record exceptions and escalate suspicious access or data exposure using Section 8; do not copy personal data into the log. | `[authorized owner]` | Requires authorization |
| Weekly | Review enquiries by canonical status and confirm no row is stuck without an recorded decision; review publication/change requests against Section 7. | `[authorized owner]` | Requires authorization |
| Weekly, once monitoring exists | Review monitoring/alert tuning, error trends, and deployment revision against the last known good revision. | `[authorized application owner]` | Blocked |
| Monthly | Re-run local gates (`tsc`, lint, tests, build) and browser/axe evidence on the intended release commit; archive the evidence. | `[authorized owner]` | Verified locally |
| Monthly, once backup procedure exists | Confirm backup location, retention, restore capability, and last successful restore test; do not assume restorability. | `[authorized Supabase owner]` | Blocked |
| Monthly | Reconcile domain/canonical configuration, auth redirect URLs, and contact channel accuracy; change DNS/SSL only via the authorized owner. | `[authorized hosting owner]` | Requires authorization |

## 3. Enquiry intake and triage SOP

### Source-verified flow

Public localized homepage contact form → `submitEnquiryAction` → Zod validation → Supabase `enquiries` insert with `status = 'new'` and `customer_id = current user or null` → privacy-safe allowlisted feedback → admin enquiries page can review and update status.

| Step | Action | Evidence status |
|---|---|---|
| 1 | Receive the submission through the form. Success feedback is generic; do not promise a reply time. | Verified locally |
| 2 | Confirm one row exists in `/admin/enquiries`; verify `name`, `email`, `phone`, `business_name`, `service_type`, `project_description`, `status`, `created_at`. | Verified locally |
| 3 | Record `id` and `customer_id` (`null` for anonymous submissions). There is no source-defined `assigned_to`/owner column; record the operator as `[authorized owner]` in the external record only. | Verified locally |
| 4 | Set the canonical status through the admin status control only. | Verified locally |
| 5 | Reply using the contact detail supplied by the visitor. Public channels are `ellixorrr@gmail.com`, `+91 94040 44607`, and WhatsApp `919404044607`; they are contact destinations, not credentials. | Verified locally |
| 6 | If a new enquiry is converted into a project, follow Section 4. Do not create legal, tax, financial, pricing, or delivery-time commitments. | Requires authorization |

### Canonical enquiry status meanings

| Canonical value | Operational meaning | Permitted next values |
|---|---|---|
| `new` | Received and not yet reviewed. Initial value written by the public form action. | `reviewing`, `closed` |
| `reviewing` | An authorized operator is assessing the requirement. | `contacted`, `converted`, `closed` |
| `contacted` | A response has been sent through the supplied channel. | `converted`, `closed` |
| `converted` | The enquiry has become an engagement/project record. | `closed` or project lifecycle in Section 4 |
| `closed` | No further enquiry-stage action is intended. | Not applicable |

### Response discipline

- Do not state or imply an SLA, response-time promise, or delivery deadline; none is approved in the repository.
- State only what is known: receipt, the channel used, and the next factual step. Do not claim a follow-up time.
- If the form fails, keep the public WhatsApp/email channels visible and follow incident scenario 4 in `INCIDENT_RESPONSE_AND_RECOVERY.md`.
- Never paste the submitted form body, raw error text, or profile data into chat or tickets; use IDs and allowlisted codes.

## 4. Customer / project lifecycle SOP

| Canonical project status | Operational meaning | Admin action |
|---|---|---|
| `enquiry` | Initial/default project record before active work. Default on create when no status is supplied. | Confirm customer assignment, service type, description, and dates if legitimately known. |
| `planning` | Work is being prepared; no delivery-time promise is implied by the token. | Add a project update with a factual title/description. |
| `in_progress` | Work is underway. | Add project updates as facts occur; keep customer-visible details accurate. |
| `review` | Work is awaiting review. | Record review outcome only after an authorized decision. |
| `completed` | Work is finished. | Confirm the customer-visible record is accurate; do not add testimonials or publicity. |
| `on_hold` | Work is paused. | Record the fact internally; do not invent a restart date. |

Rules:

- Admin can create, update, and delete projects; project updates exist and the author is taken from the verified admin profile, never the form.
- Customers can view only their own projects and profile. Live owner isolation is `Requires credentials`.
- `start_date` and `expected_completion_date` are optional `YYYY-MM-DD` fields. Do not treat `expected_completion_date` as an approved delivery commitment.
- Use only the canonical service values already present in source: `Websites`, `Applications`, `Automations`, `Custom Solutions`.
- Do not rename canonical tokens in the database; localization is handled by the portal labels layer.

## 5. Admin responsibilities and access rules

| Responsibility | Rule | Evidence status |
|---|---|---|
| Access | Use only an authenticated profile with `role = admin`. Anonymous users and `customer` profiles are redirected away from `/admin`. | Verified locally |
| First admin | Provisioning is external and unverified. Use a secure trusted path owned by `[authorized Supabase owner]`; do not invent a self-service admin flow. | Requires credentials |
| Enquiry triage | Review and update status only through the admin action; never edit rows ad hoc without an approved data-repair procedure. | Verified locally |
| Projects | Create/update/delete projects and add project updates with server-verified admin identity. | Verified locally |
| Customers | Admin listings read profiles; do not export personal data unnecessarily. | Verified locally |
| Role changes | Role is never accepted from client input. Existing hardening migration covers trusted provisioning contexts; live trigger/policy state is unverified. | Requires credentials |
| Service-role key | Never use it in browser code, client components, CI logs, shared documents, or this playbook. No source file uses it. | Verified locally |

## 6. Customer data and privacy rules

1. Collect only fields defined by `enquirySchema` and `profileSchema`; profile email is server-verified from the authenticated Supabase user.
2. Treat `enquiries`, `profiles`, `projects`, and `project_updates` as personal-data surfaces. Customers must see only their own projects/profile.
3. Do not bypass RLS to “fix” visibility. If isolation is uncertain, restrict affected routes and escalate.
4. Use stable IDs and allowlisted feedback codes in records; do not reproduce names, emails, phone numbers, descriptions, tokens, or raw errors.
5. No repository email layer/SMTP/templates exist. Delivery and confirmation behavior depend on external Supabase Auth configuration and are `Requires credentials`.
6. There is no approved legal, tax, financial, or retention policy in the repository. Do not imply one.

## 7. Content and publication approval rules

| Content type | Rule | Evidence status |
|---|---|---|
| Homepage contact channels | Use only the real destinations in `src/lib/site-config.ts`: email, phone display/dial, WhatsApp number. | Verified locally |
| Portfolio / selected work | `approved-items` list is intentionally empty; current tiles are explicitly labelled status placeholders. Publish no client name, logo, testimonial, or case study without written permission and a verifiable artifact. | Verified locally |
| Certifications, registrations, statistics | Do not add or imply without an authoritative source and approval from `[authorized owner]`. | Not applicable |
| Pricing, SLA, deadlines, delivery-time promises | Do not create or publish; no approved source exists. | Not applicable |
| Legal/tax/financial claims | Do not create or publish; require an authorized review that does not exist in the repository. | Requires authorization |
| Localized copy (`en`, `hi`, `mr`) | Keep canonical DB tokens stable; translate only display labels. Native-speaker review remains external. | Requires authorization |
| Canonical origin / SEO metadata | Use `NEXT_PUBLIC_SITE_URL`; static `public/llms.txt` must be updated manually on origin change. Live `robots.txt` mismatch is documented in the release audit. | Requires authorization |

## 8. Escalation path to incident runbook

If any of the following occurs, stop routine work and use `INCIDENT_RESPONSE_AND_RECOVERY.md`:

- suspected customer-data exposure or inability to verify owner isolation;
- unexpected `admin` role, anonymous private-route access, or privilege escalation;
- enquiry form failure, database connection failure, auth failure, or domain/SSL failure;
- deployment regression, stale `robots.txt` behavior, or broken localized routes;
- payment/legal/financial implications, or an outage exceeding the owner's tolerance.

Escalation owners to confirm before launch: `[authorized application owner]`, `[authorized Supabase owner]`, `[authorized hosting owner]`, `[authorized email owner]`. No on-call people, phone numbers, RTO/RPO targets, or vendor entitlements are named. Preserve evidence, use the narrowest safe containment, and never disable RLS as a workaround.

## 9. Launch-day checklist

| # | Check | Evidence status |
|---|---|---|
| 1 | Capture the full working tree, including untracked reports, scripts, tests, components, and `.env.example`; do not inspect or print `.env.local`. | Verified locally |
| 2 | Re-run type check, lint, unit tests, and production build on the exact release commit; retain output. | Verified locally |
| 3 | Deploy only from an identified platform revision with a rollback procedure confirmed by `[authorized hosting owner]`; no deploy manifest/CI exists in source. | Requires authorization |
| 4 | Set target-environment variables without exposing values; remember `NEXT_PUBLIC_*` is inlined at build time. | Requires credentials |
| 5 | Identify the linked Supabase project and migration history; do not blindly apply `002` after `003`. Apply `003` in full by the table owner if needed. | Requires credentials |
| 6 | Run the rollback-only SQL suite and built-in `003` verification queries; verify grants, RLS, triggers, and role constraint. | Requires credentials |
| 7 | Configure and test Supabase Auth Site URL, localized redirect allowlist, confirmation, recovery, cookies, and SMTP/templates with authorized accounts. | Requires credentials |
| 8 | Provision the first admin through the secure trusted path; verify no client role input is accepted. | Requires credentials |
| 9 | Test anonymous, `customer`, and `admin` flows across `en`/`hi`/`mr`, including owner isolation and admin status updates. | Requires credentials |
| 10 | Verify final origin: HTTPS, canonical/hreflang, sitemap, `robots.txt`, `llms.txt`; resolve the stale `Disallow: /` finding explicitly. | Requires authorization |
| 11 | Confirm monitoring, alert routing, WAF/rate limiting, backups, and a completed restore test; none is proven by the repository. | Blocked |
| 12 | Confirm portfolio/testimonial permissions, native-speaker copy review, and search-console submissions before claiming launch completeness. | Requires authorization |
| 13 | Do not mark `Verified in production` until the checks above produce production evidence. | Not applicable |

## 10. Record-keeping template

Copy one block per enquiry or project event. Keep it outside the application database unless an approved field exists.

```txt
Date/time (with timezone):
Locale: en | hi | mr
Record type: enquiry | project | project_update | access | deployment | incident
Canonical ID:
Customer/profile ID (or null):
Workflow value: new|reviewing|contacted|converted|closed
Workflow value: enquiry|planning|in_progress|review|completed|on_hold|not_applicable
Owner/operator: [authorized owner]
Action taken:
Evidence reference (id/code/link; no raw personal data):
Credential handling: none | secret kept outside this record
Evidence status: Verified locally | Verified in staging | Verified in production | Requires authorization | Requires credentials | Blocked | Not applicable
Follow-up decision (facts only; no promised time):
Escalation used (if any): none | INCIDENT_RESPONSE_AND_RECOVERY.md
```

## 11. Must NOT be claimed or invented

- Live operations are already running or that any workflow is `Verified in staging` / `Verified in production`.
- Clients, testimonials, logos, case studies, approved portfolio items, certifications, registrations, or verifiable statistics.
- Pricing, legal/tax/financial policy, SLA, response times, delivery deadlines, RTO/RPO, uptime targets, or on-call people.
- Monitoring, alert routing, WAF/rate limits, backups, restore capability, or vendor support entitlements.
- Applied migrations, live RLS/grants/triggers, auth callback URLs, SMTP delivery, templates, or confirmed first-admin provisioning.
- A service-role key value, `.env.local` contents, tokens, raw errors, or copied customer personal data.
- A third role or any client-supplied role value; roles are exactly `customer` and `admin`.
- That the deployed build matches the current source while the documented `robots.txt` mismatch remains unresolved.

## 12. Classification: locally verified vs externally blocked

| Area | Classification | Evidence status |
|---|---|---|
| Contact destinations, locales, public conversion surfaces | Source-read in `src/lib/site-config.ts` and localized dictionaries. | Verified locally |
| Enquiry insert, Zod validation, initial `new`, `customer_id` current user or null, allowlisted feedback | Source-read in `src/actions/auth.ts`, `src/lib/validations.ts`, `src/lib/feedback.ts`. | Verified locally |
| Canonical enquiry/project statuses and role values | Source-read in `src/lib/portal-labels.ts`, `src/lib/validations.ts`, and migration `001_initial_schema.sql`. | Verified locally |
| Admin enquiry review/status update, project create/update/delete, project updates | Source-read in `src/lib/admin-data.ts`, `src/actions/admin.ts`, and admin pages. | Verified locally |
| Customer project/profile scoping in app code | Source-read in customer dashboard pages and `src/lib/profiles.ts`. | Verified locally |
| Build/type/lint/unit/browser/axe evidence | Reported by `reports/phase-4/RELEASE_AUDIT.md` for the local working tree only. | Verified locally |
| Live Supabase project, migration history, RLS, grants, triggers, policies | No live verification performed. | Requires credentials |
| Auth URLs, confirmation/recovery behavior, cookies, SMTP/templates/deliverability | No repository email layer; external state unknown. | Requires credentials |
| First admin and real customer/admin accounts/workflows | External provisioning and accounts not available. | Requires credentials |
| Owner isolation in production | App-side scoping is source-verified; live RLS and account tests are not. | Requires credentials |
| Deployment reproducibility and current deployed revision | No deploy manifest/CI; live `robots.txt` conflicts with source. | Requires authorization |
| DNS, SSL, canonical origin, SEO submission | Read-only evidence only; changes are owner-controlled. | Requires authorization |
| Monitoring, alerting, WAF/rate limiting, backups, restore test, SLA/on-call | No repository evidence or approved procedure. | Blocked |
| Pricing, legal/tax/financial commitments, portfolio approvals | No approved source; publishing would invent commitments or claims. | Not applicable |
