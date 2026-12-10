# Ellixorrr Website — Implementation Plan

**Based on:** `AUDIT_INITIAL.md`  
**Status:** Active  
**Branch:** `overhaul/2026-12-10` (to be created)

---

## Phase 1 — Production Blockers (Week 1)

### 1.1 Missing Static Assets
- [ ] Create `public/og-image.svg` (1200×630, branded)
- [ ] Create `public/ellixorrr-emblem.svg` (logo mark)
- [ ] Verify both load at `/og-image.svg` and `/ellixorrr-emblem.svg`

### 1.2 Legal Pages
- [ ] Create `src/app/[locale]/privacy/page.tsx`
- [ ] Create `src/app/[locale]/terms/page.tsx`
- [ ] Add links to footer (`SiteFooter.tsx`)
- [ ] Add to sitemap if indexable

### 1.3 CI/CD Pipeline
- [ ] Create `.github/workflows/ci.yml` with:
  - `pnpm install --frozen-lockfile`
  - `pnpm lint`
  - `pnpm typecheck` (or `pnpm build` includes it)
  - `pnpm test`
  - `pnpm build`
- [ ] Configure required status checks on main branch

### 1.4 Environment & Config
- [ ] Move `SUPABASE_SERVICE_ROLE_KEY` out of `.env.local` (document: server-only)
- [ ] Add dynamic `COPYRIGHT_YEAR` in `src/config.ts`
- [ ] Remove duplicate skip link in `src/app/[locale]/layout.tsx`

### 1.5 Verification
- [ ] `pnpm build` passes
- [ ] `pnpm test` passes
- [ ] Manual smoke test: homepage, auth, dashboard, admin

---

## Phase 2 — Hero Section Overhaul (Week 1-2)

### 2.1 Immediate Clarity
- [ ] Remove `HeroEntrance` delay on headline — show immediately
- [ ] Keep subtitle/description entrance but faster (200ms)
- [ ] CTA buttons visible within 500ms of paint
- [ ] Add `prefers-reduced-motion` instant fallback

### 2.2 Copy Refinement
- [ ] Headline: "Earn more. Run simpler." → keep
- [ ] Subtitle: Clarify "websites, applications, automations, custom solutions"
- [ ] CTA primary: "Start a project" → keep
- [ ] CTA secondary: "Explore services" → keep

### 2.3 Three.js Background
- [ ] Add `isMobile` check — disable particles on <768px
- [ ] Add static gradient fallback for mobile
- [ ] Reduce particle count from 800 → 300 on desktop
- [ ] Respect `prefers-reduced-motion: reduce` — pause animation

### 2.4 Verification
- [ ] Lighthouse Performance > 90 on mobile
- [ ] Hero headline visible in < 1s (FCP)
- [ ] No layout shift (CLS = 0)

---

## Phase 3 — Portfolio System (Week 2)

### 3.1 Data Model
- [ ] Create `src/lib/portfolio.ts` with:
  - `PortfolioItem` type (id, category, title, summary, contribution, evidence, permission, technologies, localizedLabels, reviewedAt)
  - `getPortfolioItems(locale)` function
  - Validation schema (Zod)

### 3.2 Real Case Studies
- [ ] Investigate Suvarna Creations — gather evidence
- [ ] Investigate Nirmal Family Clinic — gather evidence
- [ ] Investigate Joshi Couriers — gather evidence
- [ ] Create case study entries for each verified project
- [ ] Add screenshots to `public/portfolio/`

### 3.3 Component Overhaul
- [ ] Update `src/components/sections/Work.tsx`:
  - Render real items when available
  - Keep placeholder tiles for unapproved slots
  - Add case study modal/detail view
  - Category filter (Client / Personal / Demo)
- [ ] Add `PortfolioCaseStudy` component with:
  - Problem → Solution → Outcome structure
  - Technology badges
  - Live link (if public)
  - "Back to work" navigation

### 3.3 Structured Data
- [ ] Add `Project` schema to `src/lib/structured-data.ts`
- [ ] Include in homepage graph when items exist

### 3.4 Verification
- [ ] All case studies pass review checklist (`PORTFOLIO_CONTENT_INVENTORY.md`)
- [ ] Mobile layout works at 320px
- [ ] Images optimized (WebP, responsive)

---

## Phase 4 — Contact & Conversion (Week 2-3)

### 4.1 Form Enhancement
- [ ] Add optional fields: `budget_range`, `timeline`
- [ ] Add honeypot spam field
- [ ] Improve validation messages (specific, actionable)
- [ ] Add `recaptcha` or turnstile if spam persists

### 4.2 Submission Flow
- [ ] Verify `submitEnquiryAction` delivers email
- [ ] Add Supabase `enquiries` table insert with RLS
- [ ] Add admin notification (email/Slack)
- [ ] Add auto-reply to submitter
- [ ] Test duplicate submission prevention

