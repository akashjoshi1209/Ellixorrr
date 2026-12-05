# Ellixorrr Phase 8 — Staging Metadata and Domain Isolation

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging target:** `https://ellixorrr-staging.onrender.com`  
**Evidence boundary:** supported HTTP fetches against the staging origin, source reads, UIA text-tree observations. No source code was changed to fix metadata during Phase 8. No production site configuration was changed.

---

## 1. Purpose

Investigate production-domain references in staging metadata, confirm environment-specific URL behavior, and verify that staging identifies itself as staging (not production). Distinguish legitimate external references from incorrect staging canonical URLs.

---

## 2. Staging Metadata Production-Domain References (Observed)

Phase 7 HTTP fetches against `https://ellixorrr-staging.onrender.com` returned the following:

| Path | HTTP | Bytes | Production-domain refs | Staging-domain refs | Production domain |
|---|---|---|---|---|---|
| `/llms.txt` | 200 | 2,197 | 5 | 0 | `ellixorrr.dpdns.org` |
| `/robots.txt` | 200 | 328 | 1 | 0 | `ellixorrr.dpdns.org` |
| `/sitemap.xml` | 200 | 1,335 | 15 | 0 | `ellixorrr.dpdns.org` |

All three files were served from the staging service. Each still contains references to `ellixorrr.dpdns.org` (production domain) and none contains `ellixorrr-staging.onrender.com` (staging domain).

**Breakdown:**

### `/llms.txt` — 5 production-domain references
- Line 20: `English: https://ellixorrr.dpdns.org/en`
- Line 21: `Hindi: https://ellixorrr.dpdns.org/hi`
- Line 22: `Marathi: https://ellixorrr.dpdns.org/mr`
- Line 26: `Homepage: https://ellixorrr.dpdns.org/en (also /hi, /mr)`
- Line 27: `Sitemap: https://ellixorrr.dpdns.org/sitemap.xml`

Source: `public/llms.txt` — staged through `PHASE7_PUBLIC_LLMS_B64` during the Render build. This is a static file, not generated from environment configuration.

### `/robots.txt` — 1 production-domain reference
- Sitemap declaration points to `https://ellixorrr.dpdns.org/sitemap.xml`

Source: `src/app/robots.ts` — generates `/robots.txt` using `absoluteRootUrl("/sitemap.xml")`, which resolves from `NEXT_PUBLIC_SITE_URL` with fallback `https://ellixorrr.dpdns.org`.

### `/sitemap.xml` — 15 production-domain references
- 3 locale homepage URLs (`/en`, `/hi`, `/mr`)
- 3 language alternate URLs per locale (9 total)
- 1 `x-default` URL
- All 15 point to `https://ellixorrr.dpdns.org` instead of the staging origin

Source: `src/app/sitemap.ts` — generates sitemap entries using `absoluteUrl(locale, "/")`, which resolves from `NEXT_PUBLIC_SITE_URL` with fallback `https://ellixorrr.dpdns.org`.

---

## 3. Environment-Specific URL Behavior (Source Review)

### `src/lib/site-config.ts`

| Function | Resolution order | Fallback |
|---|---|---|
| `getSiteUrl()` | 1. `NEXT_PUBLIC_SITE_URL` (trailing slash stripped); 2. fallback | `https://ellixorrr.dpdns.org` |
| `absoluteUrl(locale, path)` | Built from `getSiteUrl()` | Production fallback |
| `absoluteRootUrl(path)` | Built from `getSiteUrl()` | Production fallback |

The staging deployment sets `NEXT_PUBLIC_SITE_URL` (value verified by hash only, never printed). However, `public/llms.txt` is a static file staged via base64 overlay — it is NOT regenerated from `NEXT_PUBLIC_SITE_URL` at build time. It contains hardcoded production-domain URLs.

### `src/lib/navigation.ts` — `getAppOrigin()`

| Resolution order | Fallback |
|---|---|
| 1. `NEXT_PUBLIC_APP_URL` (trailing slash stripped) | 2. `http://localhost:3000` (development); 3. `https://ellixorrr.dpdns.org` (production) |

