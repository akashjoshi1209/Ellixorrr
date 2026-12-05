# Phase 6 — Live Infrastructure Verification (read-only)

## Scope and evidence window

| Item | Value |
|---|---|
| Target hostname | `ellixorrr.dpdns.org` |
| Target URL | `https://ellixorrr.dpdns.org` (and `http://` for redirect check) |
| Verification window (UTC, ISO 8601) | Start `2026-11-25T09:23:11Z`; end `2026-11-25T09:27:30Z` |
| Verification window (local, ISO 8601) | Start `2026-11-25T14:53:11+05:30`; end `2026-11-25T14:57:30+05:30` |
| Local timezone | `India Standard Time` (UTC+05:30) |
| Method | Unauthenticated public HTTP/HTTPS requests (`curl 8.21.0`, Windows/Schannel), read-only DNS (`nslookup`), read-only TLS (`OpenSSL 3.5.7 s_client`) |
| Mutating actions | None. No DNS, Cloudflare, Render, deployment, account, data, email, or customer action taken. |
| Credentials used | None. No `.env.local` or credential inspected. |

Status labels used: **Verified**, **Partially verified**, **Unverified**, **Requires credentials**, **Requires authorization**, **Blocked**.

---

## 1. Checks table (current observations)

| # | Check | Exact current observation | Status | Limitation |
|---|---|---|---|---|
| 1 | HTTPS root response | `GET/HEAD https://ellixorrr.dpdns.org/` → **307 Temporary Redirect**, `location: /en`. Headers: `Server: cloudflare`, `x-render-origin-server: Render`, `cf-cache-status: DYNAMIC`, `rndr-id: fe0ba515-7cc0-4454`, `alt-svc: h3=":443"; ma=86400`, `Connection: keep-alive`. | Verified | Header provenance is indicative only; does not prove account ownership or deploy revision. |
| 2 | Redirect chain (root) | `curl -L --max-redirs 10`: `url_effective=https://ellixorrr.dpdns.org/en`, `code=200`, `num_redirects=1`, `redirect_url=` (empty). Chain: `/` → 307 `/en` → 200. | Verified | Single-hop chain observed at this time only. |
| 3 | HTTP → HTTPS | `http://ellixorrr.dpdns.org/` → **301 Moved Permanently**, `Location: https://ellixorrr.dpdns.org/`, `Server: cloudflare`, `cf-cache-status: DYNAMIC`. | Verified | Does not prove HSTS; no `Strict-Transport-Security` header observed on checked responses. |
| 4 | Locale redirects `/en`, `/hi`, `/mr` | `/en` → **200**; `/hi` → **200**; `/mr` → **200** (HEAD). All are served directly, no locale redirect beyond the root's 307 to `/en`. Each sets a non-sensitive locale-preference cookie (`ellixorrr-locale=<locale>`, `Path=/`, `Max-Age=31536000`, `SameSite=lax`). Cookies are not reproduced in full; no auth token observed. | Verified | Locale selection by `Accept-Language` not probed; only explicit paths tested. |
| 5 | Common headers on locale pages | `Content-Type: text/html; charset=utf-8`; `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`; `x-powered-by: Next.js`; `x-render-origin-server: Render`; `link: </>; rel=preconnect; crossorigin=""`; two `vary` headers (RSC/Next.js + `Accept-Encoding`); `cf-cache-status: DYNAMIC`. | Verified | Header presence does not prove framework version or deployed commit. |
| 6 | DNS A | `ellixorrr.dpdns.org` → **216.24.57.1** via local resolver, `8.8.8.8`, and `1.1.1.1`. | Verified | Resolver answers were non-authoritative; zone file not read. |
| 7 | DNS AAAA | `nslookup -type=AAAA ellixorrr.dpdns.org` (local and `8.8.8.8`) returned **no AAAA address** (NODATA). | Verified | Absence at time of check; does not prove no IPv6 will be published later. |
| 8 | DNS CNAME / zone | `nslookup -type=CNAME` returned **no CNAME**; SOA returned: primary NS `dns1.digitalplat.org`, hostmaster `hostmaster.digitalplat.org`, serial `2026112302`, refresh `10800`, retry `3600`, expire `604800`, default TTL `300`. | Verified | Zone control/ownership not provable from public DNS. |
| 9 | `www` hostname | `www.ellixorrr.dpdns.org` → **NXDOMAIN** for both A and CNAME queries. | Verified | Only queried names reported. |
| 10 | TLS certificate | Subject `CN=ellixorrr.dpdns.org`; issuer `C=US, O=Google Trust Services, CN=WE1`; SAN `DNS:ellixorrr.dpdns.org` only; validity `NotBefore: Nov 23 09:53:40 2026 GMT`, `NotAfter: Feb 21 10:53:39 2027 GMT`; EC prime256v1, signature `ecdsa-with-SHA256`. | Verified | Valid for the hostname at time of check. Does not prove control of the certificate or DNS zone. |
| 11 | TLS chain / protocol | Chain: leaf → `WE1` (issuer `GTS Root R4`, valid to `Feb 20 14:00:00 2029 GMT`) → `GTS Root R4` (issuer `GlobalSign Root CA`, valid to `Jan 28 00:00:42 2028 GMT`). `Verify return code: 0 (ok)`. Negotiated `TLSv1.3`, cipher `TLS_AES_256_GCM_SHA384`, group `X25519MLKEM768`. No ALPN negotiated in probe. | Verified | Single probe; does not characterize all client paths. |
| 12 | `/robots.txt` status and headers | **200**; `Content-Type: text/plain`; `Cache-Control: public, max-age=0, must-revalidate`; `x-nextjs-cache: HIT`; `Server: cloudflare`; `x-render-origin-server: Render`; `cf-cache-status: DYNAMIC`. | Verified | `x-nextjs-cache: HIT` indicates a cached render, hence the cache-bust and UA checks in row 13. |
| 13 | **CURRENT `/robots.txt` body (conflict resolution)** | Exact body: `User-Agent: *` / `Allow: /` / `Disallow: /auth/` / `Disallow: /dashboard/` / `Disallow: /admin/` / blank line / `Sitemap: https://ellixorrr.dpdns.org/sitemap.xml`. **No `Disallow: /`. No locale-prefixed disallows. No AI-crawler-specific groups.** Re-checked with `Cache-Control: no-cache` + unique `?cb=<ms>` query: identical. Re-checked with Googlebot UA: identical. | Verified | robots.txt is advisory only; it is not an access-control mechanism. |
| 14 | `/sitemap.xml` status and body | **200**; `Content-Type: application/xml`; `Cache-Control: public, max-age=0, must-revalidate`; `x-nextjs-cache: HIT`. Body: `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` with exactly three `<loc>` entries — `/en`, `/hi`, `/mr` (absolute `https://ellixorrr.dpdns.org/...`). No `<xhtml:link rel="alternate">`, no `x-default`, no auth/dashboard/admin URLs. | Verified | Valid XML as returned; no external sitemap validator used. |
| 15 | Canonical + hreflang on `/en` | `<link rel="canonical" href="https://ellixorrr.dpdns.org/en"/>`; alternates `en`→`/en`, `hi`→`/hi`, `mr`→`/mr`; `<meta name="robots" content="index, follow"/>`; `og:url`=`.../en`; title `Ellixorrr — Websites, Applications, Automations &amp; Custom Solutions`. **No `x-default` alternate.** | Verified | Head markup extracted from live HTML; no rendering engine used. |
| 16 | Canonical + hreflang on `/hi` | canonical `.../hi`; alternates `en`/`hi`/`mr` to the same three locale URLs; `robots` `index, follow`; `og:url`=`.../hi`; title `Ellixorrr — वेबसाइटें, एप्लिकेशन, ऑटोमेशन और कस्टम समाधान`. **No `x-default`.** | Verified | Same as row 15. |
| 17 | Canonical + hreflang on `/mr` | canonical `.../mr`; alternates `en`/`hi`/`mr`; `robots` `index, follow`; `og:url`=`.../mr`; title `Ellixorrr — वेबसाइट्स, अ‍ॅप्लिकेशन्स, ऑटोमेशन आणि कस्टम सोल्यूशन्स`. **No `x-default`.** | Verified | Same as row 15. |
| 18 | Public static/SEO assets | `GET/HEAD`: `/og-image.svg` → 200 `image/svg+xml`; `/ellixorrr-emblem.svg` → 200 `image/svg+xml`; `/favicon.ico` → 200 `image/x-icon`; `/llms.txt` → 200 `text/plain; charset=UTF-8`, `etag: W/"74c-1a20d08e340"`, `last-modified: Tue, 24 Nov 2026 10:10:16 GMT`. | Verified | Asset content integrity not compared byte-for-byte with source. |
| 19 | Public auth routes | 200: `/en/auth/login`, `/hi/auth/login`, `/mr/auth/login`, `/en/auth/register`, `/en/auth/forgot-password`, `/en/auth/reset-password` (and bare forms redirect 307 to the `/en/` equivalents). **404**: `/auth/signup`, `/en/auth/signup`, `/auth/sign-up`, `/en/auth/sign-up`. | Verified | Status only; no forms submitted, no auth flow executed. |
| 20 | Protected routes | `/en/dashboard` → 307 to `/en/auth/login?redirectTo=%2Fen%2Fdashboard` (final after `-L`: 200 at login). `/hi/dashboard` → 307 `/hi/auth/login?redirectTo=%2Fhi%2Fdashboard`. `/mr/dashboard` → 307 `/mr/auth/login?redirectTo=%2Fmr%2Fdashboard`. `/en/admin`, `/hi/admin`, `/mr/admin` → analogous 307s. Bare `/dashboard`, `/admin` → 307 to `/en/...`. | Partially verified | Redirect to login is observable; actual authorization rules require authenticated/role test (Requires credentials). |
| 21 | Probed API paths | `/api/health`, `/api/auth/session`, `/api/enquiries` → **404** `text/html; charset=utf-8` (Next.js). | Verified | Absence on these three paths does not prove no API routes exist elsewhere. |
| 22 | Unknown path | `/nonexistent-probe-404` → **307** to `/en/nonexistent-probe-404`. | Verified | Final status after follow not recorded in this pass. |
| 23 | Deployed provenance from headers | Every probed origin response carried `x-render-origin-server: Render`, `Server: cloudflare`, `cf-cache-status: DYNAMIC`, and per-response `rndr-id` (e.g. `420c8a06-cb1c-4b4d` for `/en`). `x-powered-by: Next.js` on HTML routes. **No commit SHA, build ID, or environment identifier exposed.** | Partially verified | Identifies platform/framework only; not a deployed revision or env config. |
| 24 | Deployed vs local source parity — robots | Current live body has **only bare** `/auth/`, `/dashboard/`, `/admin/` disallows. Read-only local `src/app/robots.ts` generates bare **plus locale-prefixed** disallows for `en`/`hi`/`mr`. Observable mismatch. | Partially verified | Local source read is not proof of the deployed revision; a local file may be ahead of what is live. |
| 25 | Deployed vs local source parity — sitemap & hreflang | Live sitemap has no `xhtml:link` alternates; local `src/app/sitemap.ts` emits `alternates.languages` for all three locales plus `x-default`. Live page heads have no `x-default`; local `src/app/[locale]/layout.tsx` emits `"x-default": absoluteUrl("en", "/")`. Observable mismatch. | Partially verified | Same limitation as row 24. |
| 26 | Deployed vs local source parity — `llms.txt` | Live body has sections Services, Contact, Locales, Public Pages, About, Not Included, **no `## Verification`**. Local `public/llms.txt` contains a `## Verification` section. Observable mismatch. Live `last-modified: Tue, 24 Nov 2026 10:10:16 GMT`; local file `LastWriteTime 25-11-26 09:03:49 AM` (local IST). | Partially verified | Same limitation as row 24. |
| 27 | Ownership / account control | Not testable from public HTTP/DNS/TLS. | Unverified | Requires credentials / Requires authorization. |
| 28 | Staging environment, DB, email delivery, Supabase state | Not tested; outside public surface and hard rules. | Requires credentials | No authenticated calls, no provider contact. |
| 29 | Deployment settings, rollback capability, DNS/Cloudflare/Render config | Not inspected or changed. | Requires authorization | No account access used. |

