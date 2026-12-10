# ELLIXORRR — COMPANY CONTEXT

**Ellixorrr — Persistent company operating knowledge**
**Status:** COMPLETE (baseline)
**Last updated:** 2026-12-08
**Owner:** Hermes (COO)
**Source of truth:** This document + Multica workspace `Ellixorrr` (`935aa501-7ac1-4fa1-88b9-98bfb7fc4036`)

## 1. Identity

Ellixorrr is a technology services and product company that helps small and medium businesses adopt digital systems and automation. It operates a public digital-services website (Next.js 16, React 19, Tailwind 4) and authenticated customer/admin portals.

- **Production site:** `https://ellixorrr.dpdns.org` (configured fallback in `src/lib/site-config.ts`)
- **Staging service:** `ellixorrr-staging` on Render (`srv-dc3cneajnfac73acrk4g`), branch `staging-release`
- **Locales:** `en`, `hi`, `mr`
- **Canonical service values:** `Websites`, `Applications`, `Automations`, `Custom Solutions`
- **Repository:** `C:\Users\joshi\ellixorrr` (branch `master`, HEAD `1c8ebf2`, remote `https://github.com/akashjoshi1209/Ellixorrr.git`)
- **Workspace:** Multica `Ellixorrr`, ID `935aa501-7ac1-4fa1-88b9-98bfb7fc4036`
- **Contact channels (public):** `ellixorrr@gmail.com`, `+91 94040 44607`, WhatsApp `919404044607` (contact destinations only, not credentials)
- **Roles:** exactly `customer` and `admin`

## 2. Business direction (verified from repository docs)

**Services:** AI agent development, business automation (incl. n8n), website development, e-commerce development, application development, custom business software.

**Initial market focus:** Local small and medium businesses in Jalna and surrounding Maharashtra; broader markets after validating the sales and delivery process.

**Long-term vision:** A technology company that helps businesses digitalize operations and eventually creates a connected ecosystem of useful business products.

**Pricing:** No approved pricing source exists. Treat any historical pricing as provisional; verify before quoting to a customer. Do not publish pricing, SLAs, or delivery deadlines without CEO authorization.

**Known clients (discovery targets — status unverified):** Suvarna Creations, Nirmal Family Clinic, Joshi Couriers. Their current relationship status must be audited before assuming they are active customers.

**Known project/product areas:** Ellixorrr company website; Joshi Couriers operational portal + DB migration; Alan local-first AI assistant; Ellix Connect billing SaaS; TTOS v2 restaurant QR ordering; SD Tuition App; Eliy clothing brand; Carpenter invoicing application. Status of each is UNVERIFIED pending project-register audit.

## 3. Release/operational state (verified)

- Repository working tree is uncommitted: 49 modified tracked files + 154 untracked entries (as of Phase 4 audit). A fresh clone would omit reports, scripts, tests, components, libraries, `.env.example`, and QA evidence.
- Production: `NOT READY / NO-GO`; launch authorization `NOT GRANTED`.
- Staging: `CONDITIONALLY READY`.
- Local gates verified: `tsc` exit 0, `eslint` exit 0, vitest 11 files / 87 tests passing, `next build` 44/44 pages (Next.js 16.4.6).
- Live origin `https://ellixorrr.dpdns.org` serves the localized public site; `robots.txt`, `sitemap.xml`, canonical metadata, hreflang match current source policy (stale `Disallow: /` historical finding superseded).
- Live Supabase identity, applied migrations, RLS, auth callbacks, SMTP/templates, first-admin provisioning, real customer/admin workflows, monitoring, backups, restore capability — all UNVERIFIED without external credentials.

## 4. Evidence-status vocabulary (from Business Operations Playbook)

Use these labels only: `Verified locally` · `Verified in staging` · `Verified in production` · `Requires authorization` · `Requires credentials` · `Blocked` · `Not applicable`. These are evidence labels, not workflow values.

Canonical workflow values: enquiry `new|reviewing|contacted|converted|closed`; project `enquiry|planning|in_progress|review|completed|on_hold`; role `customer|admin`.

## 5. How this document is used

Hermes (COO) reads this context before delegating work. When goals change, update this document rather than allowing stale copies to accumulate. Never store secrets, API keys, or credentials here.
