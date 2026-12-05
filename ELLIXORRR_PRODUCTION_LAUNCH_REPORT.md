# Ellixorrr — Production Launch Report (Phase 4)

Date: 2026-11-25  
Release basis: `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`; all Phase 1–4 work remains uncommitted.  
Evidence boundary: local source verification, local gates and browser QA, plus **read-only** checks of the live public origin. No deployment, migration, DNS/SSL change, SMTP change, account creation, live-data edit, commit, push, or external permission change was performed. `.env.local` was never inspected or printed.

Evidence statuses used in the checklist and runbooks: Verified locally; Verified in staging; Verified in production; Requires authorization; Requires credentials; Blocked; Not applicable. “Verified in production” below means only a read-only observation of a public endpoint; it never means the current uncommitted source is deployed.

## 1. Executive summary

Ellixorrr is **locally complete and QA-clean**, but it is **not proven ready for production launch**. The current working tree builds successfully, passes type checking, lint and 85 unit tests, and passed seven-viewport browser QA with 20 route captures, 11 interaction checks, and zero axe violations across seven surfaces. The live public origin `https://ellixorrr.dpdns.org` currently serves the localized site, and a same-day recheck showed that its public `robots.txt`, sitemap, canonical URL and hreflang tags match the current source policy.

Those facts are insufficient for launch. There is no verified deployment target, deployment credential set, or rollback capability; no staging environment; no identified live Supabase project or applied-migration history; no live RLS/grant/trigger verification; no verified Supabase Auth redirect/SMTP configuration; no real customer or admin test accounts; no monitoring, alerting, backup or restore proof; and no provenance tying the live deployment to the current source. The repository contains no deploy manifest or CI pipeline, and every Phase 1–4 artifact is still uncommitted, so a fresh clone would omit critical work.

**Final status: `NOT READY`.** This classification must not be upgraded on the basis of passing local tests alone.

## 2. Release audit

`reports/phase-4/RELEASE_AUDIT.md` records the full inventory and findings. Key points:

- Branch/HEAD: `master` at `1c8ebf2`. No staged changes; all work is uncommitted.
- Final working-tree count: 54 modified tracked files and 233 untracked entries (287 total). The untracked set includes `.env.example`, `PRODUCT.md`, `DESIGN.md`, phase reports, runbooks, tests, libraries, scripts and QA screenshots.
- Preserved invariants: Forest Ledger design system; exact base palette `#171717`, `#06110c`, `#A31C1B`, `#F1F0EB` with derived accessible crimson `#e15553`; locales `en`/`hi`/`mr`; roles `customer` and `admin` only; RLS-first authorization; safe redirect validation; server-side Zod validation; allowlisted feedback codes; existing and new tests.
- An earlier same-day live `robots.txt` observation of `Disallow: /` was superseded by a later recheck matching `src/app/robots.ts`; it is retained as a dated historical note, not reported as current. The recheck removes stale-build evidence but does not prove deployed revision or environment values.
- Release audit classification: locally implemented and source-verified, **not proven production-ready**.

## 3. Environment configuration

- `.env.example` is placeholder-only and declares: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GTM_ID`.
- Phase 1 added `src/lib/supabase/env.ts`, which validates the two public Supabase values when any Supabase client is created and throws a clear error **without echoing the value**. Browser, server and proxy clients use this helper; `tests/supabase-env.test.ts` covers it.
- `SUPABASE_SERVICE_ROLE_KEY` is declared but unused in `src/`. It must remain server-only and must never appear in browser code, CI logs or reports.
- `NEXT_PUBLIC_SITE_URL` is authoritative for canonical, hreflang, Open Graph, Twitter, JSON-LD, sitemap and robots URLs; fallback is `https://ellixorrr.dpdns.org`. `NEXT_PUBLIC_APP_URL` drives password-reset origin through `getAppOrigin()` and never falls back to Supabase.
- `NEXT_PUBLIC_*` values are inlined at build time. Each target environment requires a fresh build with its own values.
- GTM is env-gated by `NEXT_PUBLIC_GTM_ID`; no placeholder ID was introduced.
- No environment value was read from `.env.local`, printed, or written to a report.

