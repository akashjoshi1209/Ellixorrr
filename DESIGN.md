# Ellixorrr Design System

## Direction

Ellixorrr uses a dark, editorial, technology-forward visual language: oversized
display type, restrained color, clear section rhythm, and subtle depth. The
interface should feel premium and precise without borrowing credibility from
unverified client logos, testimonials, or statistics.

## Color tokens

Defined in `src/app/globals.css` via Tailwind `@theme`:

| Token | Hex | Use |
| --- | --- | --- |
| `charcoal` | `#171717` | Primary page background and dark surfaces |
| `forest` | `#06110c` | Deep secondary surfaces and mobile drawer |
| `crimson` | `#a31c1b` | Primary accent, status emphasis, focus-adjacent fills |
| `crimson-bright` | `#e15553` | Higher-contrast interactive/focus shade |
| `bone` | `#f1f0eb` | Primary text and light interactive surfaces |

Do not introduce unrelated accent hues. Use opacity steps of existing tokens
for hierarchy (`bone/70`, `bone/50`, `bone/10`, and similar).

> Historical correction (2026-11-25): this table previously recorded
> `crimson-bright` as `#c93534`. The authoritative implementation value is
> `#e15553` in `src/app/globals.css:13`; the old value is retained here only as
> a historical record and must not be used in new work.

## Typography

- Display: `Space Grotesk Variable`, with `Noto Sans Devanagari Variable`
  fallback for Hindi and Marathi.
- Body: `Inter Variable`, with the same Devanagari fallback.
- Editorial scale: `display-xl`, `display-lg`, `display-md`, and supporting
  body/eyebrow utilities in `globals.css`.
- Devanagari receives extra line-height through `:lang(hi)` and `:lang(mr)`.

## Layout and spacing

- Maximum content width: `max-w-7xl`.
- Responsive gutter: `--spacing-gutter: clamp(1.25rem, 5vw, 6rem)`.
- Section rhythm is deliberately generous on desktop and compressed on mobile.
- Prefer CSS grid with explicit mobile stacking over fixed breakpoints.
- Keep touch targets comfortably tappable; icon-only controls require an
  accessible label.

## Motion

- Use `Reveal`, `HeroEntrance`, and `ParallaxLayer` from `src/components/motion`.
- Entrances use restrained opacity/transform transitions, not large page
  takeovers.
- `MotionProvider` respects the user's reduced-motion preference; CSS disables
  smooth scrolling under `prefers-reduced-motion: reduce`.
- Ambient Three.js visuals are decorative and must stay behind content.
- Every motion effect must have a static fallback and avoid blocking input.

## Components

### Header and navigation

- Desktop uses inline section links; mobile uses a modal drawer.
- The drawer locks background scroll, traps Tab focus, supports Escape, and
  restores focus to the trigger.
- The profile link is role-aware: admins go to `/[locale]/admin`, customers to
  `/[locale]/dashboard`.
- Language switching preserves the current locale context.

### Contact form

- Canonical `service_type` values are shared by the form, Zod schema, and
  stored data.
- Visible labels are localized per language.
- Invalid fields get `aria-invalid`, an `aria-describedby` error, a crimson
  border, and focus on the first invalid control.
- Pending state uses a localized label, a spinner icon, `aria-busy`, and a
  disabled submit button.
- Server validation remains authoritative.

### Feedback

- `FeedbackBanner` only renders allowlisted codes resolved through
  `src/lib/feedback.ts`.
- Raw query strings are never rendered as text.
- Success and error messages use `role="alert"` where appropriate.

### Work section

- Placeholders must be labeled as client placeholders, personal experiments,
  or prototypes.
- Do not convert them into testimonials or case studies without a real,
  approved engagement.

## Accessibility

- Use semantic landmarks, labeled controls, and meaningful link text.
- Keep `:focus-visible` styling via `2px solid var(--color-crimson-bright)` with
  a `3px` offset.
- Decorative icons use `aria-hidden="true"`.
- Form errors are announced and associated with their inputs.
- Locale changes must not leave the user in an untranslated flow.
- Modals must be keyboard dismissible and focus-contained.

## Localization rules

- All user-facing copy belongs in `src/i18n/locales/{en,hi,mr}.ts`.
- Do not hardcode English into pages or components.
- New dictionary keys must be added to all three locales; parity is tested.
- Canonical machine values such as service types and feedback codes are not
  translated.

## Responsive behavior

- Start from a single-column mobile layout and enhance at larger breakpoints.
- Use `md:` and `lg:` for genuine layout changes, not cosmetic drift.
- Keep the hero, service cards, contact channels, and form usable at narrow
  widths.
- Verify Devanagari rendering at small sizes; avoid tight line-height.

## Anti-patterns

- Invented social proof, fake metrics, or unverified certifications.
- Bright new accent colors or gradient-heavy card spam.
- Large motion that delays reading or interaction.
- Translating stored enum values.
- Client-only authorization checks.
- Service-role credentials in browser bundles or client components.

## Design Audit Notes (2026-12-04)

### Automated Audit Findings (Design Score: 100/100, AI Slop: 0/100)

**WebGL Color Count:** Automated tools report 26 unique colors in the DOM.
This includes intermediate gradient colors from the Three.js Emerald Horizon
animated shader (hero background). The *semantic* design system palette is
8 colors (5 base + 3 derived). No action needed — this is expected for
WebGL-rendered gradients.

**Spacing Scale:** 22 unique spacing values detected. This reflects Tailwind
4's default 4px-base scale (0.25rem steps) plus the custom `--spacing-gutter`.
The scale is consistent; no refactoring needed.

**Geist Font:** `__nextjs-Geist` appears in computed styles from
`@next/third-parties/google` (Google Tag Manager integration). It is **not**
referenced in project CSS or loaded via `@fontsource-variable`. The project
explicitly loads Inter Variable, Space Grotesk Variable, and Noto Sans
Devanagari Variable. No action needed.

**Skip Link:** Added during audit fix loop to `src/app/[locale]/layout.tsx`
for WCAG 2.4.1 compliance (bypass blocks).

**Three.js Brand Alignment:** Emerald Horizon shader updated to use brand
palette (crimson/forest) instead of original emerald green. See
`src/components/threeui/emeraldHorizonShaders.ts` and
`src/components/threeui/EmeraldHorizonBackground.tsx`.

Full audit report: `design-audit-report/FINAL_DESIGN_AUDIT_REPORT.md`