### 4.3 Post-Submit UX
- [ ] Clear success state with next steps
- [ ] "We'll respond within 2 business days" (if authorized)
- [ ] WhatsApp/email/phone fallbacks prominent

### 4.4 Verification
- [ ] End-to-end test: form → Supabase → email
- [ ] Accessibility: labels, errors, focus management
- [ ] Mobile: form usable at 320px

---

## Phase 5 — Accessibility (Week 3)

### 5.1 Critical Fixes
- [ ] Hero headline visible without JS (`HeroEntrance` noscript fallback)
- [ ] Remove duplicate skip link in layout
- [ ] Mobile drawer: `role="dialog"`, `aria-modal="true"`
- [ ] Form errors: use `aria-live="polite"` region

### 5.2 Contrast Fixes
- [ ] `text-bone/60` on `bg-forest` → `text-bone/70` minimum
- [ ] Verify all text meets 4.5:1 (normal) / 3:1 (large)

### 5.3 Reduced Motion
- [ ] Three.js: pause on `prefers-reduced-motion`
- [ ] `animejs`/`motion`: disable entrances
- [ ] CSS: `@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }`

### 5.4 Verification
- [ ] axe-core: 0 violations
- [ ] Keyboard-only navigation: all interactive elements reachable
- [ ] Screen reader (NVDA/VoiceOver): hero, form, navigation

---

## Phase 6 — Services & Content Depth (Week 3-4)

### 6.1 Services Section
- [ ] Add concrete use cases per service:
  - Websites: "Restaurant ordering site", "B2B catalog"
  - Applications: "Field service portal", "Inventory dashboard"
  - Automations: "WhatsApp lead follow-up", "Invoice reminder"
  - Custom Solutions: "Multi-location ERP integration"
- [ ] Add "What's included" bullets per service
- [ ] Link each service to contact form with pre-selected `service_type`

### 6.2 Process Section
- [ ] Add timeline visual (5 steps)
- [ ] Add "Your involvement" per step
- [ ] Add typical duration per step

### 6.3 Why Ellixorrr
- [ ] Add evidence links (GitHub, demos, blog posts)
- [ ] Make claims verifiable

### 6.4 FAQ Section (New)
- [ ] Create `src/components/sections/FAQ.tsx`
- [ ] Questions: Pricing, Timeline, Stack, Support, Ownership
- [ ] Add `FAQPage` structured data

### 6.5 Verification
- [ ] All copy reviewed for clarity (non-technical audience)
- [ ] No unverified claims
- [ ] Mobile readability

---

## Phase 7 — Performance Optimization (Week 4)

### 7.1 Three.js Optimization
- [ ] Conditional import: `dynamic(() => import('@/components/three/animations/HeroBackground'), { ssr: false })`
- [ ] Only load on desktop (`useMediaQuery('(min-width: 768px)')`)
- [ ] Reduce particle count, simplify shaders

### 7.2 Font Optimization
- [ ] Preload critical fonts in layout (`<link rel="preload" as="font" crossOrigin="anonymous">`)
- [ ] Lazy-load Devanagari fonts (`@fontsource-variable/noto-sans-devanagari` only for hi/mr)
- [ ] Add `font-display: swap`

### 7.3 Bundle Analysis
- [ ] Run `@next/bundle-analyzer`
- [ ] Remove unused: `RippleButton`, `useAnime` (if not used)
- [ ] Consolidate animation: prefer `motion` over `animejs` + `gsap`

### 7.4 Image Optimization
- [ ] Configure `next.config.ts` images: remotePatterns, formats
- [ ] Add portfolio images as optimized `next/image`

### 7.5 Verification
- [ ] Lighthouse: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- [ ] Bundle size < 200KB JS (gzipped)
- [ ] LCP < 2.5s, INP < 200ms, CLS = 0

---

## Phase 8 — Security Hardening (Week 4)

### 8.1 Security Headers
- [ ] Create `src/middleware.ts` with:
  - `Content-Security-Policy`
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### 8.2 Rate Limiting
- [ ] Add rate limiter to `/api/auth/*` and `/api/enquiry`
- [ ] Use `@upstash/ratelimit` or Supabase edge function

### 8.3 RLS Verification
- [ ] Audit all Supabase tables: `profiles`, `projects`, `enquiries`, `updates`
- [ ] Verify policies: SELECT/INSERT/UPDATE/DELETE per role
- [ ] Test: customer cannot read other customer's data

### 8.4 Dependency Audit
- [ ] `pnpm audit --prod`
- [ ] Update vulnerable packages

### 8.5 Verification
- [ ] Security headers present in production response
- [ ] Rate limit triggers on abuse
- [ ] RLS tests pass