## 4. Supabase readiness

`reports/phase-4/SUPABASE_READINESS.md` contains the classification and exact authorized verification sequence.

- `001_initial_schema.sql` is the baseline; `002_security_hardening.sql` is historical; `003_security_hardening.sql` is the authoritative, self-contained, idempotent and transactional hardening migration. `002` must **not** be applied after `003`.
- `003` closes profile-INSERT self-promotion, restricts public enquiry INSERT to `status = 'new'` with caller-owned/null `customer_id` and `created_at = now()`, replaces recursive admin profile policies with `public.is_admin()`, pins `search_path` on six functions, and adds trusted-context INSERT triggers.
- `supabase/tests/003_security_hardening.test.sql` is rollback-only and expects 30 PASS assertions after `003`. It was **not executed**. Its pre/post use, plus read-only verification queries 7.1–7.7, are documented for an authorized operator.
- Roles remain exactly `customer` and `admin`; role is never accepted from client input. First-admin provisioning remains an external, authorized action.
- Live Supabase project identity, migration history, applied policies, grants, triggers, function ownership and backup state are unknown. No migration was applied and no live row was changed.

## 5. Authentication and email readiness

`reports/phase-4/AUTH_EMAIL_READINESS.md` records source behavior and the external configuration checklist.

- `src/actions/auth.ts` uses `signInWithPassword`, `signUp` with `full_name` in `options.data`, `resetPasswordForEmail` with `redirectTo` built from `getAppOrigin()` and `/${locale}/auth/reset-password`, `updateUser` for reset, and `signOut`.
- Failed login preserves only a bounded email identifier, never a password. Unknown error codes collapse to allowlisted feedback. Forgot-password success uses `reset_link_sent`.
- Login redirects admins to `/admin` first, then customers to `/dashboard`, and validates `redirectTo` through `safeRedirectPath()`. This precedence is intentional and avoids bouncing admins through `requireCustomer()`.
- The reset session client accepts PKCE/token-hash/implicit recovery material and strips it from the address bar after establishing the recovery session.
- There is **no repository email layer**, SMTP configuration or template set. Site URL, localized redirect allowlist, confirmation/recovery settings, cookie settings, sender identity, templates, link expiry and rate limits require Supabase/email-owner access.
- Stale historical claims were corrected with dated notes: `docs/phase4-stage1-report.md` no longer implies `src/lib/email.ts` exists, and `reports/STAGE_2D_REPORT.md` no longer presents the Supabase-origin reset target as current.
- No real customer/admin account was available, so live signup, confirmation, login, logout, forgot/reset, role redirect and owner-isolation tests remain unverified.

## 6. Staging deployment

No staging environment was identified, created, or deployed to. No staging credentials, platform manifest or CI pipeline exist in the repository.

The authorized sequence is documented in `reports/phase-4/DEPLOYMENT_RUNBOOK.md`: capture the complete working tree including untracked files, re-run all four gates on the exact release candidate, set target-specific variables **without printing them**, produce a fresh build so `NEXT_PUBLIC_*` is inlined for staging, deploy through a verified platform procedure, then run the post-deploy HTTP/SEO/functional checks and re-run browser QA and axe against the deployed origin. Status: **Requires authorization** and **Requires credentials**; nothing was executed.

## 7. Production deployment assessment

No production deployment was performed. Read-only headers show `Server: cloudflare`, `x-render-origin-server: Render` and `cf-cache-status: DYNAMIC`, but platform ownership and the deployed revision cannot be proven from the repository. The live public site responding does not establish that the current uncommitted source is deployed or that environment values are correct.

Autonomous deployment is **not authorized**: target, gates for the exact release candidate, credentials, no-push requirement, rollback capability and absence of unapproved external changes were not all positively verified. In particular, no rollback path is proven. An authorized operator must explicitly accept the release before any deployment; see `reports/phase-4/DEPLOYMENT_RUNBOOK.md` sections 0, 2 and 5.

