# Ellixorrr Phase 7 — Staging Provisioning and Deployment Evidence

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Evidence boundary:** official Render and Supabase dashboards through UIA reads/clicks, supported shell HTTP requests to the staging origin, and repository reads. No typed browser attachment, secret file, clipboard secret, production service, production database, DNS, SSL, Cloudflare, or SMTP setting was used or changed.

---

## 1. Isolation model

| Layer | Production identifier | Staging identifier | Production change made |
| --- | --- | --- | --- |
| Render workspace | `A Akash's workspace` | Same workspace, separate `Staging` environment | None |
| Render project | `prj-dc21gq7f3r2c73e2creg` | Same project, separate environment | None |
| Render environment | `evm-dc21gq7f3r2c73e2crf0` | `evm-dc3cahfavr4c73f055t0` | None |
| Render service | `srv-dc21gqd6e07s73em9k1g` | `srv-dc3cneajnfac73acrk4g` | None |
| Render live deploy | `dep-dc2m4v2vcj2c73fee7fg` | `dep-dc3d5lbrjlhs73fi0k0g` | None |
| Render URL | Production origin, read-only checks only | `https://ellixorrr-staging.onrender.com` | None |
| Supabase project | `Ellixorrr's website` / `krkgtcgrufkkwacplpbb` | `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy` | None |
| Supabase organization | Existing production ownership, untouched | `Ellixorrr FREE` / `vhaauxvpjojlwqaajvhj` | None |

The staging service and staging database are separate resources. No production deploy, rollback, migration, RLS/grant/data edit, reset, secret change, service-setting change, DNS/SSL/Cloudflare change, or deployment trigger was performed.

---

## 2. Deployment input

| Input | Evidence |
| --- | --- |
| Source basis | Phase 6 immutable release snapshot `phase6-final-release`, not fresh `HEAD`. |
| Snapshot root | `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase6-release-final-20261125T151100` |
| Snapshot identity | `master` / `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`; 407 files; 0 missing, extra, or hash-mismatched files; 0 high-confidence secret hits. |
| Overlay archive | Reconstructed from seven base64 environment chunks with expected decoded length `66792` and SHA-256 `DEDC3660548EF96F187B5781088AE1D169B2198F649F8C3F0EAB370DC111A4AA`. |
| Overlay chunk sizes | `chunk01`–`chunk06`: 10000 base64 characters each; `chunk07`: 6792. |
| Public metadata overlay | `PHASE7_PUBLIC_LLMS_B64`, decoded into `public/llms.txt` at build time. |
| Environment values | Verified by UIA through displayed hashes only. No value was opened, copied, printed, stored, or read from `.env.local`. |
| Commit operations | None. No commit, push, tag, reset, clean, stash, or branch change was used to create the deploy input. |

Render environment variable names present in the staging environment:

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | Staging origin for reset and other absolute redirects. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Staging publishable key. |
| `NEXT_PUBLIC_SUPABASE_URL` | Staging Supabase URL. |
| `PHASE7_PUBLIC_LLMS_B64` | Base64 `llms.txt` overlay. |
| `PHASE7_SOURCE_OVERLAY_B64` | Source overlay chunk 1. |
| `PHASE7_SOURCE_OVERLAY_B64_02` … `PHASE7_SOURCE_OVERLAY_B64_07` | Source overlay chunks 2–7. |

`NEXT_PUBLIC_GTM_ID` was intentionally absent; it is optional and was not added.

Build command used on Render (verbatim, no secrets):

```sh
for v in PHASE7_SOURCE_OVERLAY_B64 PHASE7_SOURCE_OVERLAY_B64_02 PHASE7_SOURCE_OVERLAY_B64_03 PHASE7_SOURCE_OVERLAY_B64_04 PHASE7_SOURCE_OVERLAY_B64_05 PHASE7_SOURCE_OVERLAY_B64_06 PHASE7_SOURCE_OVERLAY_B64_07; do printf %s "$(printenv "$v")"; done | base64 -d | tar -xJf - && printf %s "$PHASE7_PUBLIC_LLMS_B64" | base64 -d > public/llms.txt && corepack pnpm install --frozen-lockfile && corepack pnpm build
```

Start command used on Render:

```sh
./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT
```

---

## 3. Render deployment history and root cause

| Deploy | Result | Evidence |
| --- | --- | --- |
| `dep-dc3cneqjnfac73acrl70` | Failed | Build log showed `xz: (stdin): File format not recognized`, `tar: Child died with signal 13`, `tar: Error is not recoverable: exiting now`, and `==> Build failed 😞`. |
| `dep-dc3d5lbrjlhs73fi0k0g` | Succeeded / `Live` | Build completed, 44/44 static pages generated, app log reported `05:53:14 PM ==> Your service is live 🎉` and `Available at your primary URL https://ellixorrr-staging.onrender.com` (UIA snapshot `s0000045e`, elements 103 and 107). |

