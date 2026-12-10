# Ellixorrr Website — Initial Audit Report

**Date:** 2026-12-10  
**Auditor:** Autonomous AI Engineering Team  
**Repository:** C:\Users\joshi\ellixorrr  
**Branch:** main (local modifications present)  
**Build Status:** ✅ Passing (TypeScript, lint, production build)

---

## Executive Summary

The Ellixorrr website is a well-structured Next.js 16.4.6 application with React 19, Tailwind CSS 4, Supabase integration, and i18n (English, Hindi, Marathi). The codebase demonstrates strong engineering practices: strict TypeScript, proper server/client boundaries, RLS-based authorization, comprehensive structured data, and accessibility considerations.

However, several issues were identified across production readiness, UX/design, accessibility, SEO, performance, security, and content completeness.

---

## Issue Catalog

### 1. Production Readiness Issues

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| PROD-001 | **Critical** | No production build verification in CI | No GitHub Actions workflow for build/test/lint on push/PR |
| PROD-002 | **High** | Development server used for testing | No separate production server validation step |
| PROD-003 | **Medium** | `COPYRIGHT_YEAR` hardcoded to 2026 | Should be dynamic or updated via build script |
| PROD-004 | **Medium** | No health check endpoint | No `/api/health` for load balancer/monitoring |
| PROD-005 | **Low** | `next.config.ts` minimal | Missing security headers, image optimization config |

### 2. Security Vulnerabilities

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| SEC-001 | **Critical** | Supabase service-role key in `.env.local` | Service role key committed to local env; must never reach browser |
| SEC-002 | **High** | No CSP headers | Missing Content-Security-Policy for XSS mitigation |
| SEC-003 | **High** | No rate limiting on auth/enquiry endpoints | Brute-force and spam vulnerability |
| SEC-004 | **Medium** | Supabase RLS policies not verified | Need to verify all tables have proper RLS |
| SEC-005 | **Medium** | No security headers middleware | Missing X-Frame-Options, Referrer-Policy, etc. |
| SEC-006 | **Medium** | Email validation only client-side | Server-side validation exists but should be explicit |
| SEC-007 | **Low** | No dependency vulnerability scanning | No `pnpm audit` in CI |

### 3. UX/Design Problems

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| UX-001 | **High** | Hero headline delayed by animation | "Earn more. Run simpler." waits for `HeroEntrance` — violates "immediate clarity" principle |
| UX-002 | **High** | Work section shows only placeholders | No real case studies; three empty tiles with "Awaiting first engagement" |
| UX-003 | **Medium** | Services section lacks concrete examples | Descriptions are abstract; no use cases, outcomes, or process hints |
| UX-004 | **Medium** | Contact form missing budget/timeline fields | No way for visitors to signal project scope |
| UX-005 | **Medium** | No FAQ/objection handling section | Common questions (pricing, timeline, stack) unaddressed |
| UX-006 | **Low** | Hero gradient very dark | Low contrast with text; may affect readability |
| UX-007 | **Low** | Mobile drawer lacks swipe-to-close | Only X button and Escape key |
| UX-008 | **Low** | No scroll progress indicator | Long single-page; users lose orientation |

### 4. Accessibility Issues (WCAG 2.2 AA)

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| A11Y-001 | **High** | Hero text animation blocks screen readers | `HeroEntrance` uses opacity/transform; content hidden until JS runs |
| A11Y-002 | **High** | Skip links duplicate | Two skip links in layout (lines 91 and 109) |
| A11Y-003 | **Medium** | Form error announcements may not work | `role="alert"` on dynamic paragraphs; needs live region |
| A11Y-004 | **Medium** | Mobile drawer focus trap incomplete | Tab order works but no ARIA role="dialog" on drawer |
| A11Y-005 | **Medium** | Language switcher not fully labeled | `LanguageSwitcher` needs accessible name |
| A11Y-006 | **Low** | Color contrast: `bone/60` on `forest` | 3.2:1 ratio — below 4.5:1 for normal text |
| A11Y-007 | **Low** | `prefers-reduced-motion` not fully respected | Three.js animations run regardless |

### 5. SEO Issues

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| SEO-001 | **High** | No `og:image` file exists | `/og-image.svg` referenced but missing from `public/` |
| SEO-002 | **High** | Sitemap only includes homepage | No `/en/services`, `/en/about`, etc. — but these are anchor links |
| SEO-003 | **Medium** | No JSON-LD `FAQPage` or `Service` deep links | Services only at fragment URLs |
| SEO-004 | **Medium** | No `hreflang` on alternate pages | Only homepage has alternates |
| SEO-005 | **Low** | Missing `Organization` logo file | `/ellixorrr-emblem.svg` referenced but missing |
| SEO-006 | **Low** | No `WebPage` schema on inner routes | Auth/dashboard/admin correctly noindex |