## 8. Domain and SSL verification

`reports/phase-4/DOMAIN_SSL_EVIDENCE.md` records the read-only evidence:

- `https://ellixorrr.dpdns.org/` returned a `307` redirect to `/en`; `/en` returned `200` with Cloudflare/Render headers.
- `/sitemap.xml` returned `200` with exactly `/en`, `/hi` and `/mr`.
- `/robots.txt` returned `Allow: /`, disallowed `/auth/`, `/dashboard/` and `/admin/`, and declared the sitemap. This matches `src/app/robots.ts`. The earlier `Disallow: /` reading is historical and superseded.
- Live `/en` metadata contained the canonical URL and `en`/`hi`/`mr` hreflang alternates with `index, follow`.
- An earlier same-day DNS observation showed A record `216.24.57.1` with TTL 300.

Certificate details, CDN settings, hosting custom-domain configuration, DNS ownership and final-origin lock require the DNS/hosting owner. `public/llms.txt` is static and must be edited manually if the origin changes. No DNS, SSL, CDN or hosting setting was changed.

## 9. SEO and analytics readiness

`reports/phase-4/SEO_ANALYTICS_READINESS.md` records implementation and blockers:

- Source-verified: centralized canonical origin helpers, localized metadata, hreflang alternates and `x-default`, public-homepage `index, follow` with private routes `noindex`, Open Graph image, JSON-LD without invented facts, `robots.ts`, `sitemap.ts`, static `llms.txt`, real contact channels in `src/lib/site-config.ts`, and SEO/contact-consistency tests.
- Live read-only checks confirmed current `robots.txt`, sitemap and `/en` metadata behavior. This does not prove deployed provenance.
- GTM is inactive unless a real `NEXT_PUBLIC_GTM_ID` is supplied in the build environment. No tracking ID, analytics provider, event schema or dashboard was invented.
- Google Search Console, Bing Webmaster Tools and Google Business Profile setup, native-speaker review of Hindi/Marathi copy, Lighthouse/PageSpeed and field Core Web Vitals all remain external and unperformed.

## 10. Monitoring and diagnostics

`reports/phase-4/MONITORING_AND_DIAGNOSTICS.md` and `INCIDENT_RESPONSE_AND_RECOVERY.md` are present. Existing source-level diagnostics are privacy-safe: `safeRedirectPath()`, allowlisted feedback codes, `mapAuthErrorToCode()`, and request-scoped enquiry transport classification from HEAD `1c8ebf2` that logs only an uppercase code, bounded HTTP status and allowlisted transport category. Supabase env failures throw value-free errors.

Explicit gaps: no health/readiness/liveness route, no `error.tsx`/`global-error.tsx`, no `instrumentation.ts`, no Web Vitals hook, no monitoring provider, no alert routing, no WAF/rate-limit evidence, no backup or restore proof. A minimum operator-configured alert matrix is documented with `[authorized owner]` placeholders. Logs and alerts must contain only allowlisted codes, bounded values and aggregate counts — never raw errors, emails, tokens, submitted values or personal data.

## 11. Backup and recovery

No backup schedule, retention policy, restore owner, successful restore test or RTO/RPO target exists in the repository or was verified externally. `INCIDENT_RESPONSE_AND_RECOVERY.md` section 9 defines safe recovery steps — declare the recovery point with the data owner, stop writes if safe, restore into an isolated target first, verify records and RLS, then resume traffic — without claiming that any of it currently works. Deployment rollback is separately contingent on platform capability and remains blocked until confirmed.

## 12. Business operations

`ELLIXORRR_BUSINESS_OPERATIONS_PLAYBOOK.md` defines source-grounded operating rules without claiming live operations are running. Enquiry statuses are `new`, `reviewing`, `contacted`, `converted`, `closed`; project statuses are `enquiry`, `planning`, `in_progress`, `review`, `completed`, `on_hold`. Public enquiries enter with `status = 'new'`, admins triage and manage projects, and customers can read only their own projects and profiles. The playbook covers daily/weekly/monthly cadence, access rules, privacy, content-approval rules, launch-day checks, record-keeping templates and escalation to the incident runbook.

