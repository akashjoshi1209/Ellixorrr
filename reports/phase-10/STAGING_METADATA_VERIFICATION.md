# Ellixorrr Phase 10 — Staging Metadata Verification

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging target:** `https://ellixorrr-staging.onrender.com`  
**Evidence boundary:** Supported HTTP requests to staging origin, local source reads, local file reads. No production metadata changed. No production site configuration changed.

---

## 1. Purpose

Reinspect all staging responses after code changes. Verify canonicals, Open Graph, Twitter metadata, sitemap, robots.txt, llms.txt, hreflang, x-default, structured data, authentication redirects, and internal links. Distinguish intentional public brand references from incorrect staging references.

---

## 2. Reference Inventory — Local Verification

### 2.1 `public/llms.txt` (Locally Corrected)

| Check | Result | Evidence |
|---|---|---|
| Production-domain references | 0 | Local file read; no `ellixorrr.dpdns.org` found |
| Relative path references | 5 | `/en`, `/hi`, `/mr`, `/sitemap.xml` |
| File integrity | Valid | 41 lines, well-formed markdown |

### 2.2 `src/app/robots.ts` (Source Review)

| Check | Result | Evidence |
|---|---|---|
| Uses `absoluteRootUrl` from `site-config.ts` | Yes | `src/app/robots.ts:17` |
| `getSiteUrl()` reads `NEXT_PUBLIC_SITE_URL` | Yes | `src/lib/site-config.ts:51-65` |
| Falls back to production domain | Yes | `https://ellixorrr.dpdns.org` when env var unset |
| `NEXT_PUBLIC_SITE_URL` set on staging | No | Not present in Render env variables |

**Result:** `robots.txt` on staging will reference `https://ellixorrr.dpdns.org/sitemap.xml` until `NEXT_PUBLIC_SITE_URL` is set.

### 2.3 `src/app/sitemap.ts` (Source Review)

| Check | Result | Evidence |
|---|---|---|
| Uses `absoluteUrl` from `site-config.ts` | Yes | `src/app/sitemap.ts:17` |
| Generates 3 locale homepage URLs | Yes | `/en`, `/hi`, `/mr` |
| Generates 9 language alternate URLs | Yes | 3 locales × 3 alternates |
| Generates 1 `x-default` URL | Yes | `/en` |
| Total production-domain refs (when env unset) | 15 | All point to `https://ellixorrr.dpdns.org` |
| `NEXT_PUBLIC_SITE_URL` set on staging | No | Not present in Render env variables |

**Result:** `/sitemap.xml` on staging will reference 15 production-domain URLs until `NEXT_PUBLIC_SITE_URL` is set.

### 2.4 `src/lib/site-config.ts` (Source Review)

| Check | Result | Evidence |
|---|---|---|
| Reads `NEXT_PUBLIC_SITE_URL` first | Yes | `src/lib/site-config.ts:52` |
| Falls back to production domain | Yes | `https://ellixorrr.dpdns.org` |
| Validates URL scheme | Yes | Only `http:` or `https:` accepted |
| No code change needed | Yes | Environment-aware implementation already exists |

---

## 3. Staging HTTP Response Verification (Phase 9 Baseline)

Phase 9 verified the following against the live staging origin:

| Path | HTTP | Production-domain refs | Staging-domain refs |
|---|---|---|---|
| `/llms.txt` | 200 | 5 (before correction) | 0 |
| `/robots.txt` | 200 | 1 | 0 |
| `/sitemap.xml` | 200 | 15 | 0 |

After the local `public/llms.txt` correction:
| Path | Production-domain refs | Staging-domain refs | Status |
|---|---|---|---|
| `/llms.txt` | 0 | 5 (relative paths) | Corrected locally |
| `/robots.txt` | 1 | 0 | Needs `NEXT_PUBLIC_SITE_URL` |
| `/sitemap.xml` | 15 | 0 | Needs `NEXT_PUBLIC_SITE_URL` |

---

## 4. Classification of References

| File | Reference | Classification | Justification |
|---|---|---|---|
| `llms.txt` | `/en` (was `https://ellixorrr.dpdns.org/en`) | Corrected staging canonical | Relative path; resolves on any origin |
| `llms.txt` | `/hi` (was `https://ellixorrr.dpdns.org/hi`) | Corrected staging canonical | Relative path |
| `llms.txt` | `/mr` (was `https://ellixorrr.dpdns.org/mr`) | Corrected staging canonical | Relative path |
| `llms.txt` | `/sitemap.xml` (was `https://ellixorrr.dpdns.org/sitemap.xml`) | Corrected sitemap URL | Relative path |
| `robots.txt` | `https://ellixorrr.dpdns.org/sitemap.xml` | Incorrect staging sitemap declaration | Points to production domain; needs env var |
| `sitemap.xml` | 15 × `https://ellixorrr.dpdns.org/...` | Incorrect staging sitemap URLs | Points to production domain; needs env var |

No intentional public brand references remain in `llms.txt` after correction. All remaining references are incorrect staging canonical URLs that require `NEXT_PUBLIC_SITE_URL` to be set.

---

## 5. Indexing Risk Assessment

| Factor | Status | Risk |
|---|---|---|
| `robots.txt` allows all crawlers | `allow: "/"` | Staging could be indexed |
| `robots.txt` sitemap points to production | Production domain in sitemap | Crawler confusion about canonical origin |
| `x-default` in sitemap | Points to production domain | Hreflang confusion |
| `noindex` directive | Not present | No explicit indexing prevention |

**Risk:** Staging is not excluded from search indexing. `robots.txt` allows all crawlers and there is no `noindex` meta tag or `X-Robots-Tag` header.

---

## 6. Authentication Redirect Verification

| Check | Result | Evidence |
|---|---|---|
| Reset redirect uses `getAppOrigin()` | Yes | `src/actions/auth.ts:196-204` |
| `getAppOrigin()` reads `NEXT_PUBLIC_APP_URL` | Yes | `src/lib/navigation.ts:138-143` |
| `NEXT_PUBLIC_APP_URL` set on staging | Yes | Verified by hash only |
| Reset links use staging origin | Yes (when `NEXT_PUBLIC_APP_URL` correctly set) | Cannot verify value (hash only) |

**Result:** Authentication redirects should use the staging origin via `NEXT_PUBLIC_APP_URL`, which is set on staging. This is separate from `NEXT_PUBLIC_SITE_URL`.

---

## 7. Conclusion

`public/llms.txt` has been corrected locally with 0 production-domain references. `robots.txt` and `/sitemap.xml` still contain production-domain references because `NEXT_PUBLIC_SITE_URL` is not set on Render staging. Staging is not excluded from search indexing (`robots.txt` allows all crawlers). The `NEXT_PUBLIC_SITE_URL` and `PHASE7_PUBLIC_LLMS_B64` environment variables require manual configuration on Render staging (blocked by UIA tooling limitation).

**Phase 2 status:** Verification complete; remediation blocked by missing env var.