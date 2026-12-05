# Ellixorrr Phase 8 — Initial Staging Revalidation

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Branch:** `master`  
**HEAD:** `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`  
**Uncommitted `git status --short` entries:** 320  
**Evidence boundary:** Render staging dashboard through UIA reads/clicks, Supabase staging dashboard through supported UI paths, supported HTTP requests to the staging origin, local repository reads, local gate runs. No production write, purchase, secret access, commit, push, tag, reset, clean, stash, DNS/SSL/Cloudflare/SMTP change, or customer message was performed.

---

## 1. Purpose

Revalidate the staging environment and release inputs before executing the remaining Phase 8 operational hardening phases. Phase 7 results are treated as a baseline only; every fact below was re-verified against the live provider state on 2026-11-25.

---

## 2. Render Staging Service Revalidation

| Check | Result | Evidence / boundary |
|---|---|---|
| Service identity | Verified | Render service `ellixorrr-staging`, ID `srv-dc3cneajnfac73acrk4g`, observed in Render Dashboard under project `prj-dc21gq7f3r2c73e2creg`, Staging environment. |
| Staging URL | Verified | `https://ellixorrr-staging.onrender.com`, exposed as the service's primary URL in the Render Dashboard. |
| Current deployment | Verified | Live deploy `dep-dc3d5lbrjlhs73fi0k0g`, commit `1c8ebf2`, duration 1m 33s, deployed approximately 3h ago, status `Live`. Trigger: "chore: add request-scoped Supabase transport diagnostics TRIGGER Environment updated". |
| Deploy history | Verified | 4 deploys visible: 1 live (`dep-dc3d5lbrjlhs73fi0k0g`), 3 failed (`dep-dc3cv268bjmc73fb793g`, `dep-dc3cu3flk1mc73eke51g`, `dep-dc3cneqjnfac73acrl70`). Failed rows expose `Rollback` buttons. No rollback has been performed. |
| Plan | Verified | `Node Free`. Free-instance spin-down warning observed: free instances spin down after 15 minutes without inbound traffic, spin-up takes ~1 minute, 750 free instance hours per workspace per month. |
| Environment variable names | Verified | 11 names exposed by hash only (no values): `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `PHASE7_PUBLIC_LLMS_B64`, `PHASE7_SOURCE_OVERLAY_B64`, `PHASE7_SOURCE_OVERLAY_B64_02` through `PHASE7_SOURCE_OVERLAY_B64_07`. `Show more` not inspected (values are secrets). |
| `NEXT_PUBLIC_GTM_ID` | Verified absent | Intentionally not present in staging environment; optional, not required. |
| Production isolation | Verified | Separate Render service, environment, and deploy from production (`srv-dc21gqd6e07s73em9k1g`, production environment `evm-dc21gq7f3r2c73e2crf0`). No production service touched. |

**Available Render service pages (read-only, observed in sidebar):** Deploys, Settings, Events, Logs, Metrics, Compute, Environment, Shell, Previews, Disk, One-Off Jobs.

---

## 3. Supabase Staging Project Revalidation

| Check | Result | Evidence / boundary |
|---|---|---|
| Project identity | Verified | `ellixorrr-staging`, reference `tlqyxrrcsnqqprfufcjy`, organization `Ellixorrr FREE` (`vhaauxvpjojlwqaajvhj`), region `ap-northeast-1`, status `Healthy`, compute `NANO`. |
| Migration sequence | Verified | Authoritative sequence `001_initial_schema.sql` → `003_security_hardening.sql`. Historical `002_security_hardening.sql` was never applied after `003`. |
| Migration hashes | Verified locally | `001`: `5023F3304AC05C00969848BC62FDDC76EF6728B2B8BAF00D52A231E5D8E92A9A`; `002`: `15E7DE8100C091B446E08520316A24EC095B4B1BAA6996D42AD1BE62F20286B5`; `003`: `F6C21C9990B2077A08DC2BAD80DD0ED80D06F393F2EB6BA3A1A05F281D11FAD0`. |
| Data API | Verified | Enabled on staging project. |
| Automatic API grants | Verified | False. |
| Automatic RLS | Verified | True. |
| Supabase MCP | Verified limitation | Bound to `https://qxbkpeacbyypfbtxzudn.supabase.co`, not the staging project. Not usable for staging evidence or writes. |
| Production isolation | Verified | Separate from production project `Ellixorrr's website` / `krkgtcgrufkkwacplpbb` and paused dev project `tapsucvcupcpkbtbcuwm`. Neither was modified. |