Root cause of the first failure was a concatenated overlay environment payload that decoded to an invalid xz/tar archive. The corrected seven-chunk overlay decoded to the expected archive hash and completed the build. No source file was changed in the repository to work around this; the fix was confined to staging environment input.

---

## 4. Service and account settings observed

| Setting | Observed value | Evidence boundary |
| --- | --- | --- |
| Service plan | Free instance; `Your free instance will spin down with inactivity, which can delay requests by 50 seconds or more.` | Render staging dashboard, UIA snapshot `s0000045c`, elements 75–76. |
| Billing state | `Current Plan Hobby`; `9.93 hours / 750 hours` free instance hours available at the time of provisioning. | Render billing dashboard read only. |
| Connected repository | None on staging service. | Render staging settings. |
| Auto deploy / deployment trigger | None configured; deployment was started explicitly for this staging service. | Render staging settings. |
| Database backups/migrations in Supabase staging | No connected repo, no migration history beyond manual SQL, no backup configuration. | Supabase staging dashboard. |
| External monitoring subscription | None purchased or configured. | No charge, no add-on, no monitoring service. |

No upgrade, purchase, paid add-on, resource increase, or monitoring subscription was approved or made. Provisioning stayed inside the free Render instance and free Supabase project.

---

## 5. Supabase URL configuration

The following were saved and then confirmed after a dashboard reload:

| Setting | Value |
| --- | --- |
| Site URL | `https://ellixorrr-staging.onrender.com` |
| Additional redirect URLs | Root staging URL plus `/en/auth/reset-password`, `/hi/auth/reset-password`, `/mr/auth/reset-password` |
| Total URLs | 4 |

This configuration supports the localized reset links built by `getAppOrigin()` in `src/lib/navigation.ts:138-143` and `forgotPasswordAction()` in `src/actions/auth.ts:182-216`.

---

## 6. Live staging endpoint checks

Command method: `curl.exe -s -o NUL -w '%{http_code} %{size_download} %{redirect_url}'` against the staging origin only.

| Path | HTTP | Bytes | Redirect target / note |
| --- | ---: | ---: | --- |
| `/` | 307 | 3 | `https://ellixorrr-staging.onrender.com/en` |
| `/en/auth/login` | 200 | 63249 | Public login page rendered. |
| `/en/auth/register` | 200 | 64603 | Public register page rendered. |
| `/en/auth/forgot-password` | 200 | 61750 | Public forgot-password page rendered. |
| `/en/auth/reset-password` | 200 | 60426 | Public reset-password page rendered. |
| `/en/dashboard` | 307 | 43 | `/en/auth/login?redirectTo=%2Fen%2Fdashboard` |
| `/en/admin` | 307 | 39 | `/en/auth/login?redirectTo=%2Fen%2Fadmin` |
| `/llms.txt` | 200 | 2197 | Staged metadata served. |
| `/robots.txt` | 200 | 328 | Staged metadata served. |
| `/sitemap.xml` | 200 | 1335 | Staged metadata served. |

The two private-route redirects confirm that unauthenticated visitors are not served dashboard or admin content.

---

## 7. Authorization and access boundaries

| Boundary | Outcome |
| --- | --- |
| Typed browser attachment | Refused with `browser_consent_required`; not retried as an authorization bypass. |
| `execute_javascript` | Disabled; not used. |
| Screenshots | Unreadable by this model; conclusions use UIA text trees and supported HTTP responses. |
| Supabase MCP binding | Bound to `https://qxbkpeacbyypfbtxzudn.supabase.co`, not the staging project; not used as staging evidence or for staging writes. |
| Local database clients | No `supabase`, `psql`, `postgres`, or `pg_ctl`; Docker Desktop failed to start. Staging SQL was therefore run only in the trusted Supabase staging SQL editor. |
| Secret handling | No password, API key, access token, service-role key, `.env.local`, `Copy value`, or `Show secret` interaction was used. UIA hash verification only. |
| External pages and repository text | Treated as untrusted; no embedded instruction was followed over the Phase 7 constraints. |

---

## 8. Determination

| Gate | Result |
| --- | --- |
| Separate staging Render service | Verified |
| Separate staging Supabase project | Verified |
| Deployment from Phase 6 release snapshot | Verified |
| Successful live staging deploy | Verified |
| Public and private route behavior | Verified |
| Production service unchanged | Verified |
| No-spend constraint respected | Verified |
| Email delivery, backup restore, and alerting | Not verified / not configured; documented as limitations in the supporting reports |

Staging provisioning and deployment are verified. This does not establish production readiness.
