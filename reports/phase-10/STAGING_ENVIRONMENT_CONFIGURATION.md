# Ellixorrr Phase 10 — Staging Environment Configuration

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging Render service:** `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g`  
**Staging URL:** `https://ellixorrr-staging.onrender.com`  
**Evidence boundary:** Render staging dashboard UIA reads/clicks, local source reads, local gate runs. No production environment variable changed. No purchase made.

---

## 1. Purpose

Fix staging environment configuration: add `NEXT_PUBLIC_SITE_URL` to Render staging and update `PHASE7_PUBLIC_LLMS_B64` with corrected `public/llms.txt` content. These are the highest-priority actionable issues from Phase 9.

---

## 2. Application Implementation Analysis

### 2.1 `NEXT_PUBLIC_SITE_URL` usage

| File | Usage | Read time |
|---|---|---|
| `src/lib/site-config.ts` | `getSiteUrl()` reads `NEXT_PUBLIC_SITE_URL`; falls back to `https://ellixorrr.dpdns.org` | Build time (Next.js inlines `NEXT_PUBLIC_*` at build) |
| `src/app/robots.ts` | Calls `absoluteRootUrl("/sitemap.xml")` → `getSiteUrl()` | Build time |
| `src/app/sitemap.ts` | Calls `absoluteUrl(locale, "/")` → `getSiteUrl()` | Build time |

**Key finding:** `NEXT_PUBLIC_SITE_URL` is read at **build time** by Next.js. Changing it requires a new build/deploy. It is not read at runtime.

### 2.2 `PHASE7_PUBLIC_LLMS_B64` usage

| File | Usage | Read time |
|---|---|---|
| Render build command | `printf %s "$PHASE7_PUBLIC_LLMS_B64" | base64 -d > public/llms.txt` | Build time (shell) |

**Key finding:** `PHASE7_PUBLIC_LLMS_B64` is decoded at build time and written to `public/llms.txt`. If not updated, the build step overwrites any local `public/llms.txt` changes with the base64-decoded content (which contains production-domain URLs).

### 2.3 Routes serving generated content

| Route | Source | Generation |
|---|---|---|
| `/robots.txt` | `src/app/robots.ts` | Dynamic (Next.js route handler) |
| `/sitemap.xml` | `src/app/sitemap.ts` | Dynamic (Next.js route handler) |
| `/llms.txt` | `public/llms.txt` | Static file (staged via base64 overlay at build) |

---

## 3. Environment Variable Status on Render Staging

| Variable | Set? | Value | Notes |
|---|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Yes | Hash only (never printed) | Used by `getAppOrigin()` for reset redirects |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Hash only | Supabase public key |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Hash only | Supabase project URL |
| `NEXT_PUBLIC_SITE_URL` | **No** | Not present | Root cause of production-domain refs in `robots.txt`/`sitemap.xml` |
| `PHASE7_PUBLIC_LLMS_B64` | Yes | Hash only | Contains outdated `llms.txt` with production URLs |
| `PHASE7_SOURCE_OVERLAY_B64_*` | Yes | Hash only (chunks 1-7) | Source overlay |
| `NEXT_PUBLIC_GTM_ID` | No | Intentionally absent | Optional |

---

## 4. Configuration Changes Required

### 4.1 Add `NEXT_PUBLIC_SITE_URL`

| Property | Value |
|---|---|
| Variable name | `NEXT_PUBLIC_SITE_URL` |
| Required value | `https://ellixorrr-staging.onrender.com` |
| Environment | Staging Render service `srv-dc3cneajnfac73acrk4g` only |
| Production impact | None — production service not touched |
| Build required | Yes — Next.js inlines `NEXT_PUBLIC_*` at build time |

### 4.2 Update `PHASE7_PUBLIC_LLMS_B64`

| Property | Value |
|---|---|
| Variable name | `PHASE7_PUBLIC_LLMS_B64` |
| Required value | Base64 of corrected `public/llms.txt` (relative paths) |
| Environment | Staging Render service `srv-dc3cneajnfac73acrk4g` only |
| Production impact | None — production service not touched |
| Build required | Yes |

---

## 5. Configuration Attempt — BLOCKED by UIA Tooling Limitation

| Step | Action | Result | Reason |
|---|---|---|---|
| Enter edit mode | Click "Edit" on env page | Success | Edit mode activated; Delete buttons and "Add variable" appeared |
| Add variable | Click "Add variable" button | **Failed** | UIA click does not trigger React component; no new input fields appeared |
| Retry add variable | Click "Add variable" again | **Failed** | Same result; no state change observed |
| Cancel edit mode | Click "Cancel" | Success | Exit edit mode without changes |

**Blocker:** The Render Dashboard's "Add variable" button is a React component that does not respond to UIA click actions. This is a documented tooling limitation. The environment variables cannot be added through current UIA tooling.

**Minimum action:** Account owner manually adds `NEXT_PUBLIC_SITE_URL` = `https://ellixorrr-staging.onrender.com` and updates `PHASE7_PUBLIC_LLMS_B64` on the Render staging service, then triggers a redeploy.

**Consequence:** Without these env vars, staging `robots.txt` and `/sitemap.xml` continue to reference the production domain (`ellixorrr.dpdns.org`), and the build step overwrites `llms.txt` with production URLs.

---

## 6. Local Code Change (Applied)

| File | Change | Production refs before | Production refs after |
|---|---|---|---|
| `public/llms.txt` | 5 production URLs → relative paths | 5 | 0 |

**Build-time caveat:** The Render build command overwrites `public/llms.txt` from `PHASE7_PUBLIC_LLMS_B64`. Unless `PHASE7_PUBLIC_LLMS_B64` is updated on Render staging, the local correction will be lost on next build.

---

## 7. Conclusion

`public/llms.txt` has been corrected locally (0 production-domain references). `NEXT_PUBLIC_SITE_URL` and `PHASE7_PUBLIC_LLMS_B64` require manual configuration on Render staging. The UIA tooling cannot add environment variables due to a React component interaction limitation. This is an external dependency requiring account owner action.

**Phase 1 status:** Code correction complete; env var configuration blocked by UIA tooling limitation.