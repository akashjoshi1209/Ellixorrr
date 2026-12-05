# Phase 13 — Selective Release Manifest

## Date
2026-11-26

## Repository
`C:\Users\joshi\ellixorrr`

## Manifest Status

This is the authoritative Phase 13 selective release manifest: **103 unique files**. It supersedes the incomplete enumerations in `reports/phase-12/RELEASE_FILE_AUDIT.md` and `reports/phase-12/COMMIT_PLAN.md`.

No file in this manifest was staged, committed, pushed, tagged, reset, cleaned, or stashed.

## Composition

| Group | Count | Git state | Commit implication |
|---|---:|---|---|
| G1 modified tracked | 54 | Modified tracked | Requires commit |
| G2 runtime-critical untracked source | 5 | Untracked | Requires commit |
| G3 Supabase migrations | 3 | Clean tracked | Already in `1c8ebf2`; no new commit needed |
| G4 additional tests beyond G1 | 10 | 8 untracked + 2 clean tracked | 8 require commit; 2 already in `1c8ebf2` |
| G5 Phase 6 missing 29 | 29 | Clean tracked | Already in `1c8ebf2`; no new commit needed |
| G6 de-duplication/correction additions | 2 | 1 untracked + 1 ignored/untracked | `.env.example` requires commit; `next-env.d.ts` requires explicit force-add |
| **Unique total** | **103** | 54 modified + 14 untracked + 1 ignored + 34 clean tracked | 69 paths require commit action if authorized |

The 34 clean tracked paths are included in the release manifest because Phase 6 marks them `Required`, but they are already present at HEAD and need no commit.

## Exact 103-File List

Format: `INDEX | PATH | GROUP | GIT_STATE`.