The portfolio approved-items list remains empty. No client, testimonial, logo, certification, registration, statistic, success story, pricing, deadline or legal/tax/financial policy was invented. First-admin provisioning and real account testing remain external blockers.

## 13. Security assessment

Locally verified protections include: fail-fast Supabase public-env validation; no service-role usage in app code; RLS-first data access; exactly two roles with no client-supplied role input; admin-first login redirect with safe local-path validation; server-side Zod validation; allowlisted feedback codes and raw-error redaction; locale-safe navigation; and privacy-safe enquiry diagnostics. `003_security_hardening.sql` is authored to close the known profile-INSERT escalation and recursion issues, but has not been applied or live-verified.

Unverified security controls: live RLS/grants/triggers/function ownership, live owner isolation, auth callback allowlist, SMTP delivery, WAF/rate-limit configuration, monitoring/alert routing, and backup integrity. No credential value was exposed in any artifact; a pattern scan of the new and updated Markdown deliverables found no secret-pattern hits.

## 14. Performance results

No Lighthouse, PageSpeed, RUM or field Core Web Vitals measurement was performed on the local or live origin, so no performance score or timing claim is made. The production build completed successfully and generated 44/44 pages; browser QA at seven widths from 360px to 1920px reported `horizontalOverflow: false` on every captured homepage and no failed requests or console errors in the captured route set. These are build/layout observations, not performance certification.

## 15. Browser and functional QA

The local production server ran on `http://localhost:3002` and was stopped after QA. Evidence is in `reports/phase-4/browser-qa/`:

- Seven viewport captures: 360, 390, 430, 768, 1024, 1440 and 1920px.
- 20 route captures across localized public, auth and anonymous-protected surfaces; 11 interaction checks.
- Every viewport capture reported one `h1`, the expected `htmlLang`, no horizontal overflow and no console errors or failed requests in the captured set.
- `axe-results.json` reported `total_violations: 0` across desktop/mobile `en`/`hi`/`mr` homepages and `/en/auth/login?error=invalid_credentials`.
- Authenticated customer/admin journeys, real email delivery and live owner isolation were **not** tested because no authorized accounts or configured email path were available.

## 16. Files created and modified

Key Phase 4 files created:

- `src/lib/supabase/env.ts`; `tests/supabase-env.test.ts`.
- `reports/phase-4/RELEASE_AUDIT.md`, `SUPABASE_READINESS.md`, `AUTH_EMAIL_READINESS.md`, `DEPLOYMENT_RUNBOOK.md`, `DOMAIN_SSL_EVIDENCE.md`, `SEO_ANALYTICS_READINESS.md`, `MONITORING_AND_DIAGNOSTICS.md`.
- `reports/phase-4/browser-qa/qa-results.json`, `axe-results.json`, `run_axe_check.py` and the associated PNG captures.
- `INCIDENT_RESPONSE_AND_RECOVERY.md`; `ELLIXORRR_BUSINESS_OPERATIONS_PLAYBOOK.md`; this report.
- `PRODUCTION_READINESS_CHECKLIST.md` was rewritten with the dated Phase 4 assessment and approved status vocabulary.

Key files modified for Phase 4: `README.md` (env contract and runbook links), `src/lib/supabase/client.ts`, `server.ts`, `proxy.ts` (validated env helper), plus dated correction notes in `docs/phase4-stage1-report.md`, `reports/STAGE_2D_REPORT.md` and `supabase/README.md`. Earlier Phase 1–3 modifications and untracked artifacts remain intact.

Final Git state: 54 modified tracked files, 233 untracked entries, 287 total entries; no staged changes. Because the handoff is the working tree itself, any commit, archive or deploy must explicitly include untracked files and must exclude `.env.local`.

`PRODUCT.md` and `DESIGN.md` were left unchanged: Phase 4 added operational and environment hardening, not a product-scope or visual-system decision requiring a change to those documents.

