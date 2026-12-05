# Phase 2 Visual Transformation — Browser QA

**Status:** Passed for the locally built, unauthenticated surfaces. Authenticated customer/admin workflows remain outside scope because no authorized test accounts were supplied.

## 1. Capture context

| Field | Value |
| --- | --- |
| QA date | 2026-11-25 |
| Base URL | `http://localhost:3001` |
| Server | Local production build (`npx next build` followed by `npx next start -p 3001`) |
| Tooling | Playwright Chromium using the installed Chrome executable, via `scripts/capture_visual_qa.py` |
| Evidence | `reports/visual-transformation/qa/qa-results.json` and screenshots in `reports/visual-transformation/qa/` |
| Mutation | Read-only browsing plus two invalid login submissions used to verify error recovery; no live data was changed |

Each capture waits for `domcontentloaded`, then `load`, then 1200 ms before measuring. Screenshots are taken with animations disabled. The script does not create users, write database rows, or change external account state.

## 2. Viewport matrix — `/en`

| Viewport | H1 font-size | H1 line-height | `scrollWidth` / `innerWidth` | Horizontal overflow | Console / failed / HTTP ≥400 |
| --- | ---: | ---: | ---: | --- | --- |
| 360 × 800 | 48px | 45.6px | 360 / 360 | false | 0 / 0 / 0 |
| 390 × 844 | 48px | 45.6px | 390 / 390 | false | 0 / 0 / 0 |
| 430 × 932 | 48px | 45.6px | 430 / 430 | false | 0 / 0 / 0 |
| 768 × 1024 | 64.512px | 61.288px | 768 / 768 | false | 0 / 0 / 0 |
| 1024 × 768 | 86.016px | 81.72px | 1024 / 1024 | false | 0 / 0 / 0 |
| 1440 × 900 | 120px | 114px | 1440 / 1440 | false | 0 / 0 / 0 |
| 1920 × 1080 | 120px | 114px | 1920 / 1920 | false | 0 / 0 / 0 |

All seven homepage sections (`home`, `about`, `services`, `why`, `process`, `work`, `contact`) were present at every viewport. The baseline 768px overflow (`scrollWidth 810`, `horizontalOverflow true`) is resolved: the final QA run reports `scrollWidth 768`, `horizontalOverflow false`, and zero elements extending beyond the viewport.

> Historical correction (2026-11-25): the H1 line-heights in the table above are
> earlier measurements and are retained for traceability. The authoritative
> final values in `qa/qa-results.json` are `47.04px` at 360/390, `63.2218px` at
> 768, `84.2957px` at 1024, and `117.6px` at 1440/1920. All other pass/fail
> fields in the table agree with the final JSON evidence.

## 3. Route matrix

Each route was captured at 390 × 844 and 1440 × 900.

| Route | Status | H1 | H1 count | Console / failed / HTTP ≥400 | Notes |
| --- | ---: | --- | ---: | --- | --- |
| `/en` | 200 | `Earn more. / Run simpler.` | 1 | 0 / 0 / 0 | Seven sections, Devanagari-safe display stack |
| `/hi` | 200 | `ज़्यादा कमाएँ। / आसान चलाएँ।` | 1 | 0 / 0 / 0 | Hindi locale renders correctly |
| `/mr` | 200 | `अधिक कमवा. / सोप्या पद्धतीने चलवा.` | 1 | 0 / 0 / 0 | Marathi locale renders correctly |
| `/en/auth/login` | 200 | `Log in` | 1 | 0 / 0 / 0 | Auth shell, labelled fields |
| `/en/auth/register` | 200 | `Create account` | 1 | 0 / 0 / 0 | Auth shell |
| `/en/auth/forgot-password` | 200 | `Forgot password?` | 1 | 0 / 0 / 0 | Auth shell |
| `/en/auth/reset-password` | 200 | `Reset password` | 1 | 0 / 0 / 0 | Auth shell |
| `/en/dashboard` | 200 | `Log in` | 1 | 0 / 0 / 0 | Anonymous redirect to login, as expected |
| `/en/admin` | 200 | `Log in` | 1 | 0 / 0 / 0 | Anonymous redirect to login, as expected |
| `/en/does-not-exist` | 404 | `This page doesn't exist.` | 1 | 1 / 0 / 1 | Intended 404; console message is the expected failed resource load |

