# Ellixorrr Phase 6 — Deployment and Rollback Design

**Date:** 2026-11-25
**Repository:** `C:\Users\joshi\ellixorrr`
**Release basis:** `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`; Phase 5 ended **NOT READY** with **0 of 10** deployment authorization conditions verified.
**Evidence boundary:** repository reads and local read-only commands only. No deploy, preview publish, commit, push, tag, migration, DNS/SSL change, external account access, or API call was performed. `.env.local` was not inspected or printed; no secret value appears here.
**Status labels used:** `Verified` · `Partially verified` · `Unverified` · `Requires credentials` · `Requires authorization` · `Blocked`.
**Meaning of `Verified`:** repository/local read-only evidence only; never a staging or production proof. Read-only public-origin observations are described as such and are not release proof.

---

## 1. Deployment capability inventory (actual repository evidence)

| Item | Finding | Evidence | Status |
|---|---|---|---|
| Render config / Blueprint (`render.yaml`, `render.yml`, Blueprint) | None found. Only `x-render-origin-server: Render` is observed in public response headers. | Root and recursive glob; `reports/phase-5/DEPLOYMENT_VERIFICATION.md` §1 | Verified |
| Service definitions (`Dockerfile`, `docker-compose`, `Procfile`, `app.yaml`, `fly.toml`, `railway.json`, `vercel.json`, `netlify.toml`) | None found. | Recursive glob | Verified |
| CI workflows | No `.github/workflows/` or other CI pipeline in the repository (only `.git`, `.next`, `.env.example`, `.env.local`, `.gitignore`, `.prettierrc.json` are hidden root entries). | Directory enumeration; `reports/phase-5/DEPLOYMENT_VERIFICATION.md` §1 | Verified |
| Build / start scripts | `package.json` scripts are `dev`, `build`, `start`, `lint`, `test`, `format` only. No deploy script, no health script. | `package.json` lines 5–12 | Verified |
| Deploy integrations / authorized deployment tooling | No deploy dependency, config, script, credential path, or documented no-push route. | `package.json`, repository glob, `reports/phase-5/GO_LIVE_AUDIT.md` §5 gate 10 | Blocked |
| Lockfile | `pnpm-lock.yaml` present; `packageManager: pnpm@12.18.0`. | `package.json` line 43; root listing | Verified |
| Runtime toolchain availability | Node `v24.22.0`, pnpm `12.18.0` available locally. `package.json` has **no `engines` field**, so the target runtime must be pinned by the owner. | Authoritative context; `package.json` | Partially verified |
| Local build | `npx next build` succeeded (Next.js 16.4.6, Turbopack): 44/44 static pages, 20 app routes plus Proxy. | `reports/phase-5/GO_LIVE_AUDIT.md` §2 | Verified |
| Docker | No Dockerfile; Docker Desktop previously failed to start, Docker API named pipe unavailable. | `reports/phase-5/SUPABASE_FINAL_VERIFICATION.md` §5 | Blocked |
| Database tooling for deploy/migration | No `supabase`, `psql`, `postgres`, `pg_ctl`; no `supabase/config.toml`. | `reports/phase-5/SUPABASE_FINAL_VERIFICATION.md` §5 | Blocked |
| Verified rollback mechanism | No snapshot, version manifest, health-gated switch, or rehearsed rollback. | `reports/phase-5/DEPLOYMENT_VERIFICATION.md` §1/§7 | Blocked |
| Live public origin | `https://ellixorrr.dpdns.org` responds with Cloudflare + Render headers; serves stale source relative to the working tree; ownership and revision unproven. | `reports/phase-5/DEPLOYMENT_VERIFICATION.md` §3 | Partially verified |

**Conclusion:** the repository contains **no verified deployment path and no verified rollback path**. No deploy API, webhook, or hook is asserted by this document; any provider action must be performed by the owner through that provider's normal flow.

---

## 2. Which methods could carry the complete uncommitted application without an unapproved commit/push

