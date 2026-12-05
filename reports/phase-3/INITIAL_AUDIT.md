# Ellixorrr Phase 3 — Initial Audit

**Date:** 2026-11-25  
**Scope:** Read-only repository audit before Phase 3 business-readiness work.  
**Constraints:** No deploy, commit, push, migration, live-data change, credential disclosure, or external account change. Phase 1 and Phase 2 changes remain uncommitted in the working tree at `HEAD 1c8ebf2`.

## 1. Method and evidence base

- Reviewed the working tree directly because no `.codegraph/` index exists at the repository root.
- Used three independent read-only subagents covering (a) conversion/SEO, (b) portals/data/auth, and (c) documentation/QA tooling.
- Inspected source, tests, scripts, migrations, reports, and documentation. Did not read `.env.local` values or contact live Supabase.
- Phase 2 baseline: `reports/visual-transformation/BROWSER_QA.md` and `reports/visual-transformation/qa/qa-results.json` record passing checks at 360, 390, 430, 768, 1024, 1440, and 1920 px.

## 2. What is already sound

- Forest Ledger design tokens and responsive structure are implemented; base colors are `#171717`, `#06110c`, `#A31C1B`, and `#F1F0EB` with derived accessible crimson `#e15553` in `src/app/globals.css:13`.
- Public pages are server-first; mutations use Server Actions; Supabase publishable keys only are exposed to browser code (`src/lib/supabase/client.ts:1-21`, `src/lib/supabase/server.ts:7-14`).
- Server-side Zod validation exists in `src/lib/validations.ts`; feedback codes are allowlisted and localized in `src/lib/feedback.ts:19-58,156-175`.
- Two roles only: `customer` and `admin` (`src/lib/supabase/types.ts:13`, `supabase/migrations/001_initial_schema.sql:25`). Role is derived from the authenticated profile, never from client input (`src/lib/profiles.ts:9-11,30-51`).
- Admin pages/actions call `requireAdmin`; customer pages call `requireCustomer`; project detail is owner-scoped (`src/app/[locale]/dashboard/projects/[id]/page.tsx:43-48`).
- Redirect validation is strict (`src/lib/navigation.ts:90-120`) and tested (`tests/security.test.ts:150-206`).
- Sitemap contains only the three localized homepages with reciprocal hreflang alternates (`src/app/sitemap.ts:19-29`); private routes inherit `noindex` and are separately disallowed in `robots.ts`.
- No tracked real credential was found. `.env.example:10-29` contains placeholders only; `.gitignore:33-35` ignores `.env.local`.
- The contact form already has labels, `aria-required`, `aria-invalid`, `aria-describedby`, inline `role="alert"` errors, first-invalid focus, and a pending state (`src/components/sections/ContactCTA.tsx:189-380`).
- `Work` deliberately contains clearly labeled placeholders and no invented clients, testimonials, or outcomes (`src/components/sections/Work.tsx:10-13,24-59`).

## 3. Conversion and enquiry findings

| Priority | Finding | Evidence | Safe local action |
| --- | --- | --- | --- |
| P1 | Header “Start a project” goes to login while hero/contact CTAs go to `#contact`, creating an inconsistent conversion path. | `src/components/nav/SiteHeader.tsx:164-191`; `src/i18n/locales/en.ts:14`; `src/components/sections/Hero.tsx:61-67` | Point header CTA to `#contact`; keep account access in the account nav. |
| P1 | Stale contact copy says submission “is being connected” although server-side persistence is implemented. | `src/i18n/locales/en.ts:196`; `src/actions/auth.ts:243-281` | Replace with factual next-step and data-use copy in all locales. |
| P1 | Success feedback confirms receipt but says nothing about the follow-up channel; no data-use note exists. | `src/i18n/locales/en.ts:162-165,189-196,369`; `src/components/sections/ContactCTA.tsx:145-185` | Add localized copy: we follow up using the supplied email; urgent users can use WhatsApp/phone; details are stored to answer the enquiry. Do not invent an SLA. |
| P2 | Service rows have an “learn more” arrow affordance but are not links. | `src/components/sections/Services.tsx:34-61` | Make each row an in-page contact link with an explicit accessible name, or remove the arrow. |
| P2 | “Selected work” still contains proof-shaped tiles and one line claims prototypes “show our craft” without a linked artifact. | `src/components/sections/Work.tsx:24-59`; `src/i18n/locales/en.ts:134-159` | Reframe as portfolio status, remove implied proof, and add explicit publication criteria. |
| P2 | Some capability copy reads as an outcome promise rather than a capability statement. | `src/i18n/locales/en.ts:31-32,43-45,54-67,205`; `public/llms.txt:3,31`; `public/og-image.svg:13` | Treat as positioning unless permissioned evidence exists; soften only where a factual rewrite is available in all three locales. |
| P2 | Contact values are duplicated across components, schema, and AI text. | `src/components/sections/ContactCTA.tsx:16-18`; `src/components/sections/SiteFooter.tsx:84-97`; `src/lib/structured-data.ts:70-71,130-131`; `public/llms.txt:14-16,20-27` | Centralize real contact constants in `src/lib/site-config.ts`; derive schema values from them. |