The baseline's repeated `net::ERR_ABORTED` locale-prefetch requests and 404 messages on valid routes are no longer present in the final capture; route-aware section links and auth links use `prefetch={false}`, and valid routes report no bad responses.

## 4. Interaction results

| Check | Result |
| --- | --- |
| Mobile drawer opens and traps initial focus | `visible: true`, `role="dialog"`, `aria-modal="true"`, first focus `Home` |
| Mobile drawer closes on Escape and restores focus | `count: 0`, `focusRestored: true` |
| Skip link reaches main content | Focus starts on `Skip to content` (`#main-content`); active element becomes `main-content` |
| Section link from a non-home route | Resolves to `http://localhost:3001/en#services`; section top `88px` below a `81px` header |
| Section link diagnostics | Zero console errors, zero HTTP ≥400 |
| Language switch preserves current route | `/en/auth/login` → `/hi/auth/login`, `htmlLang="hi"`, H1 `लॉग इन करें` |
| Contact form validation | Four alerts, four invalid fields, focus routed to `contact-name` |
| Reduced motion | `scrollBehavior: auto`, `animatingMotionReveals: 0` |
| Work demo badge | `found: true`, `hiddenFromAT: false`, visible text `Demo` |
| Form labels | `unlabelledFields: []` |
| Navigation landmarks | `Primary navigation`, `Language`, `Navigate` — unique and visible |

No interaction recorded a console error, failed request, or HTTP ≥400 response.

## 5. Post-review fixes rechecked

An independent interface review found four actionable issues after the first post-transformation capture. Each was fixed and rechecked in the live browser:

| Issue | Fix | Recheck evidence |
| --- | --- | --- |
| Failed login cleared the typed email | Failure redirects now carry a trimmed, length-capped `email` parameter; password is never returned. Login page restores it with `defaultValue`. | Invalid login produced `?error=invalid_credentials&email=wrong%40example.com`; email input retained `wrong@example.com`; password value was empty; alert showed `Invalid email or password.` |
| Crimson small text failed 4.5:1 | `--color-crimson-bright` changed from `#c93534` to `#e15553`; the four base palette tokens remained exact. | Measured contrast: `5.04:1` on the dossier panel, `4.60:1` on the error banner, `4.99:1` on the demo badge. |
| Login offered no recovery link | Localized `Forgot password?` link inserted below the form. | Link text `Forgot password?` with href `/en/auth/forgot-password`. |
| Small header targets and sub-12px microcopy | Header/menu/drawer-close targets set to 44×44; logo link `min-h-11 min-w-11`; Hero/Work microcopy and `.eyebrow` raised to 12px; dashboard/admin status badges raised to 12px. | 390px measured logo `49×44`, menu `44×44`, drawer close `44×44`; DOM scan found zero visible leaf text below 12px on `/en`. |

Screenshot: `reports/visual-transformation/qa/login-error-final.png`.

## 6. Automated accessibility checks

`axe-core` was injected from the installed local package (`node_modules/axe-core/axe.min.js`) — no network request — and run against the final production build:

| Surface | Violations |
| --- | ---: |
| `/en` at 1440 × 900 | 0 |
| `/en` at 390 × 844 | 0 |
| `/en/auth/login` with validation error at 1440 × 900 | 0 |

These results complement, but do not replace, the keyboard and focus checks in section 4.

## 7. Section captures

Section screenshots are element-level captures, so each image corresponds to its own section rather than the page top. Distinct SHA-256 prefixes from the final run:

| Section | SHA-256 prefix | Bytes |
| --- | --- | ---: |
| `home` | `b65c474c0c82` | 688740 |
| `about` | `089f50ae030a` | 266078 |
| `services` | `7165d8edf319` | 313223 |
| `why` | `faf927f83d91` | 368755 |
| `process` | `472f90672406` | 353389 |
| `work` | `99f57fe204c4` | 382968 |
| `contact` | `2602748ff0d3` | 434542 |

This resolves the earlier capture artifact where `section-about-1440.png` duplicated the page-top screenshot.

## 8. Representative screenshots

Paths are relative to the repository root:

