# Ellixorrr — Domain / SSL / Live Metadata Evidence (Phase 4)

Date: 2026-11-25
Repository: `C:\Users\joshi\ellixorrr`
Release basis: `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` with uncommitted Phase 1–4 work
Scope: Read-only observations only. No DNS, SSL, CDN, hosting, or external-account change was made.

**Status vocabulary:** Verified locally · Verified in staging · Verified in production · Requires authorization · Requires credentials · Blocked · Not applicable.

---

## 1. Purpose and integrity

This document records read-only observations of the live origin `https://ellixorrr.dpdns.org` and compares them with the current source of truth. No live system was mutated. `.env.local` was not inspected or printed. No credential or secret value appears here.

"Verified in production" below means **a read-only HTTP/DNS observation of the currently served origin**, not verification that the current uncommitted source is what is deployed, and not verification of account ownership, certificate validity chain, or SSL configuration inside the hosting/CDN account.

---

## 2. Table of read-only observations (2026-11-25 recheck)

| # | URL / target | HTTP code | Evidence observed | Status |
|---|---|---|---|---|
| 1 | `https://ellixorrr.dpdns.org/` | 307 | Redirect to `/en` (locale negotiation in `src/proxy.ts`; 307 preserves method) | Verified in production |
| 2 | `https://ellixorrr.dpdns.org/en` | 200 | Rendered localized homepage. Headers: `Server: cloudflare`, `x-render-origin-server: Render`, `cf-cache-status: DYNAMIC` | Verified in production |
| 3 | `https://ellixorrr.dpdns.org/hi` | — | Locale exists and is linked in metadata; not re-fetched in the final recheck queue (see note) | Verified locally (source) |
| 4 | `https://ellixorrr.dpdns.org/mr` | — | Locale exists and is linked in metadata; not re-fetched in the final recheck queue (see note) | Verified locally (source) |
| 5 | `https://ellixorrr.dpdns.org/sitemap.xml` | 200 | Contains only `/en`, `/hi`, `/mr` localized homepages with language alternates | Verified in production |
| 6 | `https://ellixorrr.dpdns.org/robots.txt` | 200 | `User-Agent: *` / `Allow: /` / `Disallow: /auth/` `/dashboard/` `/admin/` / `Sitemap: https://ellixorrr.dpdns.org/sitemap.xml` — **matches current `src/app/robots.ts`** | Verified in production |
| 7 | `https://ellixorrr.dpdns.org/en` (HTML metadata) | 200 | Canonical `https://ellixorrr.dpdns.org/en`; hreflang alternates `en`, `hi`, `mr`; `index, follow` (homepage overrides layout noindex) | Verified in production |
| 8 | DNS `ellixorrr.dpdns.org` | — | Earlier same-day observation: A record `216.24.57.1`, TTL 300. Not re-run in the final recheck; read-only re-check permitted if needed | Verified in production (earlier observation) |
| 9 | Fronting infrastructure | — | `Server: cloudflare` + `x-render-origin-server: Render` + `cf-cache-status: DYNAMIC` on observed responses | Verified in production |

Note on rows 3–4: `/hi` and `/mr` are present in the live sitemap and in metadata alternates; the explicit HTTP-code row in the final recheck set covered `/` and `/en` and the two utility endpoints. Absence of a fresh code row here is not a claim of failure; it is a gap to close in an operator verification pass. Status is recorded conservatively.

The canonical origin used by the source is `NEXT_PUBLIC_SITE_URL`, with fallback `https://ellixorrr.dpdns.org` in `src/lib/site-config.ts`. `NEXT_PUBLIC_APP_URL` separately drives the password-reset redirect origin via `getAppOrigin()` and **never** falls back to Supabase.

---

## 3. Historical note — superseded `robots.txt` observation

An earlier same-day (2026-11-25) observation reported live `robots.txt` as:

```txt
User-agent: *
Disallow: /
```

That observation is **historical and now superseded**. The later read-only recheck on the same date returned the current policy shown in row 6 above, which **matches** `src/app/robots.ts` (`Allow: /`, disallow only `auth`, `dashboard`, `admin`, plus the sitemap declaration). The stale `Disallow: /` value must **not** be repeated as the current state.