```text
001 | .env.example | G6_de_duplication_corrections | untracked
002 | .gitignore | G1_modified_tracked | modified tracked
003 | .prettierrc.json | G5_missing_29 | clean tracked
004 | docs/phase4-stage1-report.md | G1_modified_tracked | modified tracked
005 | eslint.config.mjs | G5_missing_29 | clean tracked
006 | next.config.ts | G5_missing_29 | clean tracked
007 | next-env.d.ts | G6_de_duplication_corrections | ignored/untracked
008 | pnpm-workspace.yaml | G5_missing_29 | clean tracked
009 | public/llms.txt | G1_modified_tracked | modified tracked
010 | README.md | G1_modified_tracked | modified tracked
011 | reports/FINAL_SEO_AEO_GEO_IMPLEMENTATION_REPORT.md | G1_modified_tracked | modified tracked
012 | reports/PHASE_4_AEO_GEO_REPORT.md | G1_modified_tracked | modified tracked
013 | reports/STAGE_2D_REPORT.md | G1_modified_tracked | modified tracked
014 | src/actions/admin.ts | G1_modified_tracked | modified tracked
015 | src/actions/auth.ts | G1_modified_tracked | modified tracked
016 | src/app/[locale]/[...rest]/page.tsx | G5_missing_29 | clean tracked
017 | src/app/[locale]/admin/customers/page.tsx | G1_modified_tracked | modified tracked
018 | src/app/[locale]/admin/enquiries/page.tsx | G1_modified_tracked | modified tracked
019 | src/app/[locale]/admin/page.tsx | G1_modified_tracked | modified tracked
020 | src/app/[locale]/admin/projects/page.tsx | G1_modified_tracked | modified tracked
021 | src/app/[locale]/auth/forgot-password/page.tsx | G1_modified_tracked | modified tracked
022 | src/app/[locale]/auth/login/page.tsx | G1_modified_tracked | modified tracked
023 | src/app/[locale]/auth/register/page.tsx | G1_modified_tracked | modified tracked
024 | src/app/[locale]/auth/reset-password/page.tsx | G1_modified_tracked | modified tracked
025 | src/app/[locale]/auth/reset-password/ResetPasswordSession.tsx | G1_modified_tracked | modified tracked
026 | src/app/[locale]/dashboard/page.tsx | G1_modified_tracked | modified tracked
027 | src/app/[locale]/dashboard/profile/page.tsx | G1_modified_tracked | modified tracked
028 | src/app/[locale]/dashboard/projects/[id]/page.tsx | G1_modified_tracked | modified tracked
029 | src/app/[locale]/dashboard/projects/page.tsx | G1_modified_tracked | modified tracked
030 | src/app/[locale]/layout.tsx | G1_modified_tracked | modified tracked
031 | src/app/[locale]/not-found.tsx | G1_modified_tracked | modified tracked
032 | src/app/[locale]/page.tsx | G1_modified_tracked | modified tracked
033 | src/app/apple-icon.png | G5_missing_29 | clean tracked
034 | src/app/favicon.ico | G5_missing_29 | clean tracked
035 | src/app/globals.css | G1_modified_tracked | modified tracked
036 | src/app/icon.png | G5_missing_29 | clean tracked
037 | src/app/icon.svg | G5_missing_29 | clean tracked
038 | src/app/robots.ts | G1_modified_tracked | modified tracked
039 | src/app/sitemap.ts | G1_modified_tracked | modified tracked
040 | src/components/brand/Logo.tsx | G1_modified_tracked | modified tracked
041 | src/components/motion/HeroEntrance.tsx | G5_missing_29 | clean tracked
042 | src/components/motion/MotionProvider.tsx | G5_missing_29 | clean tracked
043 | src/components/motion/ParallaxLayer.tsx | G5_missing_29 | clean tracked
044 | src/components/motion/Reveal.tsx | G5_missing_29 | clean tracked
045 | src/components/motion/usePrefersReducedMotion.ts | G5_missing_29 | clean tracked
046 | src/components/nav/LanguageSwitcher.tsx | G1_modified_tracked | modified tracked
047 | src/components/nav/SiteHeader.tsx | G1_modified_tracked | modified tracked
048 | src/components/portals/PortalChrome.tsx | G2_runtime_critical_untracked | untracked
049 | src/components/sections/BrandIntro.tsx | G1_modified_tracked | modified tracked
050 | src/components/sections/ContactCTA.tsx | G1_modified_tracked | modified tracked
051 | src/components/sections/Hero.tsx | G1_modified_tracked | modified tracked
052 | src/components/sections/Process.tsx | G1_modified_tracked | modified tracked
053 | src/components/sections/SectionShell.tsx | G1_modified_tracked | modified tracked
054 | src/components/sections/Services.tsx | G1_modified_tracked | modified tracked
055 | src/components/sections/SiteFooter.tsx | G1_modified_tracked | modified tracked
056 | src/components/sections/WhyEllixorrr.tsx | G1_modified_tracked | modified tracked
057 | src/components/sections/Work.tsx | G1_modified_tracked | modified tracked
058 | src/components/threeui/EmeraldHorizonBackground.tsx | G5_missing_29 | clean tracked
059 | src/components/threeui/EmeraldHorizonField.tsx | G5_missing_29 | clean tracked
060 | src/components/threeui/emeraldHorizonShaders.ts | G5_missing_29 | clean tracked
061 | src/components/ui/AuthShell.tsx | G2_runtime_critical_untracked | untracked
062 | src/components/ui/FeedbackBanner.tsx | G1_modified_tracked | modified tracked
063 | src/components/ui/SubmitButton.tsx | G1_modified_tracked | modified tracked
064 | src/config.ts | G5_missing_29 | clean tracked
065 | src/i18n/config.ts | G5_missing_29 | clean tracked
066 | src/i18n/dictionaries.ts | G5_missing_29 | clean tracked
067 | src/i18n/locales/en.ts | G1_modified_tracked | modified tracked
068 | src/i18n/locales/hi.ts | G1_modified_tracked | modified tracked
069 | src/i18n/locales/mr.ts | G1_modified_tracked | modified tracked
070 | src/i18n/types.ts | G5_missing_29 | clean tracked
071 | src/lib/admin-data.ts | G5_missing_29 | clean tracked
072 | src/lib/feedback.ts | G1_modified_tracked | modified tracked
073 | src/lib/navigation.ts | G5_missing_29 | clean tracked
074 | src/lib/portal-labels.ts | G2_runtime_critical_untracked | untracked
075 | src/lib/profiles.ts | G5_missing_29 | clean tracked
076 | src/lib/services.ts | G2_runtime_critical_untracked | untracked
077 | src/lib/site-config.ts | G1_modified_tracked | modified tracked
078 | src/lib/structured-data.ts | G1_modified_tracked | modified tracked
079 | src/lib/supabase/client.ts | G1_modified_tracked | modified tracked
080 | src/lib/supabase/enquiry-diagnostics.ts | G5_missing_29 | clean tracked
081 | src/lib/supabase/env.ts | G2_runtime_critical_untracked | untracked
082 | src/lib/supabase/proxy.ts | G1_modified_tracked | modified tracked
083 | src/lib/supabase/server.ts | G1_modified_tracked | modified tracked
084 | src/lib/supabase/types.ts | G5_missing_29 | clean tracked
085 | src/lib/validations.ts | G1_modified_tracked | modified tracked
086 | src/proxy.ts | G5_missing_29 | clean tracked
087 | supabase/migrations/001_initial_schema.sql | G3_supabase_migrations | clean tracked
088 | supabase/migrations/002_security_hardening.sql | G3_supabase_migrations | clean tracked
089 | supabase/migrations/003_security_hardening.sql | G3_supabase_migrations | clean tracked
090 | supabase/README.md | G1_modified_tracked | modified tracked
091 | tests/admin-validation.test.ts | G4_additional_tests | untracked
092 | tests/contact-consistency.test.ts | G4_additional_tests | untracked
093 | tests/enquiry-diagnostics.test.ts | G4_additional_tests | clean tracked
094 | tests/first-customer-lifecycle.test.ts | G4_additional_tests | untracked
095 | tests/locales.test.ts | G1_modified_tracked | modified tracked
096 | tests/portal-labels.test.ts | G4_additional_tests | untracked
097 | tests/profile-action.test.ts | G4_additional_tests | untracked
098 | tests/security.test.ts | G4_additional_tests | clean tracked
099 | tests/seo.test.ts | G4_additional_tests | untracked
100 | tests/services.test.ts | G4_additional_tests | untracked
101 | tests/supabase-env.test.ts | G4_additional_tests | untracked
102 | tsconfig.json | G5_missing_29 | clean tracked
103 | vitest.config.mts | G5_missing_29 | clean tracked
```

