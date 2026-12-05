# Ellixorrr — SEO and Analytics Readiness (Phase 4)

Date: 2026-11-25
Repository: `C:\Users\joshi\ellixorrr`
Release basis: `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` with uncommitted Phase 1–4 work
Scope: Source verification, local gate evidence, and read-only live observations. No search-console submission, analytics container, account, or live setting was created or changed.

**Status vocabulary:** Verified locally · Verified in staging · Verified in production · Requires authorization · Requires credentials · Blocked · Not applicable.

---

## 1. Summary

SEO/AEO/GEO implementation is **source-complete and locally verified**, and the 2026-11-25 read-only recheck confirms that the **currently served** `robots.txt`, `sitemap.xml`, canonical URL and hreflang tags match the current source policy. It is **not** proven that the live build is the current uncommitted source, and no external SEO/analytics setup has been performed. No analytics or search ID was invented.

Status: implementation **Verified locally**; live metadata **Verified in production** (read-only); external submission and real analytics **Requires authorization** / **Requires credentials**.

---

## 2. Source and locally verified SEO implementation

| Capability | Implementation | Status |
|---|---|---|
| Canonical origin | `NEXT_PUBLIC_SITE_URL` authoritative; fallback `https://ellixorrr.dpdns.org` in `src/lib/site-config.ts`. Single helpers `absoluteUrl()` / `absoluteRootUrl()` used everywhere. | Verified locally |
| `robots.txt` | `src/app/robots.ts`: `User-Agent: *`, `Allow: /`, disallow bare + locale-prefixed `auth`/`dashboard`/`admin`, declare sitemap | Verified locally |
| `sitemap.xml` | `src/app/sitemap.ts`: only `/en`, `/hi`, `/mr` with language alternates and `x-default` | Verified locally |
| Metadata base / canonical / hreflang | `src/app/[locale]/layout.tsx`: `metadataBase`, canonical, `en`/`hi`/`mr` + `x-default` alternates | Verified locally |
| Index policy | Layout defaults `robots: { index: false, follow: true }`; homepage `src/app/[locale]/page.tsx` overrides to `index: true, follow: true`; private routes inherit noindex | Verified locally |
| Open Graph / Twitter | `og-image.svg` (1200×630) with locale-aware titles/descriptions; `summary_large_image` Twitter card | Verified locally |
| Structured data | `buildGraph()` JSON-LD per entity in layout; deliberately no invented address, phone, rating or awards | Verified locally |
| `llms.txt` | Static file at `public/llms.txt`; real contact channels and locale URLs; **will not** auto-follow a future origin change | Verified locally |
| Real contact channels | `CONTACT` in `src/lib/site-config.ts` (email, phone, WhatsApp) reused across pages, structured data, and tests | Verified locally |
| i18n content | `en`, `hi`, `mr` dictionaries present; locale routing in `src/i18n/config.ts` | Verified locally |
| SEO tests | `tests/seo.test.ts`, `tests/contact-consistency.test.ts` present; `npx vitest run` → 10 files / 85 tests pass | Verified locally |
| Build | `npx next build` → 44/44 pages | Verified locally |

Privacy note: structured data and public copy contain only facts already present in the brief. No fabricated testimonials, addresses, ratings, or awards were introduced.

---

## 3. Live read-only observations (2026-11-25 recheck)

| URL | HTTP code | Observation | Status |
|---|---|---|---|
| `https://ellixorrr.dpdns.org/` | 307 | Redirect to `/en` | Verified in production |
| `https://ellixorrr.dpdns.org/en` | 200 | Canonical `https://ellixorrr.dpdns.org/en`; hreflang `en`/`hi`/`mr`; `index, follow` | Verified in production |
| `https://ellixorrr.dpdns.org/sitemap.xml` | 200 | Only `/en`, `/hi`, `/mr` | Verified in production |
| `https://ellixorrr.dpdns.org/robots.txt` | 200 | `Allow: /`, disallow `auth`/`dashboard`/`admin`, sitemap declared — matches source | Verified in production |
| Live headers | 200 | `Server: cloudflare`, `x-render-origin-server: Render`, `cf-cache-status: DYNAMIC` | Verified in production |

Historical correction: an earlier same-day reading of live `robots.txt` as `Disallow: /` is **superseded** by the recheck above and must not be reported as current. See `DOMAIN_SSL_EVIDENCE.md` §3.

These observations prove the behavior of the currently served build only. The uncommitted source has not been deployed in this pass.

---

## 4. Analytics status — env-gated, no invented ID

- GTM is rendered only when `NEXT_PUBLIC_GTM_ID` is set (`src/app/[locale]/layout.tsx`, using `@next/third-parties/google`).
- No placeholder GTM ID was added; in environments without the variable the tag is inactive. — **Verified locally**
- No real analytics container ID is present or claimed. — **Not applicable** / **Requires credentials**
- No analytics provider events, dashboards, or data-layer claims were created. — **Not applicable**

To enable analytics, an authorized operator must supply a real container ID in the **target build environment** and rebuild (`NEXT_PUBLIC_*` are inlined at build time). Status: **Requires credentials** / **Requires authorization**.

---

## 5. External blockers (not performed; no claims made)

| Blocker | Detail | Status |
|---|---|---|
| Google Search Console | Property not created/verified; sitemap not submitted; index coverage not reviewed | Requires authorization / Requires credentials |
| Bing Webmaster Tools | Property not created/verified; sitemap not submitted | Requires authorization / Requires credentials |
| Google Business Profile | No setup or verification performed | Requires authorization / Requires credentials |
| Native-speaker copy review | `hi`/`mr` copy is source-complete but has not been reviewed by a native speaker | Requires authorization |
| Lighthouse / PageSpeed | Not run; **no** performance, accessibility, SEO score or field CWV claim is made | Blocked / Requires authorization |
| Field Core Web Vitals | No RUM/CWV collection configured; no field data exists | Blocked |
| Real analytics container | No GTM container ID configured; see §4 | Requires credentials |
| Final-origin lock | Canonical origin must be confirmed by owner after any cutover; `llms.txt` is static | Requires authorization |

Robots and sitemap correctness is necessary but not sufficient for indexing; submission and coverage review are external, authorization-gated steps.

---

## 6. Status summary

| Area | Status |
|---|---|
| Source SEO implementation, tests, local gates | Verified locally |
| Live robots/sitemap/canonical/hreflang (read-only) | Verified in production |
| Analytics code gating | Verified locally |
| Real analytics container / IDs | Requires credentials |
| GSC / Bing / Business Profile setup | Requires authorization / Requires credentials |
| Native-speaker copy review | Requires authorization |
| Lighthouse / field CWV | Blocked |
