# Phase 15 Checkpoint D — Overlay Removal and Staging Environment Verification

**Date:** 2026-11-26  
**Service:** `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g`  
**Status:** Git-source staging build verified; obsolete overlay configuration removed; staging ownership verified.

## Verified facts

- Corrected staging build command saved and read back: `corepack pnpm install --frozen-lockfile && corepack pnpm build`.
- Start command unchanged: `./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT`.
- Git-source build deploy `dep-dc46726q1p3s73d1qgsg` reached `Deploy succeeded` / `Live` on commit `3e462941a449b3a260b01008df1f84fca2b3d90f`; 44/44 static pages generated and the service reported live.
- Only after that successful build, the obsolete staging variables were deleted: `PHASE7_PUBLIC_LLMS_B64`, `PHASE7_SOURCE_OVERLAY_B64`, and `PHASE7_SOURCE_OVERLAY_B64_02` through `PHASE7_SOURCE_OVERLAY_B64_07`.
- `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_SITE_URL` were set to the staging URL and independently verified via Render's `Copy value` control; values are not printed in this report.
- The environment-triggered deploy `dep-dc46caui0phs7399iojg` reached `Deploy succeeded` / `Live` on commit `3e462941a449b3a260b01008df1f84fca2b3d90f`, duration `1m 4s`, trigger `Environment updated`.
- That deploy log showed 44/44 static pages, `Build successful 🎉`, `Ready in 1400ms`, and `Your service is live 🎉`.
- Final Render staging env page contains exactly four keys: `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`.
- Purple DP Supabase verification: project `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy` is present in the Ellixorrr organization. Project URL and publishable key were copied through the dashboard and matched the corresponding Render staging values without printing secrets.
- Production service `srv-dc21gqd6e07s73em9k1g` remains untouched; no production deploy, env change, database change, DNS/SSL change, or Git push to `master` was performed.

## Scope boundary

Next work remains staging-only: live app/auth/database verification and local regression checks. No production launch operation is authorized.