## 4. Portfolio and proof findings

- There is no portfolio content inventory. Public proof must remain empty until real, permissioned material exists.
- `PORTFOLIO_CONTENT_INVENTORY.md` should record the empty state, required fields, permission checks, allowed statuses (client/personal/demo), and an explicit prohibition on fabricated metrics or testimonials.
- `Work.tsx` can be made honest without new assets by labeling all three tiles as status slots rather than case studies and adding a publication standard.
- No client logos, testimonials, certifications, registrations, statistics, or success stories may be introduced during Phase 3.

## 5. Customer/admin portal findings

| Priority | Finding | Evidence | Safe local action |
| --- | --- | --- | --- |
| P1 | Admin project update/delete Server Actions exist but have no UI. | `src/actions/admin.ts:82-159`; `src/app/[locale]/admin/projects/page.tsx:2,81,178-237`; `PRODUCT.md:46-51` | Add localized edit/delete controls; add no-match checks to the actions. |
| P1 | `project_updates` can be read but not authored in-app. | `supabase/migrations/001_initial_schema.sql:55-63,318-327`; `src/app/[locale]/dashboard/page.tsx:43-47`; `src/app/[locale]/dashboard/projects/[id]/page.tsx:43-48` | Add an admin-only insert action and minimal authoring UI using `requireAdmin(...).id`; rely on existing RLS. |
| P1 | Admin enquiries show status but hide the submitted phone, business name, and description. | `src/lib/admin-data.ts:36-47,149-153`; `src/app/[locale]/admin/enquiries/page.tsx:159-190` | Render the selected fields in an expandable, localized detail panel. |
| P1 | Customer dashboard/projects ignore query errors and show “no projects” on failure. | `src/app/[locale]/dashboard/page.tsx:43-49`; `src/app/[locale]/dashboard/projects/page.tsx:34-40` | Track `failed` and render existing `PortalError`. |
| P1 | Project detail turns any query error into `notFound()`. | `src/app/[locale]/dashboard/projects/[id]/page.tsx:43-52` | Treat `PGRST116` as not found; other errors as retryable. |
| P1 | Profile email is editable but only the profile table is updated, not Supabase Auth. | `src/actions/auth.ts:288-323`; `src/app/[locale]/dashboard/profile/page.tsx:83-98` | Make it read-only and stop writing it from the profile action; explain login email is managed by authentication. |
| P2 | Raw English status, service, and role values are rendered in localized portals. | `src/app/[locale]/dashboard/page.tsx:71-81,145-147`; `src/app/[locale]/dashboard/projects/[id]/page.tsx:100-121`; `src/app/[locale]/admin/projects/page.tsx:159-163,217-231`; `src/app/[locale]/admin/enquiries/page.tsx:169-184`; `src/app/[locale]/admin/customers/page.tsx:92-101` | Add shared label helpers plus dictionary keys for all project statuses, enquiry statuses, services, and roles. |
| P2 | Admin customers page renders a duplicate hardcoded empty state. | `src/app/[locale]/admin/customers/page.tsx:72-77,115-119` | Delete the hardcoded block. |
| P2 | Admin create form omits dates that the detail page and schema support. | `src/lib/validations.ts:125-144`; `src/app/[locale]/admin/projects/page.tsx:81-171`; `src/app/[locale]/dashboard/projects/[id]/page.tsx:140-155` | Add optional date inputs and normalize values for PostgreSQL `date`. |
| P2 | Login honours `redirectTo` before role routing, allowing an admin-path bounce for customers. | `src/actions/auth.ts:105-114`; `src/lib/profiles.ts:70-83` | Suppress role-incompatible redirects; authorization still remains server-side. |
| P2 | Admin update/delete do not verify an affected row. | `src/actions/admin.ts:102-158` | Use `.select("id").single()` and map no-match to existing error codes. |
| P2 | Dates use server locale rather than route locale. | `src/app/[locale]/dashboard/page.tsx:200-206`; `src/app/[locale]/dashboard/projects/[id]/page.tsx:131-153,193-199`; `src/app/[locale]/admin/enquiries/page.tsx:187-190`; `src/app/[locale]/admin/customers/page.tsx:104-107` | Centralize `formatDate(value, locale)` with `en-IN`/`hi-IN`/`mr-IN`. |

## 6. Accessibility and localization findings

