# Phase 2 Visual Transformation — Baseline Audit

**Status:** Baseline evidence only. No design or code changes were made as part of this audit.

## 1. Capture context

| Field | Value |
| --- | --- |
| Capture date | 2026-11-25 |
| Base URL | `http://localhost:3000` |
| Tooling | Playwright Chromium via `scripts/capture_visual_baseline.py` |
| Server context | Locally built Next.js production server (`npx next start -p 3000`), not a dev server |
| Evidence sources | `reports/visual-transformation/baseline/baseline-results.json` and the screenshots in `reports/visual-transformation/baseline/` |

The capture script performs GET navigations, scrolling, screenshots and DOM measurements only. It does not create users, submit forms or mutate application data.

## 2. Coverage

### Viewport matrix (homepage `/en`)

| Label | Viewport | H1 font-size | H1 line-height | horizontalOverflow |
| --- | --- | --- | --- | --- |
| 360 | 360 × 800 | 48px | 45.6px | false |
| 390 | 390 × 844 | 48px | 45.6px | false |
| 430 | 430 × 932 | 48px | 45.6px | false |
| 768 | 768 × 1024 | 72.96px | 69.312px | **true** |
| 1024 | 1024 × 768 | 97.28px | 92.416px | false |
| 1440 | 1440 × 900 | 136px | 129.2px | false |
| 1920 | 1920 × 1080 | 136px | 129.2px | false |

All seven homepage sections (`home`, `about`, `services`, `why`, `process`, `work`, `contact`) were detected at every viewport. The H1 font family is reported as `"Space Grotesk Variable", "Noto Sans Devanagari Variable", ui-sans-serif, system-ui, sans-serif` at all viewports.

### Routes captured

Captured at both mobile (390 × 844) and desktop (1440 × 900):

- `/en` (`home-en`)
- `/hi` (`home-hi`)
- `/mr` (`home-mr`)
- `/en/auth/login` (`auth-login`)
- `/en/auth/register` (`auth-register`)
- `/en/auth/forgot-password` (`auth-forgot`)
- `/en/auth/reset-password` (`auth-reset`)
- `/en/dashboard` (`dashboard-anon`)
- `/en/admin` (`admin-anon`)
- `/en/does-not-exist` (`not-found`)

Additional captures: per-section screenshots at 1440 (`home`, `about`, `services`, `why`, `process`, `work`, `contact`), and a 390px mobile-drawer interaction.

Localized H1 values: EN `Earn more. / Run simpler.`, HI `ज़्यादा कमाएँ। / आसान चलाएँ।`, MR `अधिक कमवा. / सोप्या पद्धतीने चलवा.`. The same 48px mobile / 136px desktop scale applies to HI and MR routes.

## 3. Visual observations

### Strengths

- The mobile layout is consistent across 360/390/430 and carries the full section set without clipping; no horizontal overflow was measured at those widths.
- Type scale is deliberate and sustained across locales: 48px → 72.96px → 97.28px → 136px, with Devanagari fallback in the same stack.
- The header stays compact (65px on mobile, 81px at tablet/desktop) and does not dominate the viewport.
- Section screenshots confirm a repeatable section rhythm and a restrained palette, giving the page a coherent editorial base to build on.

### Weaknesses

- **Type overwhelms composition.** The 136px desktop H1 with 129.2px line-height (0.95× the font size) dominates the hero; supporting copy and CTAs read as secondary to the display line rather than as a balanced message.
- **Empty hero space.** At 768 and 1440 the hero's visual weight sits in the oversized headline, leaving large quiet areas around it; the overall page is long (bodyHeight 7675px at 768, 7371px at 1440, 7543px at 1920) without a strong focal anchor beyond the type.
- **Weak hierarchy.** The uniform display treatment flattens the distinction between headline, supporting text, section headings and card content; the eye has few reliable entry points.
- **Low-contrast secondary text.** Grey/secondary copy recedes against the dark background, reducing legibility and weakening the content hierarchy.
- **Uniform service/work cards.** The `services` and `work` section screenshots show cards with near-identical visual weight; there is no clear differentiation by priority, outcome or proof.
- **Navigation/footer.** Mobile navigation is reduced to a compact bar plus drawer and desktop to a slim header; the footer closes a very long page without an obvious navigational or section cue. This is an area to verify during the redesign rather than a measured defect.

## 4. Measured issues

1. **Horizontal overflow at 768px.** `scrollWidth = 810` against `innerWidth = 768`, with `horizontalOverflow: true`. The reported overflowing element is an unclassed `span` (`id: null`, `cls: ""`) with `right: 810`. All other viewports report `scrollWidth == innerWidth`.
2. **Repeated aborted prefetch requests.** Across viewport and route captures, GET requests to `/hi?_rsc=…`, `/mr?_rsc=…`, `/en?_rsc=…` and auth routes repeatedly fail with `net::ERR_ABORTED`. These are logged as failed requests by Playwright; they are not attributed to a functional failure in the captured pages.
3. **404 console message on route captures.** Valid route captures (including `/en`, `/hi`, `/mr` and auth pages at mobile and desktop) record `Failed to load resource: the server responded with a status of 404 (Not Found)`. The deliberately invalid `/en/does-not-exist` route also returns HTTP 404 with H1 `This page doesn't exist.` (30.4px). The source of the 404 on valid routes is not identified by this baseline.
4. **Authenticated areas not baselined.** Anonymous captures of `/en/dashboard` and `/en/admin` returned HTTP 200 with `h1: null`, `bodyHeight: 1793` (mobile), `sections: ["(unnamed)"]`, matching the login-page signature rather than a dashboard/admin view. These are login redirects; authenticated dashboard and admin workflows were not captured.

## 5. Interaction evidence

- At 390px, clicking `header button[aria-controls='mobile-nav']` made `#mobile-nav` visible (`visible: true`), captured as `mobile-drawer-390.png`. No console errors were recorded for this interaction; two locale-prefetch requests were aborted.
- Pressing `Escape` removed the drawer: `count: 0` for `#mobile-nav` in the follow-up measurement.

## 6. Limitations

- No authenticated accounts were available; dashboard/admin screenshots are login redirects and no signed-in states were baselined.
- No live data mutations, form submissions or backend state changes were exercised.
- Viewports are emulated in Chromium; no real-device testing was performed.
- No Lighthouse, performance, accessibility or Core Web Vitals scores were collected; no such claims are made here.
- Console and failed-request entries are raw capture diagnostics; root causes (including the 404 and aborted prefetches) were not investigated in this baseline.
- Captures come from a locally built production server, not a deployed environment.

## 7. Representative screenshot references

Paths are relative to repository root:

- `reports/visual-transformation/baseline/home-en-360-top.png`
- `reports/visual-transformation/baseline/home-en-768-top.png`
- `reports/visual-transformation/baseline/home-en-1440-top.png`
- `reports/visual-transformation/baseline/home-en-1440-full.png`
- `reports/visual-transformation/baseline/home-hi-mobile-top.png`
- `reports/visual-transformation/baseline/home-mr-mobile-top.png`
- `reports/visual-transformation/baseline/auth-login-desktop-top.png`
- `reports/visual-transformation/baseline/dashboard-anon-mobile-top.png`
- `reports/visual-transformation/baseline/mobile-drawer-390.png`
- `reports/visual-transformation/baseline/section-services-1440.png`
- `reports/visual-transformation/baseline/section-work-1440.png`