- `reports/visual-transformation/qa/home-en-360-top.png`
- `reports/visual-transformation/qa/home-en-768-top.png`
- `reports/visual-transformation/qa/home-en-1440-top.png`
- `reports/visual-transformation/qa/home-en-1920-top.png`
- `reports/visual-transformation/qa/home-hi-desktop-top.png`
- `reports/visual-transformation/qa/home-mr-mobile-top.png`
- `reports/visual-transformation/qa/auth-login-desktop-top.png`
- `reports/visual-transformation/qa/auth-login-mobile-top.png`
- `reports/visual-transformation/qa/login-error-final.png`
- `reports/visual-transformation/qa/mobile-drawer-390.png`
- `reports/visual-transformation/qa/contact-validation-390.png`
- `reports/visual-transformation/qa/section-about-1440.png`
- `reports/visual-transformation/qa/section-work-1440.png`
- `reports/visual-transformation/qa/section-contact-1440.png`

## 9. Limitations

- No authenticated accounts were available. `/dashboard` and `/admin` captures are anonymous login redirects, not signed-in portal surfaces.
- Supabase connectivity, RLS, email delivery, callback URLs, migrations, and deployed behavior were not exercised.
- Viewport emulation is not real-device testing. No Lighthouse or real-user performance metrics were collected, so none are claimed.
- The only failing route is the deliberately invalid 404 fixture.
- The independent visual reviewer required a vision CLI because direct image input was unavailable in its session; all of its confirmed findings were additionally verified by DOM/computed-style measurements in this QA pass.

## 10. Outcome

The final browser QA pass is clean for all locally reachable surfaces: no horizontal overflow at any required width, one H1 per route, labelled controls, working keyboard paths, correct locale switching, reduced-motion compliance, zero axe violations on checked surfaces, and no unexpected console or network failures. A follow-up independent visual review of the fresh screenshots and the live production build approved the final state: all earlier findings were verified fixed, with no visible regression. The remaining blockers are external credentials/accounts and deployment verification, not front-end defects.

## Addendum — Phase 8 final browser QA (2026-11-25, port 3002)

This addendum records the final Phase 8 re-run after the last code edit. The
historical Phase 2 tables and notes above are preserved verbatim for
traceability. Port `3001` was already occupied
(`EADDRINUSE: address already in use :::3001`), so the authoritative final run
used `http://localhost:3002`. The final `qa/qa-results.json`,
`reports/phase-3/axe-results.json`, and
`reports/phase-3/phase8-interactions.json` all record that base URL. The local
port-3002 server was stopped after capture.

| Check | Final evidence on port 3002 |
| --- | --- |
| Required viewports | 360, 390, 430, 768, 1024, 1440, and 1920 px all passed. |
| Layout | Every capture reported `horizontalOverflow: false`, `scrollWidth === innerWidth`, zero `overflowingElements`, and `h1Count: 1`. |
| H1 line-height | `47.04px` at 360/390, `63.2218px` at 768, `84.2957px` at 1024, and `117.6px` at 1440/1920. These are the authoritative final values; the earlier numbers above remain historical. |
| Network/runtime | Zero console errors, failed requests, and bad responses on valid routes across viewport and route captures. |
| Routes | 20 captures at 390 × 844 and 1440 × 900 across localized homepages, auth routes, anonymous portal redirects, and the intentional 404. The intended 404 is the only bad response. |
| Interactions | 11 checks passed, including skip link, localized section anchors, route-preserving language switch, contact-validation focus, reduced motion, demo-badge exposure, form labels, and unique navigation landmarks. |
| axe-core | `reports/phase-3/axe-results.json` records 0 violations across desktop and mobile `en`, `hi`, and `mr` homepages plus `/en/auth/login?error=invalid_credentials`. |
| Indic display | `reports/phase-3/phase8-interactions.json` records `134.4px` H1 line-height at 120px font size for both `hi` and `mr` desktop homepages. |
| Language state | Every language link exposes `aria-current="page"` in `en`, `hi`, and `mr`; active portal navigation does the same. |
| Drawer focus | The mobile drawer now restores focus to `Open menu` after both close-button and nav-link dismissal. `drawer_closed_after_nav: true` confirms the nav-link path also closes the drawer. This extends the earlier Escape/close-button evidence in section 4. |

Final local gates were re-run after the last code edit: `npx tsc --noEmit`
passed with no diagnostics, `npx eslint src/ tests/` passed with no diagnostics,
`npx vitest run` passed 9 files and 76 tests, and `npx next build` generated
44/44 pages. No authenticated customer/admin surface was QA'd because no
authorized test accounts were available. Supabase, RLS, email delivery,
deployment, real-device performance, and native-speaker review remain external
prerequisites documented in `PRODUCTION_READINESS_CHECKLIST.md`.