---

## 2. CURRENT robots.txt state — explicit conflict resolution

Conflicting historical observations exist. The **current** state, observed repeatedly during this verification window (plain GET, cache-busted GET with `Cache-Control: no-cache` and unique query string, and Googlebot-UA GET), is:

```
User-Agent: *
Allow: /
Disallow: /auth/
Disallow: /dashboard/
Disallow: /admin/

Sitemap: https://ellixorrr.dpdns.org/sitemap.xml
```

Conclusion: current live policy **allows public crawling**, blocks only the three bare private path prefixes, and declares the sitemap. There is **no `Disallow: /`** and **no locale-prefixed disallow** in the live response.

---

## 3. Comparison with previously reported Phase 4/5 findings (explicitly labelled)

| Topic | Historical context (from repository reports, read-only) | Current observation (this verification) | Difference label |
|---|---|---|---|
| `robots.txt` `Disallow: /` | Phase 4 `DOMAIN_SSL_EVIDENCE.md` §3 and `RELEASE_AUDIT.md` §6 record an earlier same-day `Disallow: /` reading as **superseded**; Phase 5 `DEPLOYMENT_VERIFICATION.md` and `GO_LIVE_AUDIT.md` report live allow-public/disallow-private. | `Allow: /` with only `/auth/`, `/dashboard/`, `/admin/` disallowed; no `Disallow: /`. Confirmed three ways including cache-bust. | **No difference** from the corrected Phase 4/5 state. The stale `Disallow: /` remains historical only and is not the current observation. |
| Locale-prefixed robots disallows | Phase 4 `DEPLOYMENT_RUNBOOK.md` and Phase 5 `DEPLOYMENT_VERIFICATION.md` note live origin lacks locale-prefixed disallows present in source. | Live body again lacks locale-prefixed disallows; local `src/app/robots.ts` still emits them. | **Current observation matches historical Phase 5 drift**; not newly introduced and not resolved. |
| `x-default` hreflang | Phase 5 reports live origin lacks `x-default` present in uncommitted source. | No `x-default` in any of the three live heads; local layout and sitemap still define it. | **Current observation matches historical Phase 5 drift**. |
| Sitemap `xhtml:link` alternates | Phase 5 reports live sitemap lacks alternate links present in source. | Live sitemap contains only three `<loc>` entries, no alternates. | **Current observation matches historical Phase 5 drift**. |
| `llms.txt` `## Verification` block | Phase 5 reports live `llms.txt` lacks the block present in source. | Live body has no `## Verification`; local `public/llms.txt` has it. | **Current observation matches historical Phase 5 drift**. |
| Root / locale statuses | Phase 4 `DEPLOYMENT_RUNBOOK.md` expected `/` 307→`/en`; `/en`,`/hi`,`/mr`,`/sitemap.xml`,`/robots.txt` 200. | Exactly those statuses observed. | **No difference**. |
| Header provenance | Phase 4/5 note `Server: cloudflare`, `x-render-origin-server: Render`, `cf-cache-status: DYNAMIC` as provenance only. | Same headers present on all probed origin responses. | **No difference**. |

