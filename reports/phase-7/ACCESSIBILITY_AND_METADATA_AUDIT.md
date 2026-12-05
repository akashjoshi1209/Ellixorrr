# Ellixorrr Phase 7 — Staged Metadata, Accessibility, and Mobile Evidence

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Target:** `https://ellixorrr-staging.onrender.com`  
**Evidence boundary:** supported HTTP fetches against the staging origin, source reads, and UIA text-tree observations. Screenshots were not readable by this model. No axe, Lighthouse, or automated WCAG audit was run, so no conformance verdict is claimed.

---

## 1. Staged public metadata

| Path | HTTP | Bytes | Production-domain refs | Staging-domain refs |
| --- | ---: | ---: | ---: | ---: |
| `/llms.txt` | 200 | 2197 | 5 | 0 |
| `/robots.txt` | 200 | 328 | 1 | 0 |
| `/sitemap.xml` | 200 | 1335 | 15 | 0 |

All three files were served from the staging service. Each still contains references to `ellixorrr.dpdns.org` and none contains `ellixorrr-staging.onrender.com`. This is expected because the files are staged from the Phase 6 release snapshot, but it means the staging metadata is not origin-neutral.

Sources:

| File | Purpose |
| --- | --- |
| `public/llms.txt` | Staged through `PHASE7_PUBLIC_LLMS_B64` during the Render build. |
| `src/app/robots.ts` | Generates `/robots.txt`. |
| `src/app/sitemap.ts` | Generates `/sitemap.xml`. |
| `src/lib/navigation.ts:138-143` | Production fallback origin when `NEXT_PUBLIC_APP_URL` is absent. |

The staging deployment does set `NEXT_PUBLIC_APP_URL`; its value was verified by hash only, never printed. The stale metadata references are therefore a content issue, not evidence that staging reset redirects used the production origin.

---

## 2. Accessibility implementation observed in source

| Area | Evidence | Result |
| --- | --- | --- |
| Document language | `src/app/[locale]/layout.tsx:109` sets `<html lang={locale} dir="ltr">`. | Verified in source |
| Skip link | `src/app/[locale]/layout.tsx:129-136` provides `#main-content` skip link and a focusable `<main id="main-content" tabIndex={-1}>`. | Verified in source |
| Focus visibility | `src/app/globals.css:57` defines `:focus-visible`; interactive components use `focus-visible:` classes. | Verified in source |
| Primary navigation | `src/components/nav/SiteHeader.tsx:160` labels the desktop nav. | Verified in source |
| Mobile drawer controls | `src/components/nav/SiteHeader.tsx:208-210` uses `aria-expanded`, `aria-controls="mobile-nav"`, and `aria-label`; line 239 labels the mobile nav. | Verified in source |
| Portal navigation | `src/components/portals/PortalChrome.tsx:36` labels the portal nav. | Verified in source |
| Feedback announcements | `src/components/ui/FeedbackBanner.tsx:27` and `src/components/portals/PortalChrome.tsx:74` use `role="alert"`. | Verified in source |
| Contact form inline errors | `src/components/sections/ContactCTA.tsx:210-379` pairs fields with `aria-invalid`, `aria-describedby`, and `role="alert"` error text. | Verified in source |
| Reduced motion | `src/app/globals.css:38`, `src/components/motion/ParallaxLayer.tsx:25`, and `src/components/motion/usePrefersReducedMotion.ts:15` honor `prefers-reduced-motion`. | Verified in source |

The baseline is materially stronger than a generic template: semantic landmarks, localized document language, skip navigation, visible focus treatment, ARIA-labelled navigation/drawer, inline error association on the contact form, and reduced-motion handling are present.

---

## 3. Accessibility gaps and unverified items

| Gap | Evidence | Impact |
| --- | --- | --- |
| Mobile drawer lacks an explicit viewport height cap / scroll container in the inspected source | `src/components/nav/SiteHeader.tsx:226-239` defines the drawer nav and controls but no `overflow-y-auto` or `max-h-*` class appears on the drawer container. | Long menus on short viewports may be difficult to scroll. Not reproduced in a device matrix. |
| Auth fields lack `aria-invalid` / `aria-describedby` associations | `src/app/[locale]/auth/login/page.tsx:70,87`, `register/page.tsx:55,72,90,107`, `forgot-password/page.tsx:55`, and `reset-password/page.tsx:109,126` use visible `FeedbackBanner` alerts but not per-field invalid/described-by wiring. | Screen-reader users receive a banner, but field-level error association is weaker than the contact form. |
| No automated accessibility scan | No axe or Lighthouse run was performed. | No WCAG 2.2 AA/AAA verdict is claimed. |
| Screenshot-based visual audit unavailable | Typed browser attachment refused; screenshots unreadable by this model. | Layout observations rely on UIA text trees and source, not pixel inspection. |
| Color contrast not numerically measured | No contrast token audit or rendered-page measurement was run in Phase 7. | Contrast compliance remains unverified beyond earlier design-system work. |

These are staging findings, not production fixes. No source change was made to address them during Phase 7.

---

## 4. Mobile and touch observations

| Area | Evidence | Result |
| --- | --- | --- |
| Locale switcher | `src/components/nav/LanguageSwitcher.tsx:83,97` supplies an ARIA label and focus-visible treatment. | Verified in source |
| Header controls | `src/components/nav/SiteHeader.tsx:165-195` provides focus-visible styling for nav and CTA controls. | Verified in source |
| Portal chrome | `src/components/portals/PortalChrome.tsx:36` uses an ARIA-labelled nav for portal layout. | Verified in source |
| Staging pages render at 1280×720 in the UIA browser | UIA text trees successfully exposed nav, forms, headings, and status banners. | Verified in staging |
| Small-viewport/device matrix | Not run. | Not verified |
| Touch target sizing | Not measured. | Not verified |

No mobile layout regression was observed in the available UIA text tree, but a real device/touch matrix remains outside the completed evidence.

---

## 5. Reset and admin UI text observations

| UI | Observed text / structure | Evidence |
| --- | --- | --- |
| Forgot password | Single email field, `Send reset link` button, login link. | UIA snapshots `s00000451`–`s00000457`; source `src/app/[locale]/auth/forgot-password/page.tsx:40-73`. |
| Invalid reset link | `This password reset link is invalid or has expired. Please request a new one.` plus `Request a new reset link`. | UIA snapshot `s0000045b`, elements 34–35; source `src/i18n/locales/en.ts:242-244`. |
| Admin enquiries | Status select with allowlisted enum values; no delete control in the row. | `src/app/[locale]/admin/enquiries/page.tsx:56-74,235-246`. |
| Admin customers | Customer list and role display; no delete control. | `src/app/[locale]/admin/customers/page.tsx:75-114`. |
| Admin projects | Project delete is the only application delete path. | `src/app/[locale]/admin/projects/page.tsx:543-558`; `src/actions/admin.ts:146-186`. |

---

## 6. Determination

| Gate | Result |
| --- | --- |
| Staged metadata served successfully | Verified |
| Production-domain refs in staged metadata | Verified limitation |
| Core semantic/a11y baseline | Verified in source |
| Per-field auth error association | Gap identified |
| Automated WCAG audit | Not run; no verdict claimed |
| Mobile/touch matrix | Not run |

No blocking staging defect was found in the inspected accessibility source, but the listed gaps and unverified items remain open for a future production-readiness pass.