| Method | Can it carry all source, lockfile, docs, and the five untracked runtime files? | Requires commit/push? | Verdict | Status |
|---|---|---|---|---|
| Fresh clone of `master` at `1c8ebf2` | **No.** Omits 5 runtime-critical `src/` files and all Phase 3–5 documents. | No, but incomplete | Rejected as a release package. | Verified |
| `git archive` of HEAD (tracked only) | **No.** Same omission as a fresh clone. | No, but incomplete | Rejected. | Verified |
| Working-tree archive excluding `.env.local`, caches, browser/session data, key files | **Yes, in principle** if it explicitly includes `src/`, `public/`, `tests/`, `supabase/`, configs, `.env.example`, and reports. Hash must be recorded. | No | Only viable package candidate; still requires an authorized owner and a platform that accepts a manual upload. Not executed here. | Requires authorization |
| Owner-created commit (after explicit authorization) on a branch | Yes, but is a commit — currently unapproved in this lane. | **Yes** | Not used; may be an authorized future option, not a result of this audit. | Requires authorization |
| CI/CD workflow | None exists. A proposed validation-only workflow (§8) can verify a captured artifact but has **no deploy trigger**. | No | Cannot deploy by itself; not a deployment path. | Unverified |
| Docker image | No Dockerfile and no working Docker daemon. | No | Not usable. | Blocked |
| Supabase CLI / psql deployment of migrations | Binaries absent; no local database. | No | Not usable locally; any live migration requires owner authorization. | Blocked |
| Owner-driven provider UI deploy using the captured archive | Plausible, but the account, service, and its deploy procedure are not verified. No API/hook is invented. | No | Candidate only; owner must prove the exact path and rollback first. | Requires authorization |

**Determination:** no repository-supported, verified, no-push deployment route exists. The only candidate is an owner-operated provider flow using a complete captured archive, and it remains gated on ownership, environment values, staging verification, and proven rollback.

---

## 3. Release package definition

### 3.1 Required contents

| Category | Items | Status |
|---|---|---|
| Application source | Full `src/` tree, including the five untracked runtime files `src/lib/services.ts`, `src/lib/portal-labels.ts`, `src/lib/supabase/env.ts`, `src/components/portals/PortalChrome.tsx`, `src/components/ui/AuthShell.tsx`. | Verified |
| Public assets | `public/` (including static `llms.txt`, icons, robots/sitemap are generated from source). | Verified |
| Configuration | `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.mts`, `.prettierrc.json`, `.env.example` (names only). | Verified |
| Database artifacts | `supabase/migrations/001_initial_schema.sql`, `002_security_hardening.sql` (historical — do **not** apply after `003`), `003_security_hardening.sql` (authoritative), `supabase/tests/003_security_hardening.test.sql` (rollback-only). | Verified |
| Tests and evidence | `tests/` and `reports/` to the extent the owner wants provenance included in the archive; QA screenshots may be retained for audit but excluded from a deployable payload. | Verified |
| Lockfile integrity | Install must use the committed lockfile (`pnpm install --frozen-lockfile` as an owner action). | Verified (contract) |

### 3.2 Exclusions

| Path / pattern | Reason | Status |
|---|---|---|
| `.env.local` | Contains local secrets; never inspected, copied, or printed. | Verified |
| `.next/`, `node_modules/`, build caches, `tsconfig.tsbuildinfo` | Regenerable artifacts. | Verified |
| `scripts/__pycache__/`, browser profiles, cookies, session data, key/token files | Generated or sensitive; not part of the deployable source. | Verified |
| Raw QA screenshots in `reports/phase-4/browser-qa/` and `reports/visual-transformation/` | Retain for audit; may contain environment-specific paths; exclude from deploy payload. | Verified |

### 3.3 Runtime, scripts, and build success requirement

| Requirement | Detail | Status |
|---|---|---|
| Package scripts | `dev`, `build`, `start`, `lint`, `test`, `format` (no deploy script). | Verified |
| Node / pnpm | Node `v24.22.0` and pnpm `12.18.0` available locally; `packageManager: pnpm@12.18.0`. No `engines` field is declared — the owner must pin and confirm the target runtime before deploy. | Partially verified |
| Build success | `npx next build` passed locally; must be re-run against the **exact captured artifact**, not only the live working tree. | Verified |
| Gates to re-run on the artifact | `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test`, `pnpm build`; record actual output. | Unverified |
| Environment variable names only | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server-only, unused by app), `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GTM_ID`. **No values in this document.** `NEXT_PUBLIC_*` values are inlined at build time, so a build must be produced for the target environment. | Requires credentials |
| Service-role key | Declared in `.env.example` but not read anywhere in `src/`; must never be placed in a `NEXT_PUBLIC_*` variable, CI log, or report. | Verified |

---

## 4. Release identification and provenance

