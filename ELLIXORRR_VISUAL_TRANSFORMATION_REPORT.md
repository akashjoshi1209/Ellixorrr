# Ellixorrr Visual Transformation Report — Phase 2

**Date:** 2026-11-25  
**Scope:** Local, uncommitted visual transformation of the existing Ellixorrr Next.js App Router site.  
**Evidence:** `reports/visual-transformation/BASELINE.md`, `reports/visual-transformation/BROWSER_QA.md`, `reports/visual-transformation/qa/qa-results.json`, and the screenshots in `reports/visual-transformation/baseline/` and `reports/visual-transformation/qa/`.

## 1. Executive summary

The site has been transformed from a type-heavy dark template into a coherent “Forest Ledger” system: a Swiss rationalist, editorial layout with section numerals, crimson hairline rules, asymmetric dossier composition, and deliberately restrained motion. The transformation preserves the existing stack, routes, `en`/`hi`/`mr` localization, two-role model (`customer` | `admin`), Supabase behavior, Phase 1 engineering work, and all 46 existing tests.

The baseline tablet overflow was fixed, valid-route network noise was removed, localized navigation and auth surfaces were made consistent, and an independent visual review's findings were resolved. All local verification commands pass after the final edits. No deploy, commit, push, migration, live data change, or external account change was performed.

## 2. Scope and constraints

Work was limited to the local working tree. The following constraints were applied throughout:

- Base palette tokens remain exact: Charcoal `#171717`, Forest `#06110c`, Crimson `#A31C1B`, Bone `#F1F0EB`.
- Only derived, same-hue tokens and existing Tailwind utilities were used; no new color family, gradient system, icon library, animation library, or runtime dependency was added.
- No `staff` role or third role was introduced.
- No fabricated clients, testimonials, certifications, partnerships, statistics, outcomes, or business claims were added. Work tiles remain clearly labelled placeholders.
- No supplied video asset existed, so no video was invented or added.
- No destructive Git command, credential exposure, migration, deployment, or live data mutation was performed.

## 3. Baseline evidence

Baseline captures were made from a local production build before any page was modified. Full evidence is in `reports/visual-transformation/BASELINE.md`.

Key baseline conditions:

- Seven homepage sections were present at all seven required widths.
- H1 scale was 48px on mobile, 72.96px at 768, 97.28px at 1024, and 136px at 1440/1920.
- The 768px homepage overflowed: `scrollWidth 810` against a 768px viewport.
- The hero's oversized type dominated the composition and left weak hierarchy.
- Secondary copy was low-contrast; services and work cards had near-identical visual weight.
- Repeated aborted locale-prefetch requests and 404 messages appeared on valid routes.

## 4. Visual direction and design system

The chosen direction, “Forest Ledger,” is an intentional alternative to generic SaaS dark mode:

- **Ledger structure:** oversized section numerals (`01`–`06`), hairline rules, compact uppercase eyebrows, and tabular service rows.
- **Asymmetric dossier hero:** headline on the rationalist grid, with a bordered capability/index panel and a ghost `E` mark instead of a centered marketing hero.
- **Material economy:** flat surfaces, 1px borders, restrained rgba rules, and no shadows or decorative gradients beyond the existing forest atmosphere.
- **Type:** existing `Space Grotesk Variable`, `Inter Variable`, and `Noto Sans Devanagari Variable` stack retained. Display sizes now use tighter `clamp()` utilities; eyebrow and badge sizes were raised to 12px for legibility.
- **Color discipline:** the four base tokens remain unchanged. `--color-crimson-bright` was changed from `#c93534` to `#e15553` solely as the accessible crimson text shade; measured contrast is 5.04:1 on the dossier panel, 4.60:1 on the error banner, and 4.99:1 on the demo badge.

Core utilities were added or refined in `src/app/globals.css`: `display-xl`, `display-lg`, `display-md`, `eyebrow`, `grid-texture`, `ghost-numeral`, `hairline`, `text-muted`, `border-rule`, `border-rule-strong`, and anchor offsets via `scroll-margin-top: 5.5rem`.

## 5. Homepage transformation

The homepage was rebuilt section by section while preserving content and localization keys:

- `Hero.tsx` — asymmetric two-column dossier cover, staged entrance, numbered capability ledger, ghost numeral, and a reduced-motion-safe scroll cue.
- `BrandIntro.tsx` — opening statement and index treatment with a clearer reading hierarchy.
- `Services.tsx` — numbered capability rows rather than uniform cards.
- `WhyEllixorrr.tsx` — editorial rationale with ledger-style separation.
- `Process.tsx` — sequential steps with visible structure and restrained emphasis.
- `Work.tsx` — three explicitly labelled placeholder tiles, differentiated by kind and a visible `Demo` marker for the demo tile. No invented case studies.
- `ContactCTA.tsx` — clearer contact hierarchy and accessible validation behavior.
- `SiteFooter.tsx` — four-column ledger footer with brand, navigation, language, and contact blocks; 768px grid changed to two columns to eliminate the measured footer overflow.

The H1 scale now runs 48px → 64.512px → 86.016px → 120px, avoiding the baseline's 136px dominance while remaining fluid and locale-safe.

## 6. Public page coherence and navigation

Navigation and shared shell work was aligned with the new visual system:

- `SiteHeader.tsx` uses route-aware section hashes so anchor links resolve to the localized homepage from any route.
- `LanguageSwitcher.tsx` preserves the current route when switching language.
- Skip link text is localized and targets `#main-content`, which is programmatically focusable.
- Header, drawer, and footer landmarks are uniquely labelled.
- Mobile trigger and drawer close controls are 44×44; the logo link is at least 44px tall.
- `prefetch={false}` is used on section and auth links that previously produced aborted prefetch noise.
- Localized 404 now uses the shared `AuthShell` with a proper H1.

## 7. Authentication and error-state experience

A new shared `AuthShell` gives login, register, forgot-password, reset-password, and 404 surfaces a consistent dossier treatment with a proper H1. Feedback is rendered only from allowlisted codes through `FeedbackBanner`.

Independent review found a real recovery defect and it was fixed:

- Failed login redirects now carry only a trimmed, length-capped `email` value; the password is never returned.
- The login page restores that value with `defaultValue`.
- A localized `Forgot password?` link was added below the form.
- Final browser evidence: email retained, password empty, alert visible, link targets `/en/auth/forgot-password`.

This keeps the error path useful without exposing Supabase error text or creating an account.

## 8. Customer portal consistency

`PortalChrome.tsx` was introduced as the shared customer portal shell and wired into dashboard, profile, projects, and project-detail pages. It provides:

- localized pending and error states,
- a consistent portal header and navigation,
- `aria-current="page"` on the active portal destination,
- the same ledger/typographic language as the public site,
- no change to the two-role authorization model.

Anonymous captures of customer routes continue to redirect to login, preserving Phase 1 behavior. Authenticated workflows were not exercised because no authorized test account was supplied.

## 9. Admin portal consistency

The same `PortalChrome` shell was applied to admin overview, customers, enquiries, and projects pages. Admin-specific status and role badges were raised from 10.4px to 12px for readability while retaining their existing semantic colors and two-role data. No admin action, approval, deletion, or data mutation was performed during QA.

## 10. Localization and typography

Locale shapes in `src/i18n/locales/en.ts`, `hi.ts`, and `mr.ts` were extended for navigation, portal chrome, auth, pending/error states, and hero labels. Duplicate `sending` keys were removed and `auth.access` is now the shared AuthShell label.

Final QA confirms one H1 per route in all three locales:

- EN: `Earn more. / Run simpler.`
- HI: `ज़्यादा कमाएँ। / आसान चलाएँ।`
- MR: `अधिक कमवा. / सोप्या पद्धतीने चलवा.`

Language switching from `/en/auth/login` produced `/hi/auth/login`, `htmlLang="hi"`, and the localized H1 `लॉग इन करें`.

## 11. Motion and interaction design

Motion remains opt-in and non-blocking:

- `HeroEntrance` and `Reveal` use opacity and transform only, fire once, and never hide content permanently.
- `usePrefersReducedMotion` bypasses spatial animation.
- The previous global `animation-duration: 0.01ms` override was removed in favor of case-by-case handling; non-motion color/border transitions remain available.
- The submit spinner uses `motion-reduce:animate-none`.
- A `<noscript>` rule forces `.motion-reveal` content visible.
- No scroll hijacking, pinned scrolling, scroll jacking, or blocking loader was introduced.

Final reduced-motion evidence: `scrollBehavior: auto` and `animatingMotionReveals: 0`.

## 12. Accessibility and keyboard behavior

Accessibility work was verified by interaction and by local axe-core runs:

- Skip link reaches `#main-content`.
- Mobile drawer opens with trapped focus, closes on Escape, and restores focus.
- Contact validation focuses the first invalid field.
- All visible form controls have accessible labels.
- Visible navigation landmarks are uniquely labelled.
- The `Demo` badge is available to assistive technology.
- Header/menu/drawer targets are 44×44; logo target is at least 44px high.
- No visible leaf text below 12px remains on `/en`.
- axe-core reported zero violations on `/en` at 1440, `/en` at 390, and the login error surface.