Staging has `NEXT_PUBLIC_APP_URL` set (verified by hash only). The reset-password redirect uses `${getAppOrigin()}/${locale}/auth/reset-password`, so reset links should use the staging origin if `NEXT_PUBLIC_APP_URL` is correctly set. This was verified by hash only; the actual value was never printed.

---

## 4. Domain Isolation Assessment

| Concern | Assessment | Evidence |
|---|---|---|
| Staging canonical URLs point to staging | **Not confirmed** | `NEXT_PUBLIC_SITE_URL` value was verified by hash only, never printed. Cannot confirm it resolves to staging. |
| Open Graph URLs environment-correct | **Not confirmed** | Generated from `getSiteUrl()`; depends on `NEXT_PUBLIC_SITE_URL` value. |
| Staging sitemap claims production domain | **Yes** | 15 production-domain refs, 0 staging refs in `/sitemap.xml` |
| Staging not indexed | **Uncertain** | `robots.txt` allows all crawlers (`allow: "/"`). No `noindex` directive observed. Staging sitemap points to production domain. |
| Production canonical metadata untouched | **Yes** | No production changes made in Phase 8. |
| Production domain not used for auth callbacks | **Likely OK** | Reset redirect uses `getAppOrigin()` which prefers `NEXT_PUBLIC_APP_URL`; staging has this set (hash only). |
| Localization functional | **Yes** | `/en`, `/hi`, `/mr` routes verified in Phase 7. |

### Staging indexing risk

`robots.txt` on staging allows all crawlers and declares a sitemap pointing to the production domain. This means:
1. Staging could be indexed by search engines (no `Disallow: /` or `noindex`).
2. The staging sitemap references production URLs, which could confuse crawlers about the canonical origin.

---

## 5. Recommended Fix (Not Applied in Phase 8)

The production-domain references in staging metadata should be corrected so that staging identifies itself as staging. Recommended approach:

1. **`public/llms.txt`**: Update the staged file to reference `https://ellixorrr-staging.onrender.com` instead of `https://ellixorrr.dpdns.org`, or regenerate it from environment configuration at build time.
2. **`src/app/robots.ts`**: Confirm `NEXT_PUBLIC_SITE_URL` is set to the staging origin on Render; consider adding staging-specific `Disallow` rules or `noindex` metadata to prevent staging indexing.
3. **`src/app/sitemap.ts`**: Confirm `NEXT_PUBLIC_SITE_URL` resolves to the staging origin; the generated sitemap should reference staging URLs.

**Not applied in Phase 8:** No source code was changed to fix metadata. The production-domain references remain in the staging deployment. This is a documented finding, not a resolved issue.

---

## 6. Localized Routes Tested

| Route | Status | Evidence |
|---|---|---|
| `/en` | 200 | Verified in Phase 7 |
| `/hi` | 200 | Verified in Phase 7 |
| `/mr` | 200 | Verified in Phase 7 |
| `/en/auth/reset-password` | 200 | Verified in Phase 7 |
| `/hi/auth/reset-password` | Source route exists | Not individually HTTP-tested in Phase 8 |
| `/mr/auth/reset-password` | Source route exists | Not individually HTTP-tested in Phase 8 |
| `/sitemap.xml` | 200 | 15 production-domain refs |
| `/robots.txt` | 200 | 1 production-domain ref |
| `/llms.txt` | 200 | 5 production-domain refs |

---

## 7. Conclusion

Staging metadata contains production-domain references (`ellixorrr.dpdns.org`) in `/llms.txt` (5 refs), `/robots.txt` (1 ref), and `/sitemap.xml` (15 refs), with zero staging-domain references in any of them. Staging does not identify itself as staging in its public metadata. `robots.txt` allows all crawlers, creating an indexing risk. No fix was applied in Phase 8.

**Phase 5 status:** Finding documented — production-domain references remain in staging metadata; no remediation applied.