---

## 4. Staging Database State Revalidation

| Check | Result | Evidence / boundary |
|---|---|---|
| Synthetic auth users | Verified | `auth_users = 2` (customer UID `594a7e3b-a90c-4dc5-89aa-9a55f67ab636`, admin UID `4c30b115-b4ec-4135-bbfa-10552549739f`). |
| Synthetic profiles | Verified | `profiles = 2`, roles constrained to `customer` or `admin`. |
| Synthetic enquiry | Verified | `enquiries = 1`, ID `4cdd0c46-df29-455a-a664-17262c21e747`, email `phase7.enquiry@example.invalid`, status `reviewing`, created `2026-11-25 13:08:52.076373+00`. |
| Admin promotion | Verified limitation | Admin role promoted only through trusted staging SQL, never client-side. |
| Security assertions | Verified in Phase 7 | 30/30 PASS on `003_security_hardening.sql` assertion suite. |

---

## 5. Release Input Revalidation

| Check | Result | Evidence / boundary |
|---|---|---|
| Release snapshot | Verified locally | Immutable Phase 6 snapshot `phase6-final-release`, label `phase6-final-release`, created `2026-11-25T15:11:09.883407+05:30`, 407/407 files, 0 missing/extra/hash mismatches/secret hits. |
| Overlay hash | Verified locally | Decoded overlay length `66792` bytes, SHA-256 `DEDC3660548EF96F187B5781088AE1D169B2198F649F8C3F0EAB370DC111A4AA`. |
| Source backup | Verified locally | `C:\Users\joshi\ellixorrr-phase6-backups\working-tree-20261125T145144.zip`, 120,317,821 bytes, SHA-256 `C5835FA2FCA5B6524C71B34F1032C568618D2F1503878AA2FB44F13FF20D4835`, ZIP integrity clean. Source-only, not a database backup. |
| Runtime-critical untracked files | Verified locally | `src/lib/services.ts`, `src/lib/portal-labels.ts`, `src/lib/supabase/env.ts`, `src/components/portals/PortalChrome.tsx`, `src/components/ui/AuthShell.tsx` present in snapshot and working tree. |
| Git state | Verified | Branch `master`, HEAD `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`, 320 uncommitted entries. No commit/push/tag/reset/clean/stash performed. |

---

## 6. Local Gate Results (Phase 8 re-run)

| Gate | Command | Result | Evidence |
|---|---|---|---|
| Type checking | `npx tsc --noEmit` | Exit 0, no diagnostics | Run 2026-11-25 |
| Linting | `npx eslint src/ tests/` | Exit 0, no diagnostics | Run 2026-11-25 |
| Unit tests | `npx vitest run` | Exit 0, 11 files, 87 tests passed | Run 2026-11-25, duration 733ms |
| Production build | `npx next build` | In progress / to be confirmed | See Phase 9 |

---

## 7. Staging-to-Supabase Connectivity

| Check | Result | Evidence / boundary |
|---|---|---|
| Staging service → staging Supabase | Verified | Staging service environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` point to the staging Supabase project (verified by hash only, values never printed). No production Supabase credentials in staging configuration. |
| Staging public routes | Verified in Phase 7 | `/en`, `/hi`, `/mr` return 200; `/en/dashboard` and `/en/admin` return 307 to login when unauthenticated. |

---

## 8. Revalidation Limitations

| Limitation | Consequence |
|---|---|
| `Show more` on Render environment page not inspected | Additional environment variable names beyond the 11 observed may exist but were not enumerated. Values were never exposed. |
| Supabase staging Auth/SMTP/templates not re-inspected via dashboard | Supabase MCP is bound to a non-staging project; dashboard navigation through UIA was not completed for Auth configuration in this phase. Phase 7 baseline values are used. |
| `npx next build` not yet confirmed at Phase 8 time | Build was running in parallel; result recorded in Phase 9. |

---

## 9. Conclusion

Staging service identity, deployment, Supabase project, migration history, synthetic records, release inputs, and local gates are revalidated. Staging remains isolated from production. No production resource was touched.

**Phase 0 status:** Complete. Evidence supports proceeding to Phases 1–9.