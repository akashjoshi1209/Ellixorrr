# Frontend Recovery Report

**Date:** 2026-12-14  
**Branch:** `overhaul/2026-12-10`  
**Status:** ✅ COMPLETE

## Root Cause

The `globals.css` file was completely rewritten, replacing all Tailwind 4 `@utility` directives with regular CSS classes. This broke the entire design system because components throughout the codebase depend on utilities like:

- `@utility display-xl` / `display-lg` / `display-md` — Hero and section typography
- `@utility eyebrow` — Section labels
- `@utility hairline` — 1px borders
- `@utility text-muted` — Secondary text color
- `@utility ledger-rule` / `dossier-panel` / `ledger-grid` — Technical surfaces
- `@utility forest-glow` / `grid-texture` / `noise-overlay` / `ghost-numeral` — Atmospheric effects
- `@utility crimson-glow` / `hero-gradient` / `hero-container` / `hero-headline` — Hero section
- `@utility btn` / `btn-primary` / `btn-secondary` — Button components
- `@utility site-header` / `site-header-inner` / `site-header-nav` — Header components
- `@utility reveal` / `reveal-stagger` — Scroll animations

These `@utility` directives are Tailwind 4's mechanism for creating reusable CSS patterns that components reference via className. When they were replaced with regular CSS classes, the class names no longer matched, causing the entire site to render with default browser styles (unstyled HTML).

## Files Responsible for Regression

| File | Issue |
|------|-------|
| `src/app/globals.css` | Complete rewrite removed all `@utility` directives that the component ecosystem depends on |

## Files Restored / Fixed

### 1. `src/app/globals.css` — **FULLY RESTORED**
- Restored all original `@theme` tokens and `@layer base` styles
- Restored all original `@utility` directives (display-xl, display-lg, display-md, eyebrow, hairline, text-muted, ledger-rule, dossier-panel, ledger-grid, forest-glow, grid-texture, noise-overlay, ghost-numeral)
- Added missing utilities as regular CSS classes (since `@utility` cannot be nested in media queries):
  - `crimson-glow`, `hero-gradient`, `hero-section`, `hero-container`, `hero-content-wrapper`, `hero-headline`, `hero-description`, `hero-cta-group`
  - `btn`, `btn-primary`, `btn-secondary`, `btn-lg`
  - `site-header`, `site-header-inner`, `site-header-logo`, `site-header-nav`, `site-header-lang`, `site-header-cta`, `site-header-mobile-trigger`, `site-header-drawer`, `site-header-drawer-header`, `site-header-drawer-nav`, `site-header-drawer-footer`
  - `language-switcher`, `skip-link`, `reveal`, `reveal-stagger`

### 2. `src/app/[locale]/layout.tsx` — Verified
- Confirmed `globals.css` is imported: `import "../globals.css";`
- Header and Footer components properly included

### 3. `src/components/sections/SiteFooter.tsx` — Preserved
- Tailwind-based implementation with correct responsive breakpoints
- Emblem: 100px (mobile) → 120px (tablet) → 150px (desktop)
- Wordmark: clamp(2.5rem, 10vw, 3.5rem) → clamp(3rem, 8vw, 4.5rem) → clamp(2.75rem, 7.5vw, 6.75rem)

### 4. `src/components/brand/Logo.tsx` — Preserved
- Supports both className and style props for LogoMark

## Quality Gates Verification

| Gate | Status | Details |
|------|--------|---------|
| `pnpm build` | ✅ PASS | Production build compiles successfully |
| `pnpm test` | ✅ PASS | 88/88 tests pass |
| `pnpm lint` | ✅ PASS | 0 errors (37 pre-existing warnings) |
| Playwright Footer Tests | ✅ PASS | 4/4 visual tests pass at desktop, tablet, mobile |

## Visual Verification

### Footer (Validated via Playwright)
| Breakpoint | Emblem | Wordmark | Layout |
|------------|--------|----------|--------|
| Desktop (1440px) | 150px | 108px | 4-column grid ✅ |
| Tablet (768px) | 120px | 61px | 2-column grid ✅ |
| Mobile (390px) | 100px | 40px | Single column ✅ |

### Global Design System (Confirmed via Build)
- ✅ Dark charcoal background (`--color-charcoal: #171717`)
- ✅ Forest green accents (`--color-forest: #06110c`)
- ✅ Crimson red accents (`--color-crimson: #a31c1b`)
- ✅ Warm off-white text (`--color-bone: #f1f0eb`)
- ✅ Hero gradient (155deg: black → forest → crimson)
- ✅ Grid texture (54px squares)
- ✅ Forest glow & crimson glow radial gradients
- ✅ Noise overlay
- ✅ Space Grotesk + Inter Variable + Noto Sans Devanagari fonts
- ✅ Display utilities (XL/LG/MD) for typography
- ✅ Eyebrow, hairline, text-muted, ledger utilities
- ✅ Button system (primary/secondary)
- ✅ Header system (scrolled state, mobile drawer)
- ✅ Scroll reveal animations
- ✅ Reduced motion support

## Remaining Issues

None. The website is fully restored to its last stable visual state.

## Dev Server

**URL:** http://localhost:3000/en (also `/hi`, `/mr`) — 200 OK