## Exclusion Manifest

The full exclusion manifest with one row per excluded path is written to `reports/phase-13/EXCLUSION_MANIFEST.tsv`. It covers the 304 of 372 status entries that are not in the 103-file manifest.

| Exclusion reason | Count |
|---|---:|
| Generated evidence; not release source | 198 |
| Historical report; not release source | 85 |
| Not in selective release manifest; generated/local/historical only | 17 |
| Local visual QA tooling; not release source | 2 |
| Local verification tooling; not required for app runtime | 1 |
| Temporary Python cache | 1 |
| **Total excluded status entries** | **304** |

Additional exclusions outside the Git status baseline:

| Path | Reason |
|---|---|
| `.env.local` | Real local credentials may be present; never inspected, copied, hashed into the release manifest, or staged |

`.env.example` is **not** excluded: it contains placeholder-only values and is included at manifest index 001.

## Integrity Evidence

| Check | Result |
|---|---|
| Manifest unique paths | 103 |
| Group sum | 103 |
| Duplicate paths | 0 |
| Source files missing | 0 |
| Snapshot files missing | 0 |
| SHA-256 source/snapshot mismatches | 0 |
| `.env.local` files in snapshot | 0 |
| High-confidence secret hits in snapshot | 0 |
| Snapshot total files (excluding `.git`, `node_modules`, `.next`, `.env.local`) | 476 |

Evidence files:

- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\release-manifest-103.txt`
- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\release-manifest-103.tsv`
- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\release-manifest-counts.txt`
- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\RELEASE_FILE_SHA256.txt`
- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\SNAPSHOT_MANIFEST_SHA256.txt`
- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\exclusion-manifest.tsv`
- `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase13\snapshot-summary.txt`

## Runtime-Critical Verification

All five runtime-critical untracked source files are present in the manifest and in the working tree:

- `src/components/portals/PortalChrome.tsx`
- `src/components/ui/AuthShell.tsx`
- `src/lib/portal-labels.ts`
- `src/lib/services.ts`
- `src/lib/supabase/env.ts`

## Migration Order Rule

The manifest includes three migrations. Required forward order is:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/003_security_hardening.sql`

`supabase/migrations/002_security_hardening.sql` is a superseded historical migration and **must not be applied after `003_security_hardening.sql`**. `003` explicitly states that it supersedes `002` and is self-contained and idempotent.

## Commit Boundary

If authorization is granted later, the commit boundary is exactly the 69 paths needing action: 54 modified tracked, 14 untracked status entries from the manifest, and `next-env.d.ts` via explicit force-add. The remaining 34 manifest paths are already clean at HEAD.

No commit or push has been performed.