---

## Phase 9 — SEO & Analytics (Week 4-5)

### 9.1 Technical SEO
- [ ] Verify `sitemap.xml` includes all locales
- [ ] Add `hreflang` to all pages (not just homepage)
- [ ] Add `WebPage` schema to all public pages
- [ ] Create `FAQPage` schema for FAQ section

### 9.2 Social Metadata
- [ ] Verify `og:image` renders correctly (Facebook/Twitter debuggers)
- [ ] Add `twitter:card` large image
- [ ] Add LinkedIn sharing metadata

### 9.3 Analytics
- [ ] Verify GTM container (`NEXT_PUBLIC_GTM_ID`)
- [ ] Add events: `enquiry_submit`, `enquiry_success`, `whatsapp_click`, `email_click`, `phone_click`
- [ ] Add scroll depth tracking

### 9.4 Verification
- [ ] Search Console: no coverage errors
- [ ] Rich Results Test: all schemas valid
- [ ] Social previews render correctly

---

## Phase 10 — Responsive & Cross-Browser (Week 5)

### 10.1 Viewport Testing
- [ ] 320×568 (iPhone SE)
- [ ] 360×800 (Android)
- [ ] 390×844 (iPhone 12/13/14)
- [ ] 430×932 (iPhone 14 Pro Max)
- [ ] 768×1024 (iPad)
- [ ] 1024×768 (iPad landscape)
- [ ] 1280×800 (laptop)
- [ ] 1440×900 (desktop)
- [ ] 1920×1080 (full HD)

### 10.2 Fixes
- [ ] Hero: gradient readable on all sizes
- [ ] Services: card grid stacks properly
- [ ] Work: 3→2→1 column grid
- [ ] Contact form: inputs full-width on mobile
- [ ] Footer: contact channels stack

### 10.3 Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

---

## Phase 11 — Final Validation (Week 5-6)

### 11.1 Test Suite
- [ ] `pnpm lint` — 0 errors
- [ ] `pnpm typecheck` — 0 errors
- [ ] `pnpm test` — all pass
- [ ] `pnpm build` — production build succeeds

### 11.2 E2E Tests (Playwright)
- [ ] Homepage loads, hero visible
- [ ] Navigation: all anchor links work
- [ ] Language switcher: EN/HI/MR
- [ ] Enquiry form: valid submit → success
- [ ] Enquiry form: invalid submit → errors
- [ ] Auth: login → dashboard
- [ ] Auth: register → email verification
- [ ] Admin: can access `/admin`

### 11.3 Performance Baseline
- [ ] Lighthouse CI (mobile + desktop)
- [ ] Compare before/after metrics

### 11.4 Security Scan
- [ ] `pnpm audit --prod` — 0 high/critical
- [ ] Security headers verified
- [ ] Rate limit tested

### 11.5 Documentation
- [ ] Update `IMPLEMENTATION_REPORT.md`
- [ ] Create `CHANGELOG.md`
- [ ] Document remaining issues in `REMAINING_ISSUES.md`

---

## Task Tracking

| Phase | Tasks | Completed | In Progress | Blocked |
|-------|-------|-----------|-------------|---------|
| 1 | 12 | 0 | 0 | 0 |
| 2 | 14 | 0 | 0 | 0 |
| 3 | 15 | 0 | 0 | 0 |
| 4 | 12 | 0 | 0 | 0 |
| 5 | 12 | 0 | 0 | 0 |
| 6 | 16 | 0 | 0 | 0 |
| 7 | 14 | 0 | 0 | 0 |
| 8 | 12 | 0 | 0 | 0 |
| 9 | 10 | 0 | 0 | 0 |
| 10 | 12 | 0 | 0 | 0 |
| 11 | 12 | 0 | 0 | 0 |
| **Total** | **151** | **0** | **0** | **0** |

---

## Dependencies & Blockers

| Blocker | Impact | Resolution |
|---------|--------|------------|
| Real portfolio content unavailable | Phase 3 delayed | Use placeholder system; document as known limitation |
| Legal review for privacy/terms | Phase 1.2 delayed | Use standard templates; flag for review |
| Supabase RLS audit requires DB access | Phase 8.3 delayed | Document current policies; schedule review |
| Native Hindi/Marathi review | Phase 6, 10 delayed | Use existing translations; flag for native review |

---

## Success Criteria

- [ ] Production build passes
- [ ] Lighthouse: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- [ ] All 56 audit issues addressed or documented as known limitations
- [ ] Portfolio has ≥ 1 real case study
- [ ] Contact form delivers email
- [ ] Privacy/Terms pages live
- [ ] CI/CD pipeline green
- [ ] Zero critical/high security findings
- [ ] All locales functional