- Homepage Suspense fallback is hardcoded English and not announced: `src/app/[locale]/page.tsx:34`.
- Footer contact affordances use English WhatsApp/email text in all locales: `src/components/sections/SiteFooter.tsx:84-97`.
- Language switcher uses `aria-current="true"` instead of `aria-current="page"`: `src/components/nav/LanguageSwitcher.tsx:66`.
- Mobile drawer restores focus on Escape but not on X-button or nav-link close: `src/components/nav/SiteHeader.tsx:92-105,132,222-242`.
- Devanagari line-height token exists but is unused: `src/app/globals.css:68-72`; display utilities at `:78-102` use tighter line heights.
- Several dictionary quality issues were reported: `src/i18n/locales/hi.ts:359` (`पूछतछ`), `src/i18n/locales/mr.ts:167` (`माऱ्या`), `mr.ts:303` (`आजारी कोणताही प्रोजेक्ट नाही`), and `mr.ts:43` awkward wording.
- Admin tables lack `scope="col"`; enquiry status selects reuse the same accessible name across rows.
- Auth/profile/admin forms use `noValidate` without inline field errors; top banners still provide localized allowlisted feedback.
- Existing shape tests (`tests/locales.test.ts:16-42`) do not catch mistranslations or hardcoded English.

## 7. SEO, performance, and metadata findings

- `robots.ts:18-24` disallows `/auth/`, `/dashboard/`, `/admin/`, but actual private routes are locale-prefixed under `/[locale]/...` (`src/proxy.ts:169-175`). Add explicit localized disallows.
- Historical SEO reports claim AI-crawler disallow rules (`reports/PHASE_4_AEO_GEO_REPORT.md:31,47-55`; `reports/FINAL_SEO_AEO_GEO_IMPLEMENTATION_REPORT.md:92`) while current code allows all crawlers. Reconcile documentation rather than silently introducing an unapproved policy.
- Social preview is SVG-only and English-only; Twitter image has no alt/dimensions; metadata uses bare locale codes (`src/app/[locale]/layout.tsx:46-67`; `public/og-image.svg`).
- Structured data service names/descriptions are English for every locale despite `inLanguage: locale` (`src/lib/structured-data.ts:29-54,96-108,117-132`).
- Add `metadataBase`, `x-default` hreflang, localized structured data, and Twitter image alt/dimensions where safe.
- No new analytics provider or unverified tracking ID should be introduced. GTM remains env-gated (`src/app/[locale]/layout.tsx:83-91`).

## 8. Documentation, configuration, and QA-tooling findings

- `DESIGN.md:19` says `crimson-bright = #c93534`; source is `#e15553` (`src/app/globals.css:13`). Update the design doc.
- `reports/visual-transformation/BROWSER_QA.md:22-28` H1 line-heights contradict `qa/qa-results.json:20,63,149,192,237,282`; JSON values are authoritative (`47.04`, `63.2218`, `84.2957`, `117.6`, `117.6` px).
- `README.md` omits `ELLIXORRR_BASE_URL`, Python/Playwright/Chrome prerequisites, local axe path, Supabase runtime requirements, and two-origin configuration (`README.md:34-49,141-155`; `scripts/capture_visual_qa.py:25-33`; `scripts/audit_a11y.py:8`; `src/lib/navigation.ts:131-143`; `src/lib/site-config.ts:17-43`).
- `supabase/README.md:39-48` mentions only `001_initial_schema.sql`; migrations `002` and `003_security_hardening.sql` need documentation and live verification.
- Phase 1/2 artifacts are untracked; a fresh clone would omit `.env.example`, `PRODUCT.md`, `DESIGN.md`, reports, and screenshots. No commit is permitted in this phase, so document the handoff requirement.
- Available commands: `npx tsc --noEmit`, `npx eslint src/ tests/`, `npx vitest run`, `npx next build`; browser capture via `ELLIXORRR_BASE_URL=http://localhost:3001 python scripts/capture_visual_qa.py`.

## 9. External dependencies that cannot be resolved locally

1. Applying and verifying migrations `002`/`003` in the live Supabase project; RLS effectiveness, `public.is_admin()` ownership privileges, trigger coverage, and policy inventory.
2. Provisioning and safeguarding the first admin account.
3. Supabase Auth email confirmation, SMTP delivery, recovery-link format, redirect allowlist, and cookie naming.
4. Live data shape matching hand-written types; authenticated customer/admin QA with real authorized accounts.
5. Rate limiting/WAF/abuse controls for public enquiry, login, and registration.
6. Deployment values for Supabase URL/key, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_APP_URL`, GTM, and any domain/DNS/SSL/search-console work.
7. Native-speaker review of translated copy and permissioned portfolio material.
8. Any branded email/domain, physical address, testimonial, certification, registration, or statistic must be supplied and authorized before publication.

## 10. Phase 3 decision record

- Preserve Forest Ledger and the exact base palette; no redesign.
- Preserve two roles, existing Supabase Auth architecture, RLS-first authorization, Zod validation, allowlisted feedback, and existing tests.
- Prefer honest capability/status language over proof-shaped claims.
- Implement only repository-side improvements. Document external blockers instead of bypassing them.
- Do not deploy, commit, push, migrate, create users, alter live data, expose credentials, or contact external services.
