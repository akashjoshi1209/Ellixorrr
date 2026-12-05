# Ellixorrr Phase 9 — Staging Metadata Isolation Correction

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging target:** `https://ellixorrr-staging.onrender.com`  
**Evidence boundary:** Render staging dashboard UIA reads, supported HTTP requests to staging origin, local source reads, local gate runs. No production metadata changed. No production site configuration changed.

---

## 1. Purpose

Correct staging metadata isolation: eliminate production-domain references from staging-specific metadata files (`/llms.txt`, `/robots.txt`, `/sitemap.xml`) so that staging identifies itself as staging, not production. Trace every reference to its source and correct environment-specific behavior.

---

## 2. Reference Inventory (Phase 8 Baseline)

Phase 8 reported 21 total production-domain references across 3 files:

| File | Production-domain refs | Staging-domain refs | Production domain |
|---|---|---|---|
| `/llms.txt` | 5 | 0 | `ellixorrr.dpdns.org` |
| `/robots.txt` | 1 | 0 | `ellixorrr.dpdns.org` |
| `/sitemap.xml` | 15 | 0 | `ellixorrr.dpdns.org` |

---

## 3. Source Traceability

### 3.1 `public/llms.txt` — 5 production-domain references

| Line | Content | Classification | Source |
|---|---|---|---|
| 20 | `English: https://ellixorrr.dpdns.org/en` | Incorrect staging canonical URL | `public/llms.txt` (static file) |
| 21 | `Hindi: https://ellixorrr.dpdns.org/hi` | Incorrect staging canonical URL | `public/llms.txt` (static file) |
| 22 | `Marathi: https://ellixorrr.dpdns.org/mr` | Incorrect staging canonical URL | `public/llms.txt` (static file) |
| 26 | `Homepage: https://ellixorrr.dpdns.org/en (also /hi, /mr)` | Incorrect staging canonical URL | `public/llms.txt` (static file) |
| 27 | `Sitemap: https://ellixorrr.dpdns.org/sitemap.xml` | Incorrect sitemap URL | `public/llms.txt` (static file) |

**Root cause:** `public/llms.txt` is a static file with hardcoded production domain URLs. It is staged via `PHASE7_PUBLIC_LLMS_B64` during the Render build, which overwrites any repo changes at build time.

**Correction applied:** Replaced production domain URLs with relative paths:
- `https://ellixorrr.dpdns.org/en` → `/en`
- `https://ellixorrr.dpdns.org/hi` → `/hi`
- `https://ellixorrr.dpdns.org/mr` → `/mr`
- `https://ellixorrr.dpdns.org/en (also /hi, /mr)` → `/en (also /hi, /mr)`
- `https://ellixorrr.dpdns.org/sitemap.xml` → `/sitemap.xml`

**Build-time caveat:** The Render build command includes `printf %s "$PHASE7_PUBLIC_LLMS_B64" | base64 -d > public/llms.txt`, which overwrites `public/llms.txt` with the base64-decoded content of `PHASE7_PUBLIC_LLMS_B64`. Unless `PHASE7_PUBLIC_LLMS_B64` is updated on Render staging to match the corrected content, the build will restore the production-domain references. This requires external action (see Section 6).

### 3.2 `src/app/robots.ts` — 1 production-domain reference

| Reference | Classification | Source |
|---|---|---|
| Sitemap declaration: `https://ellixorrr.dpdns.org/sitemap.xml` | Incorrect robots.txt sitemap declaration | `src/app/robots.ts:17` via `absoluteRootUrl("/sitemap.xml")` |

**Root cause:** `robots.ts` calls `absoluteRootUrl("/sitemap.xml")` from `src/lib/site-config.ts`, which reads `NEXT_PUBLIC_SITE_URL` from the environment. `NEXT_PUBLIC_SITE_URL` is NOT set on staging Render, so `getSiteUrl()` falls back to `https://ellixorrr.dpdns.org` (production domain).

**Correction required:** Add `NEXT_PUBLIC_SITE_URL` = `https://ellixorrr-staging.onrender.com` to the staging Render service environment variables. `getSiteUrl()` already respects this variable — no code change needed.

### 3.3 `src/app/sitemap.ts` — 15 production-domain references