Contrast was manually composited for translucent crimson backgrounds because axe does not reliably flag them; all three small-text crimson uses now exceed 4.5:1.

## 13. Responsive behavior and viewport evidence

QA covered 360, 390, 430, 768, 1024, 1440, and 1920px. Final results:

- `scrollWidth === innerWidth` at every width.
- `horizontalOverflow: false` and zero overflowing elements at every width.
- All seven sections detected at every width.
- No console errors, failed requests, or HTTP ≥400 responses on valid routes.
- Header height remains 65px on mobile and 81px at tablet/desktop.

The baseline 768px overflow was traced to a footer contact span extending to `right: 810`; changing the footer grid to two columns at tablet removed it.

## 14. Security and data-handling preservation

Phase 1 security boundaries were preserved:

- Server actions remain server-only; only exported mutations are publicly reachable.
- Login failure still uses an allowlisted error code and never echoes Supabase messages.
- Feedback codes remain allowlisted; crafted query strings cannot render attacker text.
- Redirect targets remain validated as same-origin, locale-prefixed paths.
- The restored login identifier is trimmed and length-capped; no password is placed in a URL.
- No service-role key, credential, or `.env.local` value was inspected or exposed in reports.
- No migration, RLS change, user creation, or live data mutation was performed.

## 15. Performance and dependency discipline

No `package.json`, lockfile, or Next.js configuration dependency was added or removed. The visual system reuses existing Tailwind utilities and the already installed `motion/react`; axe-core was injected from the already installed local package only for verification.

Route-aware `prefetch={false}` removed the baseline's aborted RSC requests. Animations are transform/opacity-only and do not trigger layout shifts. No Lighthouse or real-device performance score was collected, so no performance grade is claimed.

## 16. Browser QA methodology and results

`scripts/capture_visual_qa.py` performs GET navigations, screenshots, DOM measurements, and keyboard/form interactions against the local production server. Full results are in `reports/visual-transformation/BROWSER_QA.md`.

Final capture totals:

- 7 viewport captures,
- 20 route captures (10 routes × mobile and desktop),
- 7 element-level section captures,
- 11 interaction results.

Only `/en/does-not-exist` reports failures, as intended for the 404 fixture. All other routes and interactions are clean. Section screenshots now have seven distinct hashes after the element-level capture fix.

## 17. Independent visual review and issue resolution

An independent interface reviewer using a vision CLI confirmed the coherent visual direction and zero axe violations, but found actionable defects. All were fixed and rechecked:

1. Failed login cleared the typed email — fixed and verified with a live invalid submission.
2. Crimson small text failed 4.5:1 on three dark surfaces — fixed by adjusting the derived crimson text token and verified at 5.04:1, 4.60:1, and 4.99:1.
3. Login offered no recovery path — fixed with the existing localized label and route.
4. Mobile header targets and sub-12px microcopy — fixed; final DOM scan found zero visible text below 12px on `/en`.

The reviewer also identified an invalid `section-about-1440.png` capture artifact; the QA script now captures sections as elements, and the final seven section hashes are distinct. A follow-up independent visual review of the fresh screenshots and live production build **approved** the final state: all prior findings were verified fixed and no visible regression was found.

## 18. Verification commands and actual results

Executed after the final source edits, from `C:\Users\joshi\ellixorrr`:

| Command | Result |
| --- | --- |
| `npx tsc --noEmit` | Passed, no output |
| `npx eslint src/ tests/` | Passed, no output |
| `npx vitest run` | 5 test files passed; 46 tests passed |
| `npx next build` | Compiled successfully; TypeScript finished; 44/44 static pages generated |

A local production server was then started on port 3001 and the final browser QA pass was captured against it. No deploy or commit followed.

## 19. Known limitations, external actions, and completion assessment

Authenticated customer/admin workflows remain untested because no authorized test accounts were supplied. Supabase connectivity, migrations, RLS behavior, SMTP delivery, auth callback URLs, deployed origin configuration, and search indexing require credentials or external access and were not exercised. Real-device and Lighthouse measurements were not performed.

The local visual transformation is complete and verified for all reachable surfaces. The working tree contains the Phase 1 work plus the Phase 2 changes; nothing was committed, pushed, deployed, or changed in live data. Production readiness still depends on the external steps listed in `ELLIXORRR_WEBSITE_TRANSFORMATION_REPORT.md`; this report does not claim any of them were completed.