However, the discrepancy is evidence that the deployed build can drift from source. Any future deploy must re-verify `robots.txt` against source (see `DEPLOYMENT_RUNBOOK.md` §4.2 and `INCIDENT_RESPONSE_AND_RECOVERY.md` §7). Current status: **Verified in production** (recheck); drift risk **Requires authorization** to eliminate through redeploy.

---

## 4. Items requiring DNS / SSL / hosting-owner authorization

None of the following was changed or verified with account access. All require the named owner.

| Item | Why it matters | Status |
|---|---|---|
| Change any DNS record (A/AAAA/CNAME) for `ellixorrr.dpdns.org` | Would change where traffic lands; only the DNS owner may authorize | Requires authorization |
| Issue, renew, or replace the TLS certificate; confirm validity chain and expiry | Read-only header checks do not prove certificate configuration in the account | Requires authorization / Requires credentials |
| Change Cloudflare settings (SSL mode, caching, proxy on/off, redirects, WAF/rate-limit) | `cf-cache-status: DYNAMIC` is observed, not configured by this pass | Requires authorization |
| Change Render custom domain, service, or deployment configuration | Only inferred from `x-render-origin-server: Render`; ownership unverified | Requires authorization / Requires credentials |
| Add or change the final canonical origin (`NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_APP_URL`) for a new build | `NEXT_PUBLIC_*` values are inlined at build time; a rebuild and redeploy are required | Requires authorization |
| Update static `public/llms.txt` after an origin change | Static file does **not** auto-follow `NEXT_PUBLIC_SITE_URL` | Requires authorization |
| Configure Supabase Auth redirect URLs / Site URL for the final origin | Part of domain cutover; see `RELEASE_AUDIT.md` §12 | Requires authorization / Requires credentials |

DNS/SSL/certificate ownership and final-origin confirmation are classified as authorization-dependent blockers in `RELEASE_AUDIT.md` §11.

---

## 5. Canonical consistency checklist (source of truth = environment, verified on final origin)

- [x] `NEXT_PUBLIC_SITE_URL` is the authoritative canonical origin, with fallback `https://ellixorrr.dpdns.org` (`src/lib/site-config.ts`). — **Verified locally**
- [x] `absoluteUrl()` / `absoluteRootUrl()` are the single source for sitemap, robots `Sitemap:` URL, canonical, hreflang, Open Graph, Twitter and JSON-LD identifiers. — **Verified locally**
- [x] `src/app/sitemap.ts` emits only `/en`, `/hi`, `/mr` with language alternates and `x-default`. — **Verified locally**; live match **Verified in production**
- [x] `src/app/robots.ts` allows public content and disallows only `auth`/`dashboard`/`admin` (bare and locale-prefixed). — **Verified locally**; live match **Verified in production**
- [x] Homepage metadata overrides layout default to `index: true, follow: true`; other `[locale]` routes inherit `index: false`. — **Verified locally**; `/en` live metadata `index, follow` **Verified in production**
- [x] `NEXT_PUBLIC_APP_URL` via `getAppOrigin()` controls password-reset redirect origin; fallback is dev request origin / production app origin, **never** Supabase. — **Verified locally**
- [x] `public/llms.txt` is static and lists `https://ellixorrr.dpdns.org` origins; it must be edited manually on origin change. — **Verified locally**
- [ ] Final production origin confirmed and locked by the owner after any cutover. — **Requires authorization**
- [ ] Full parity recheck (`/`, `/en`, `/hi`, `/mr`, `robots.txt`, `sitemap.xml`, canonical, hreflang, `llms.txt`) on the exact deployed build. — **Requires authorization**

---

## 6. Status summary

| Area | Status |
|---|---|
| Current live routing/headers/metadata/robots/sitemap (read-only) | Verified in production |
| Source implementation of canonical/robots/sitemap | Verified locally |
| DNS A record (earlier same-day read-only observation) | Verified in production (earlier) |
| TLS certificate details / CDN / hosting account configuration | Requires authorization / Requires credentials |
| Any DNS/SSL/hosting change | Requires authorization |
| Final origin lock and post-cutover parity check | Requires authorization |