| Reference type | Count | Classification | Source |
|---|---|---|---|
| Locale homepage URLs (`/en`, `/hi`, `/mr`) | 3 | Incorrect sitemap URL | `src/app/sitemap.ts:21` via `absoluteUrl(locale, "/")` |
| Language alternate URLs | 9 | Incorrect sitemap URL | `src/app/sitemap.ts:24-28` via `absoluteUrl(alternate, "/")` |
| `x-default` URL | 1 | Incorrect sitemap URL | `src/app/sitemap.ts:27` via `absoluteUrl("en", "/")` |
| Locale homepage URLs (in alternates map) | 2 | Incorrect sitemap URL | `src/app/sitemap.ts:24-28` |

**Root cause:** Same as robots.ts — `sitemap.ts` calls `absoluteUrl()` from `site-config.ts`, which falls back to production domain when `NEXT_PUBLIC_SITE_URL` is unset.

**Correction required:** Same as robots.ts — add `NEXT_PUBLIC_SITE_URL` to staging Render environment.

### 3.4 `src/lib/site-config.ts` — No code change needed

`getSiteUrl()` already implements environment-aware resolution:
1. `NEXT_PUBLIC_SITE_URL` when set (trailing slash stripped)
2. `https://ellixorrr.dpdns.org` fallback

No source change needed — only the environment variable needs to be set on Render staging.

### 3.5 `src/lib/navigation.ts` — `getAppOrigin()` — Already correct

`getAppOrigin()` reads `NEXT_PUBLIC_APP_URL` (which IS set on staging) and falls back to production domain only in production builds. The reset-password redirect uses `getAppOrigin()`, so staging reset links should already use the staging origin if `NEXT_PUBLIC_APP_URL` is correctly set (verified by hash only).

---

## 4. Corrections Applied

### 4.1 Code change: `public/llms.txt`

Changed 5 production-domain references to relative paths. File now contains 0 production-domain references.

### 4.2 Environment configuration required (not yet applied)

| Variable | Required value | Purpose | Status |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://ellixorrr-staging.onrender.com` | Makes `robots.ts` and `sitemap.ts` generate staging-origin URLs | Not set on Render staging |
| `PHASE7_PUBLIC_LLMS_B64` | Base64 of corrected `llms.txt` content | Prevents build step from overwriting with production URLs | Not updated on Render staging |

**External action required:** Add `NEXT_PUBLIC_SITE_URL` and update `PHASE7_PUBLIC_LLMS_B64` on the Render staging service. UIA click on "Add variable" did not trigger the React component (documented tooling limitation).

---

## 5. Acceptance Verification (Local)

| Check | Result | Evidence |
|---|---|---|
| `public/llms.txt` production-domain refs | 0 | Local file read |
| `public/llms.txt` relative paths | 5 | Local file read |
| `src/lib/site-config.ts` respects `NEXT_PUBLIC_SITE_URL` | Verified | Source read |
| `src/app/robots.ts` uses `absoluteRootUrl` from site-config | Verified | Source read |
| `src/app/sitemap.ts` uses `absoluteUrl` from site-config | Verified | Source read |
| Local gates (tsc, eslint, vitest, next build) | All pass | Local runs 2026-11-25 |

---

## 6. Remaining External Dependencies

| Dependency | Action needed | Consequence if not done |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` on Render staging | Add env var = `https://ellixorrr-staging.onrender.com` | `/robots.txt` and `/sitemap.xml` continue referencing production domain |
| `PHASE7_PUBLIC_LLMS_B64` on Render staging | Update to base64 of corrected `llms.txt` | Build step overwrites `llms.txt` with production URLs |
| Render UIA "Add variable" click | Tooling limitation — cannot add env var via UIA | Env var cannot be added through current tooling |

**Minimum action:** Account owner adds `NEXT_PUBLIC_SITE_URL` = `https://ellixorrr-staging.onrender.com` and updates `PHASE7_PUBLIC_LLMS_B64` on the Render staging service, then triggers a redeploy.

---

## 7. Conclusion

`public/llms.txt` has been corrected locally (0 production-domain references). `robots.ts` and `sitemap.ts` are already environment-aware via `site-config.ts` but require `NEXT_PUBLIC_SITE_URL` to be set on Render staging. `PHASE7_PUBLIC_LLMS_B64` must be updated to prevent build-time overwriting of `llms.txt`. These env var changes require external authorization and cannot be completed through current UIA tooling.

**Phase 1 status:** Code correction complete; env var configuration blocked by UIA tooling limitation.