## 17. Tests and actual results

Final gates were re-run from the repository root after all Phase 4 edits:

| Gate | Command | Actual result |
| --- | --- | --- |
| Type check | `npx tsc --noEmit` | Clean, no diagnostics. |
| Lint | `npx eslint src/ tests/` | Clean, no diagnostics. |
| Unit tests | `npx vitest run` | 10 files passed, 85 tests passed (Vitest 5.1.0, 602ms). |
| Production build | `npx next build` | Next.js 16.4.6 Turbopack build compiled successfully; TypeScript finished; 44/44 static pages generated; no build error. |

Earlier Phase 4 records preserve the pre-env-hardening baseline of 9 files / 76 tests. The rollback-only SQL suite with 30 expected PASS assertions was **not** executed; no live database was available or authorized. Live authenticated QA and deployed-origin browser QA remain unperformed.

## 18. External dependencies and blockers

- **Supabase:** identify the intended project and migration history; verify policies, grants, triggers, function ownership and role constraint; apply `003` in full only if needed; run the pre/post rollback-only 30-assertion suite; never re-apply `002` after `003`.
- **Auth/email:** configure Site URL, redirect allowlist for all locales and reset paths, confirmation/recovery behavior, cookie settings, real SMTP provider, sender identity, templates, link expiry and rate limits.
- **Accounts:** provision the first admin securely and provide authorized real customer/admin test accounts.
- **Deployment:** confirm platform ownership, target, credentials, build-time environment values and rollback capability; no staging or production deployment was performed.
- **Domain/SSL:** confirm DNS/certificate/CDN/hosting ownership and final canonical origin; update static `llms.txt` if the origin changes.
- **SEO/analytics:** GSC/Bing/Business Profile access, native-speaker `hi`/`mr` copy review, a real GTM container if analytics is desired, and Lighthouse/CWV measurement on the deployed origin.
- **Operations:** confirm alert owners and routing, monitoring provider, WAF/rate-limit configuration, backup scope/retention and a successful restore test.
- **Git:** include all untracked files in the eventual commit or archive; never commit `.env.local`.
- **Content:** written permission and verifiable artifacts before publishing portfolio, testimonial, logo, certification, registration or statistic content.

## 19. Final release decision

**Final status: `NOT READY`.**

Rationale: local implementation and QA evidence is strong, and read-only live public metadata now matches source, but deployment provenance, staging verification, live Supabase/Auth/email state, authenticated role and owner-isolation behavior, monitoring, backup/restore and external account ownership are all unverified. The release candidate is also still an uncommitted working tree with 233 untracked entries. Passing local gates cannot substitute for those checks.

Go-live instructions for the authorized owner:

1. Capture the complete working tree including untracked files; exclude `.env.local`. Commit or archive the exact candidate and record its identifier.
2. Re-run all four gates on that exact candidate and re-run browser QA and axe; do not proceed on a different revision.
3. Identify the Supabase project and migration history; run the rollback-only suite before migration; apply `003` in full if needed; rerun the suite expecting 30 PASS; complete read-only verification 7.1–7.7. Do not apply `002` after `003`.
4. Configure Supabase Auth URLs, confirmation/recovery, cookies and real SMTP/templates; provision the first admin through a trusted path.
5. Set target-specific environment values without printing them; build staging fresh; deploy staging through a verified procedure with confirmed rollback; complete authenticated QA, owner-isolation tests and live enquiry submission.
6. Confirm DNS/SSL/canonical parity, update static `llms.txt` if the origin changed, and configure monitoring, alert owners and backup/restore proof.
7. Deploy production only after steps 1–6 pass and the authorized owner explicitly accepts the release; verify public routes, metadata, auth boundaries, functional flows and browser/axe QA on the deployed origin.
8. Complete optional external SEO/analytics setup and native-speaker copy review; then reassess and issue a new dated release decision.

Until those steps are evidenced, this report, `PRODUCTION_READINESS_CHECKLIST.md` and `reports/phase-4/RELEASE_AUDIT.md` must remain the controlling launch records.