### 6. Performance Issues

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| PERF-001 | **High** | Three.js hero background runs on all devices | Heavy GPU usage on mobile; no fallback |
| PERF-002 | **Medium** | `animejs` + `gsap` + `motion` + `three` = heavy bundle | Multiple animation libraries for similar purposes |
| PERF-003 | **Medium** | No image optimization config | No `next.config.ts` image domains/formats |
| PERF-004 | **Medium** | Fonts: 3 variable fonts loaded unconditionally | Devanagari fonts loaded even for English users |
| PERF-005 | **Low** | No `preload` for critical fonts | LCP could improve with preload hints |
| PERF-006 | **Low** | `noise-overlay` SVG data URI on every page | Could be cached as static asset |

### 7. Content & Conversion Issues

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| CONT-001 | **Critical** | No real portfolio case studies | Work section is entirely placeholders |
| CONT-002 | **High** | No pricing/engagement model info | Visitors cannot gauge cost or commitment |
| CONT-003 | **High** | No trust signals (certifications, partners, team) | "Why Ellixorrr" has claims but no evidence |
| CONT-004 | **Medium** | Contact form lacks project budget field | Cannot qualify leads effectively |
| CONT-005 | **Medium** | No privacy policy / terms pages | Legal compliance gap |
| CONT-006 | **Low** | Hindi/Marathi content parity unverified | Need native review |

### 8. Technical Debt

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| TECH-001 | **Medium** | Multiple animation systems | `motion`, `animejs`, `gsap`, CSS transitions all used |
| TECH-002 | **Medium** | `useAnime` hook unused | Created but not imported anywhere |
| TECH-003 | **Low** | `RippleButton` component unused | Dead code |
| TECH-004 | **Low** | Duplicate skip links in layout | Two identical skip-to-content links |
| TECH-005 | **Low** | `COPYRIGHT_YEAR` manual | Should auto-update |

### 9. Responsive Design Issues

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| RESP-001 | **Medium** | Hero Three.js canvas on mobile | Performance + battery drain |
| RESP-002 | **Medium** | Services grid stacks at `md:` only | Narrow mobile may have tight cards |
| RESP-003 | **Low** | Footer contact links wrap awkwardly | At 320px, icon + text wraps poorly |

### 10. Functional Testing Gaps

| ID | Severity | Issue | Description |
|----|----------|-------|-------------|
| FUNC-001 | **High** | No E2E tests for enquiry flow | Critical conversion path untested |
| FUNC-002 | **Medium** | No tests for auth flows | Login/register/reset untested |
| FUNC-003 | **Medium** | No visual regression tests | Design changes undetected |
| FUNC-004 | **Low** | Playwright configured but no tests written | Infrastructure present, unused |

---

## Risk Assessment

| Risk Level | Count |
|------------|-------|
| Critical | 4 |
| High | 12 |
| Medium | 22 |
| Low | 18 |
| **Total** | **56** |

---

## Immediate Blockers for Production

1. **No real portfolio content** — Work section is misleading
2. **Missing `og-image.svg` and `ellixorrr-emblem.svg`** — SEO/social broken
3. **No privacy policy / terms pages** — Legal requirement
4. **Hero animation delays headline** — Core value proposition hidden
5. **No production CI/CD** — Cannot verify deployments

---

## Recommended Priority Order

1. **Phase 1:** Fix production blockers (assets, legal pages, CI)
2. **Phase 2:** Hero section — immediate clarity, reduce animation delay
3. **Phase 3:** Portfolio — build real case study system
4. **Phase 4:** Contact form — add qualification fields, verify delivery
5. **Phase 5:** Accessibility — fix skip links, hero content visibility
6. **Phase 7:** Performance — conditional Three.js, font optimization
7. **Phase 8:** Security — headers, rate limiting, RLS verification
7. **Phase 9:** Content — pricing, FAQ, team/trust signals

---

## Files Requiring Attention

### High Priority
- `src/app/[locale]/page.tsx` — Hero content timing
- `src/components/sections/Hero.tsx` — Animation timing
- `src/components/sections/Work.tsx` — Portfolio system
- `public/` — Missing `og-image.svg`, `ellixorrr-emblem.svg`
- `src/app/[locale]/privacy/page.tsx` — **Create new**
- `src/app/[locale]/terms/page.tsx` — **Create new**
- `.github/workflows/ci.yml` — **Create new**

### Medium Priority
- `src/components/sections/ContactCTA.tsx` — Form fields
- `src/components/sections/Services.tsx` — Content depth
- `src/lib/structured-data.ts` — FAQ schema
- `src/app/robots.ts` — Verify disallows
- `next.config.ts` — Security headers, images
- `src/middleware.ts` — Rate limiting

### Low Priority
- `src/components/animation/useAnime.ts` — Remove if unused
- `src/components/animation/MagneticButton.tsx` — Simplify
- `src/components/animation/RippleButton.tsx` — Remove
- `src/app/globals.css` — Contrast fixes
- `src/config.ts` — Dynamic copyright year

---

## Next Steps

1. Create `IMPLEMENTATION_PLAN.md` with detailed tasks
2. Begin Phase 1 implementation (production blockers)
3. Set up Git branch for all changes
4. Run baseline Lighthouse/Playwright tests before changes