# Phase 13 — Commit Authorization Request

## Date
2026-11-26

## Repository
`C:\Users\joshi\ellixorrr`

## Request Status

**Awaiting explicit user authorization. No commit, push, tag, reset, clean, stash, Render change, or deployment has been performed.**

## Decision Requested

Authorize a selective staging release from the local `staging-release` branch, limited to the exact commit boundary below. Production must remain on `master`.

## Current Release Decision

| Surface | Decision | Basis |
|---|---|---|
| Staging | **CONDITIONALLY READY** | 103-file manifest verified; install/typecheck/lint/tests/build pass in isolation; pending commit/push/Render authorization |
| Production | **NOT READY / NO-GO** | No production authorization; migration/DB verification not applied to a production target; production branch protection must remain unchanged |

## Exact Commit Boundary

The selective release manifest contains 103 unique paths. Of those, 34 are already clean at HEAD and need no commit. The commit boundary is exactly **69 paths**:

| Git state | Count | Action |
|---|---:|---|
| Modified tracked | 54 | `git add <path>` |
| Untracked | 14 | `git add <path>` |
| Ignored/untracked | 1 | `git add -f next-env.d.ts` |
| **Total to commit** | **69** | Exact staged-set verification required |
| Clean tracked in manifest | 34 | No action; already in `1c8ebf2` |

### Authorized Commit Path List (69)

```text
.env.example
.gitignore
docs/phase4-stage1-report.md
next-env.d.ts
public/llms.txt
README.md
reports/FINAL_SEO_AEO_GEO_IMPLEMENTATION_REPORT.md
reports/PHASE_4_AEO_GEO_REPORT.md
reports/STAGE_2D_REPORT.md
src/actions/admin.ts
src/actions/auth.ts
src/app/[locale]/admin/customers/page.tsx
src/app/[locale]/admin/enquiries/page.tsx
src/app/[locale]/admin/page.tsx
src/app/[locale]/admin/projects/page.tsx
src/app/[locale]/auth/forgot-password/page.tsx
src/app/[locale]/auth/login/page.tsx
src/app/[locale]/auth/register/page.tsx
src/app/[locale]/auth/reset-password/page.tsx
src/app/[locale]/auth/reset-password/ResetPasswordSession.tsx
src/app/[locale]/dashboard/page.tsx
src/app/[locale]/dashboard/profile/page.tsx
src/app/[locale]/dashboard/projects/[id]/page.tsx
src/app/[locale]/dashboard/projects/page.tsx
src/app/[locale]/layout.tsx
src/app/[locale]/not-found.tsx
src/app/[locale]/page.tsx
src/app/globals.css
src/app/robots.ts
src/app/sitemap.ts
src/components/brand/Logo.tsx
src/components/nav/LanguageSwitcher.tsx
src/components/nav/SiteHeader.tsx
src/components/portals/PortalChrome.tsx
src/components/sections/BrandIntro.tsx
src/components/sections/ContactCTA.tsx
src/components/sections/Hero.tsx
src/components/sections/Process.tsx
src/components/sections/SectionShell.tsx
src/components/sections/Services.tsx
src/components/sections/SiteFooter.tsx
src/components/sections/WhyEllixorrr.tsx
src/components/sections/Work.tsx
src/components/ui/AuthShell.tsx
src/components/ui/FeedbackBanner.tsx
src/components/ui/SubmitButton.tsx
src/i18n/locales/en.ts
src/i18n/locales/hi.ts
src/i18n/locales/mr.ts
src/lib/feedback.ts
src/lib/portal-labels.ts
src/lib/services.ts
src/lib/site-config.ts
src/lib/structured-data.ts
src/lib/supabase/client.ts
src/lib/supabase/env.ts
src/lib/supabase/proxy.ts
src/lib/supabase/server.ts
src/lib/validations.ts
supabase/README.md
tests/admin-validation.test.ts
tests/contact-consistency.test.ts
tests/first-customer-lifecycle.test.ts
tests/locales.test.ts
tests/portal-labels.test.ts
tests/profile-action.test.ts
tests/seo.test.ts
tests/services.test.ts
tests/supabase-env.test.ts
```

## Explicitly Not Authorized / Not Included

The following must not be included in the commit or any push:

- `.env.local` — never inspected, copied, exposed, or staged.
- Phase 13 reports and evidence under `reports/phase-13/` — evidence-only additions.
- Phase 12 reports, autonomous-session files, historical reports, generated result sets, screenshots, ZIPs, caches, and local QA scripts not listed above.
- `supabase/tests/003_security_hardening.test.sql` — required DB verification gate, already clean at HEAD, not a replacement for `next-env.d.ts`.
- Any change to GitHub `master`.
- Any tag or release object.
- Any production Render setting or deploy.

## Proposed Commit Subject

`Release: selective staging hardening and portal updates`

Only use this subject if the staged set exactly matches the 69 paths above.

## Authorization Checklist

Please reply with explicit authorization for each item you want performed:

1. **Stage** exactly the 69 listed paths on `staging-release`, including `git add -f next-env.d.ts`.
2. **Verify** that `git diff --cached --name-only` matches the 69 paths exactly.
3. **Commit** those 69 paths on `staging-release` with the proposed subject.
4. **Push** only `staging-release` to GitHub.
5. **Change Render staging** from branch `master` to branch `staging-release`.
6. **Update Render staging environment variables**, if needed, using operator-supplied values only.
7. **Apply DB verification** in order: `001_initial_schema.sql`, then `003_security_hardening.sql`, then `supabase/tests/003_security_hardening.test.sql`; never apply `002` after `003`.
8. **Deploy staging** and verify runtime behavior.
9. **Leave production untouched** on `master`.

Any item not explicitly authorized will remain undone.

## Preservation Evidence

- Branch: `staging-release`
- HEAD: `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`
- Staged entries: 0
- Modified tracked: 54
- Untracked: 318
- Status baseline: 372
- Phase 6 backup SHA-256: `C5835FA2FCA5B6524C71B34F1032C568618D2F1503878AA2FB44F13FF20D4835`
- Phase 6 immutable snapshot: 407/407 files matched
- Isolated release snapshot: 476 files, 0 `.env.local`, 103/103 release files present, 0 hash mismatches, 0 high-confidence secret hits

## Evidence Index

- `reports/phase-13/RELEASE_FILE_CLASSIFICATION.md`
- `reports/phase-13/SELECTIVE_RELEASE_MANIFEST.md`
- `reports/phase-13/RELEASE_BUILD_VERIFICATION.md`
- `reports/phase-13/STAGING_DEPLOYMENT_SEQUENCE.md`
- `reports/phase-13/EXCLUSION_MANIFEST.tsv`
- `reports/phase-13/evidence/`