These comparisons establish only that the public responses are consistent with the earlier corrected reports. They do **not** prove that the live deployment equals any particular local revision; the source-parity mismatches above remain observable.

---

## 4. Verification limitations (must be read with the table)

- Public HTTP/DNS/TLS observation **cannot prove ownership** of the domain, Cloudflare zone, Render service, or certificate.
- It **cannot prove the deployed commit/revision, build provenance, or environment configuration**. No build ID or commit identifier is exposed; `rndr-id` is a request identifier, not a revision.
- It **cannot prove staging existence or state**, database/Supabase state, RLS behaviour, email/SMTP delivery, or any account-level setting. Those are labelled Requires credentials / Requires authorization and were not attempted.
- DNS results came from recursive resolvers and were non-authoritative; the SOA record was returned but the zone file was not read. No DNS was changed.
- TLS validation confirms hostname validity at this time; it does not prove private key control.
- Status codes were mostly obtained via HEAD; full bodies were read only for `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and the three locale home pages. No forms were submitted and no authenticated session was used.
- `robots.txt` is advisory: its disallows are not enforcement. Protected-route checks observed redirect-to-login only; server-side authorization itself was not exercised.
- A 404 on three probed `/api/*` paths is not evidence that no other API routes exist.
- All observations are point-in-time within the stated window; no continuous monitoring or historical replay was performed.

---

## 5. Bottom line

- **Verified now:** HTTPS/HTTP redirect behaviour, DNS A/AAAA/CNAME/SOA, TLS subject/issuer/SAN/validity/chain, locale route statuses, sitemap and robots bodies, canonical/hreflang alternates on all three locales, public asset availability, public vs login-redirect route behaviour.
- **Current robots.txt is the corrected allow-public policy**; the historical `Disallow: /` reading is not current, including under a cache-bust and a Googlebot UA.
- **Partially verified:** deployed platform/framework from headers; deployed-vs-local source parity — three observable drifts remain (no locale-prefixed robots disallows, no `x-default`, no sitemap alternates, no `llms.txt` verification block).
- **Unverified / Requires credentials / Requires authorization:** ownership, deployed commit, environment config, staging, DB/Supabase, email, and account control.