| Item | Finding | Status |
|---|---|---|
| Current production revision | **UNKNOWN.** No commit/build ID is exposed by public responses and no deploy manifest ties the live origin to source. | Unverified |
| Intended release identification method | Capture the complete working tree as an archive with exclusions in §3.2; record the archive SHA-256, file count, capture timestamp, and `git rev-parse HEAD` (the uncommitted tree's base commit). That hash/archive is the release ID. Do not identify the release by a fuzzy timestamp. | Verified |
| Verified pre-Phase-6 source backup | Outside the repository: `C:\Users\joshi\ellixorrr-phase6-backups\working-tree-20261125T145144` with archive `working-tree-20261125T145144.zip`. Archive SHA-256 **C5835FA2FCA5B6524C71B34F1032C568618D2F1503878AA2FB44F13FF20D4835** (re-verified read-only in this lane); authoritative context records 396 included source files. Local enumeration of the extracted directory returned 399 files, so the owner must reconcile the count before treating it as the release ID. This is a source-tree backup only, **not** a database backup and **not** a restore test. | Partially verified |
| Previous deployment identification requirement | Owner must supply the previous deployment ID/build ID, its source revision or archive hash, its environment variable set (names and provenance, not printed values), deploy timestamp, and confirmation of which service it was on. Without this, rollback has no target. | Requires authorization |
| Provenance check after deploy | Compare deployed revision/build ID with the recorded archive hash; confirm deployed source parity with the release artifact rather than assuming it. | Unverified |

---

## 5. Rollback design (procedure to be proven by the owner — untested)

**Status: Blocked.** No rollback mechanism was found or rehearsed. The steps below are a design handoff, **not** a verified capability and **not** permission to execute.

| Step | Owner action | Evidence required | Status |
|---|---|---|---|
| 1 | Declare incident; preserve timestamp, affected route, method, HTTP status, request id if provided, and deployed revision identifier (`INCIDENT_RESPONSE_AND_RECOVERY.md` §0/§7). | Incident record without secrets or customer data. | Verified |
| 2 | Confirm the platform's actual rollback capability and exact UI/command path for the target service; record it before deploying, not during the incident. | Redacted screenshot or documented path from the platform owner. | Requires authorization |
| 3 | Identify the last known good revision/archive and its environment variable set; verify it still builds with the target environment (`NEXT_PUBLIC_*` inlined). | Previous deployment ID + archive hash + environment names. | Requires authorization |
| 4 | Rehearse rollback on **staging** against a known prior revision before any production deploy; record result and timing. | Staging deploy history showing the successful rollback. | Blocked |
| 5 | For production incidents, use the verified platform rollback first. If unavailable, redeploy the last known good archive with its correct environment by owner action. | Deploy history entry for the rollback/redeploy. | Requires authorization |
| 6 | If a database migration caused the regression, use only the documented, owner-authorized migration rollback; do not hand-edit production rows. Do not casually reverse `003` (it restores weaker policy). | Approved data-repair/migration rollback record. | Requires authorization |
| 7 | Verify after rollback: `/`, `/en`, `/hi`, `/mr`, `robots.txt`, `sitemap.xml`, canonical/hreflang, portal redirects, gates, and 7-viewport browser QA. | Read-only check outputs. | Unverified |
| 8 | If DNS/SSL/canonical drift is involved, escalate to the DNS/hosting owner; do not change DNS or certificates without authorization. | Owner decision record. | Requires authorization |

**Explicit statement:** rollback is **untested**. It cannot be claimed as available until the platform owner demonstrates it on staging with a known prior revision, and the result is captured.

---

## 6. Health verification plan (to be executed by owner against the deployed target)

| Check | Expected result (based on read-only 2026-11-25 observations) | Notes | Status |
|---|---|---|---|
| `https://ellixorrr.dpdns.org/` | `301` to HTTPS then `307` to `/en` | Read-only observation; not a release proof. | Partially verified |
| `/en`, `/hi`, `/mr` | `200`, localized homepage, one `H1` | Must be re-run on the exact deployed revision. | Unverified |
| `/robots.txt`, `/sitemap.xml` | Allow public content; disallow `auth`/`dashboard`/`admin`; sitemap lists only three locales | Live origin previously drifted from source (`x-default`, locale-prefixed disallows, sitemap alternates); recheck parity. | Partially verified |
| Metadata | Canonical `https://ellixorrr.dpdns.org/en`; `en`/`hi`/`mr` hreflang; static `llms.txt` manually consistent | `NEXT_PUBLIC_SITE_URL` is build-time; `llms.txt` does not auto-follow it. | Partially verified |
| Portal protection | Anonymous `/dashboard` and `/admin` redirect to localized login with `redirectTo`; customers cannot reach `/admin` | Local evidence only; live authenticated QA needs authorized accounts. | Requires credentials |
| Enquiry submission | One row with `status = 'new'` in an authorized **staging** environment; no raw error text in UI or logs | Never test against production customer data. | Requires credentials |
| Browser QA + axe | 7 viewports, 10 routes, 0 axe violations on the deployed build | Local result exists; deployed result does not. | Unverified |
| Health/readiness route | **Absent** in source | Gap to be scheduled as an authorized source change; do not assume one exists. | Verified |

---

## 7. Database compatibility and failure handling

| Topic | Requirement / finding | Status |
|---|---|---|
| Migration order | `001` baseline, then authoritative `003` in full as one transaction. Historical `002` must **not** be applied after `003`. | Verified |
| Assertion suite | `supabase/tests/003_security_hardening.test.sql` is rollback-only with 30 PASS assertions; run before and after `003` in staging. Never executed locally or live. | Blocked |
| Live history | Intended project identity and applied migration history unknown; read-only verification queries 7.1–7.7 plus grants checks must be captured first. | Requires credentials |
| Stop conditions | Unexpected assertion FAIL, additional permissive INSERT policy, `relforcerowsecurity = true`, unexpected owner, or missing `now()` default → halt and resolve before proceeding. | Verified |
| `NEXT_PUBLIC_*` values | Inlined at build time. A build for one origin cannot be reused for another; a canonical/origin change needs a fresh build plus manual `llms.txt` edit. | Verified |
| Deployment failure | Preserve evidence; do not retry blindly, do not hand-edit rows, do not disable RLS; use owner-verified rollback only; escalate per `INCIDENT_RESPONSE_AND_RECOVERY.md` §10. | Requires authorization |
| Staging vs production | Local tests and read-only public checks are never staging or production proof. No real customer may be onboarded until all gates pass. | Verified |

---

## 8. Proposed non-destructive CI validation workflow (NOT implemented, NOT a deploy trigger)

**Status: Unverified.** The file is **not created** in this lane. It is a design for an owner to review; it has **no automatic production deployment trigger** and no deploy job.

| Element | Proposal | Rationale / boundary |
|---|---|---|
| File / triggers | `.github/workflows/validate.yml`, triggered only by `pull_request`, `workflow_dispatch`, and manual run. **No `push`-to-prod, no `deployment`, no webhook, no deploy step.** | Validation only; prevents accidental release. |
| Permissions | `contents: read`; no write token, no deploy token, no secrets with production scope. | Least privilege. |
| Setup | Owner pins Node version (no `engines` field exists); `pnpm install --frozen-lockfile`. | Reproducible lockfile-based install. |
| Static gates | `pnpm exec tsc --noEmit`, `pnpm lint`. | Mirrors the passing local gates. |
| Tests | `pnpm test` (Vitest; 11 files / 87 tests locally). | No database, email, or external service. |
| Build | `pnpm build` with **non-secret placeholder** `NEXT_PUBLIC_*` values supplied only for validation; never real credentials. Record pass/fail. Produces a validation build, not a deployable production artifact. | `NEXT_PUBLIC_*` are inlined at build time; real values are owner-managed. |
| Manifest verification | Assert all §3.1 files are present (especially the five untracked runtime files), lockfile present, `.env.local` and key files absent, archive/lockfile hashes match the recorded release ID. | Guards against the known clone defect. |
| Secret detection | Pattern scan for credentials/tokens across changed files; fail on hits. Tool choice is an owner decision; no real secrets are passed to the job. | No secret in logs or artifacts. |
| Browser smoke | Start the validation build locally (`next start`) and run the existing Playwright smoke against `/en`, `/hi`, `/mr`, auth redirects, and axe surfaces; no external origin, no login to live accounts. | Local behavior only; not staging/production proof. |
| Artifacts | Optional upload of test/build logs with short retention; no deployment package containing runtime secrets. | Evidence without exposure. |
| Outcome | A green run means "validated locally from the captured artifact". It never sets deployment status, never triggers a deploy, and never satisfies gates 1–10. | Explicit non-claim. |

---

## 9. Determination

| Area | Status |
|---|---|
| Repository deployment capability inventory | Verified |
| Release package definition and exclusions | Verified |
| Current production revision | Unverified (record as **UNKNOWN**) |
| Verified pre-Phase-6 source backup hash | Partially verified |
| No-push deployment route | Requires authorization (no verified path) |
| Rollback capability | Blocked |
| Health verification on deployed release | Unverified |
| Database compatibility on a live target | Requires credentials |
| Non-destructive CI validation workflow | Unverified |
| Production deployment | Requires authorization — **not performed** |

**Bottom line:** the working tree builds and passes gates locally, but there is no verified deployment target, no provenance, no staging, and no rollback. Deployment must not proceed until an authorized owner supplies the missing evidence and explicitly accepts the captured release.
</content>
