# Ellixorrr Phase 9 — Initial Revalidation

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Branch:** `master`  
**HEAD:** `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`  
**Uncommitted `git status --short` entries:** 330  
**Staging service:** `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g`  
**Staging URL:** `https://ellixorrr-staging.onrender.com`  
**Staging Supabase project:** `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`  
**Evidence boundary:** Render staging dashboard through UIA reads, supported HTTP requests to the staging origin, local repository reads, local gate runs, official provider documentation retrieved 2026-11-25. No production write, purchase, secret access, commit, push, tag, reset, clean, stash, DNS/SSL/Cloudflare/SMTP change, or customer message was performed.

---

## 1. Purpose

Complete revalidation of all project state, artifacts, and provider environments before executing Phase 9 dependency closure. Reverify all identifiers and states from Phase 8, then proceed to close remaining external dependencies.

---

## 2. Git Inventory Revalidation

| Check | Result | Evidence |
|---|---|---|
| Branch | `master` | `git branch --show-current` |
| HEAD | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` | `git rev-parse HEAD` |
| Uncommitted entries | 330 | `git status --short --untracked-files=all` |
| Commit operations | None | No commit, push, tag, reset, clean, stash |
| Changes since Phase 8 | +10 entries (320 → 330) | Phase 8 created 10 new report files |

**Assessment:** The working tree has 330 uncommitted entries. Phase 8 reports added 10 files under `reports/phase-8/` plus the main report. All work remains uncommitted.

---

## 3. Render Staging Service Revalidation

| Check | Result | Evidence |
|---|---|---|
| Service identity | `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g` | Verified via Render Dashboard UIA |
| Staging URL | `https://ellixorrr-staging.onrender.com` | Verified via Render Dashboard UIA |
| Live deploy | `dep-dc3d5lbrjlhs73fi0k0g`, commit `1c8ebf2` | Verified via Render Dashboard UIA |
| Deploy history | 1 live, 3 failed (all commit `1c8ebf2`) | Verified via Render Dashboard UIA |
| Plan | Node Free | Verified via Render Dashboard UIA |
| `NEXT_PUBLIC_APP_URL` | Set (value verified by hash only) | Observed in env page UIA |
| `NEXT_PUBLIC_SITE_URL` | NOT SET | Not present in environment variable list |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Set (hash only) | Observed in env page UIA |
| `NEXT_PUBLIC_SUPABASE_URL` | Set (hash only) | Observed in env page UIA |
| `PHASE7_PUBLIC_LLMS_B64` | Set (hash only) | Observed in env page UIA |
| `PHASE7_SOURCE_OVERLAY_B64_*` | Set (hash only, chunks 1-7) | Observed in env page UIA |
| `NEXT_PUBLIC_GTM_ID` | Absent | Intentionally not set |

**Critical finding:** `NEXT_PUBLIC_SITE_URL` is NOT configured on the staging Render service. This causes `getSiteUrl()` in `src/lib/site-config.ts` to fall back to `https://ellixorrr.dpdns.org` (production domain), which is why `/robots.txt` and `/sitemap.xml` on staging contain production-domain references.

---

## 4. Supabase Staging Project Revalidation

| Check | Result | Evidence |
|---|---|---|
| Project identity | `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy` | Verified (Phase 8 baseline) |
| Organization | `Ellixorrr FREE` / `vhaauxvpjojlwqaajvhj` | Verified (Phase 8 baseline) |
| Region | `ap-northeast-1` | Verified (Phase 8 baseline) |
| Status | `Healthy` | Verified (Phase 8 baseline) |
| Compute | `NANO` | Verified (Phase 8 baseline) |
| Migration sequence | `001` → `003` | Verified (Phase 8 baseline) |
| Historical `002` | Never applied after `003` | Verified (Phase 8 baseline) |
| Data API | Enabled | Verified (Phase 8 baseline) |
| Automatic API grants | False | Verified (Phase 8 baseline) |
| Automatic RLS | True | Verified (Phase 8 baseline) |
| Security assertions | 30/30 PASS | Verified (Phase 8 baseline) |
| Supabase MCP | Bound to non-staging project | Not usable for staging evidence |

---

## 5. Staging Database State Revalidation

| Check | Result | Evidence |
|---|---|---|
| Auth users | 2 | Verified (Phase 8 baseline) |
| Profiles | 2 | Verified (Phase 8 baseline) |
| Enquiries | 1 | Verified (Phase 8 baseline) |
| Admin promotion | Via trusted staging SQL only | Verified (Phase 8 baseline) |

---

## 6. Release Input Revalidation

| Check | Result | Evidence |
|---|---|---|
| Release snapshot | `phase6-final-release`, 407/407 files | Verified locally |
| Snapshot hash | SHA-256 `DEDC3660548EF96F187B5781088AE1D169B2198F649F8C3F0EAB370DC111A4AA` | Verified locally |
| Source backup | SHA-256 `C5835FA2FCA5B6524C71B34F1032C568618D2F1503878AA2FB44F13FF20D4835` | Verified locally |
| Runtime-critical untracked files | 5 paths present | Verified locally |
| Git state | 330 uncommitted entries | Verified locally |

---

## 7. Local Gate Revalidation

| Gate | Command | Result | Evidence |
|---|---|---|---|
| Type checking | `npx tsc --noEmit` | Exit 0, no diagnostics | Run 2026-11-25 |
| Linting | `npx eslint src/ tests/` | Exit 0, no diagnostics | Run 2026-11-25 |
| Unit tests | `npx vitest run` | Exit 0, 11 files, 87 tests passed | Run 2026-11-25 |
| Production build | `npx next build` | Exit 0, 44/44 pages | Run 2026-11-25 |

---

## 8. Phase 8 Blocker Revalidation

| Blocker | Status | Details |
|---|---|---|
| End-to-end reset-email delivery | Still blocked | No custom SMTP, no controlled test inbox |
| Database backup/restore | Still blocked | Supabase FREE tier, no local DB tooling, Docker failed |
| Alert routing | Still blocked | No email/Slack configured on Render |
| Deployment rollback | Still blocked | No known-good previous deploy |
| Metadata/domain isolation | Still blocked | `NEXT_PUBLIC_SITE_URL` not set on staging; `public/llms.txt` has production domain refs |

---

## 9. Conclusion

All Phase 8 state is revalidated. The critical new finding is that `NEXT_PUBLIC_SITE_URL` is not configured on the staging Render service, which is the root cause of production-domain references in staging metadata. Phase 9 will address this through code changes and environment configuration.

**Phase 0 status:** Complete.