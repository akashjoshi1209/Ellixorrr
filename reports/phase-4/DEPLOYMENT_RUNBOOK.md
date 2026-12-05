# Ellixorrr — Deployment Runbook (Phase 4 Evidence)

Date: 2026-11-25
Repository: `C:\Users\joshi\ellixorrr`
Release basis: `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` with all Phase 1–4 work **uncommitted**
Scope: Evidence and operator instructions only. This document records no deployment action.

**Status vocabulary (used throughout this document):** Verified locally · Verified in staging · Verified in production · Requires authorization · Requires credentials · Blocked · Not applicable.

Authoritative cross-references: `reports/phase-4/RELEASE_AUDIT.md`, `INCIDENT_RESPONSE_AND_RECOVERY.md`, `PRODUCTION_READINESS_CHECKLIST.md`.

---

## 0. Authority decision — autonomous deployment is NOT authorized

- **No deployment was performed** in the preparation of this document or in Phase 1–4.
- **No deployment target was positively verified.** The repository contains no deploy manifest or CI configuration for Render, Cloudflare, Vercel, Netlify, Fly, Railway, Docker, Docker Compose or GitHub Actions. Only `pnpm-workspace.yaml` and `pnpm-lock.yaml` are present at the root.
- **Live hosting is inferred, not controlled.** Read-only response headers identify `Server: cloudflare`, `x-render-origin-server: Render`, and `cf-cache-status: DYNAMIC`, but ownership of those accounts/platforms was not verified.
- **No deployment credentials were verified or used.**
- **No rollback capability was positively verified** for any platform.

**Decision:** autonomous deployment is **Blocked**. Every step below is an instruction for an authorized operator with confirmed platform access; none of it was executed by this evidence pass. Status: **Requires authorization** and **Requires credentials**.

---

## 1. Release baseline

| Item | Evidence | Status |
|---|---|---|
| Branch / HEAD | `master` at `1c8ebf2` (`chore: add request-scoped Supabase transport diagnostics`) | Verified locally |
| Working tree | 49 modified tracked files; 154 untracked entries at audit start. Phase 4 reports, tests, scripts, components, libraries, `.env.example` and QA artifacts are untracked. | Verified locally |
| Commit completeness | A fresh clone of `1c8ebf2` would omit critical uncommitted work. | Verified locally |
| Toolchain | Next.js `16.4.6`, React `19.3.0`, TypeScript `^5`, Vitest `^5.1.0`, Tailwind 4; `packageManager: pnpm@12.18.0`; lockfile v9 | Verified locally |
| Scripts | `dev`, `build`, `start`, `lint`, `test`, `format` (from `package.json`) | Verified locally |
| `next.config.ts` | Turbopack CSS loader configuration only | Verified locally |
| Live origin observed | `https://ellixorrr.dpdns.org` served through Cloudflare → Render | Verified in production (read-only observation) |
| Deploy provenance of live origin | No repository manifest ties the live deployment to a commit | Blocked |

---

## 2. Safe preflight (read-only; no mutations)

All commands in this section are read-only. Run them from the repository root. They capture evidence; they do not change files or live systems.

### 2.1 Capture the complete working tree, including untracked files

```powershell
cd C:\Users\joshi\ellixorrr
git status --short --untracked-files=all
git rev-parse HEAD
git diff --stat
git diff --cached --stat
git log -1 --format="%H %s"
```

An authorized operator must additionally create a portable archive of the untracked files (for example a `git archive`-equivalent of the working tree or a versioned external copy). Because a plain `git archive` includes only tracked content, explicitly verify that `.env.example`, `reports/`, `scripts/`, `tests/`, `src/lib/`, and new components are included. Do **not** include `.env.local` in any archive or report, and do not print its contents.

Status: **Verified locally** (commands and tree state); archive creation **Requires authorization**.

### 2.2 Exact local gate commands (re-run against the release candidate)

```powershell
npx tsc --noEmit
npx eslint src/ tests/
npx vitest run
npx next build
```

Verified Phase 4 results after the Phase 1 env-hardening change:

| Gate | Command | Result | Status |
|---|---|---|---|
| Type check | `npx tsc --noEmit` | Clean, no output | Verified locally |
| Lint | `npx eslint src/ tests/` | Clean, no output | Verified locally |
| Unit tests | `npx vitest run` | 10 files, 85 tests passed | Verified locally |
| Production build | `npx next build` | 44/44 pages generated | Verified locally |

Browser QA evidence (local production server on `http://localhost:3002`, stopped after capture): 7 viewports (360/390/430/768/1024/1440/1920), 20 route captures, 11 interaction checks, 0 axe violations across 7 surfaces. Artifacts: `reports/phase-4/browser-qa/`. This proves the **local** build, not any deployed build. Status: **Verified locally**.

These gates must be re-run on the exact commit/archive that will be deployed. Do not assume the passing results carry over to an uncommitted or differently configured build.

### 2.3 Environment contract by environment (variable names only — no values)

Next.js inlines `NEXT_PUBLIC_*` values **at build time**. The build used for a given environment must be produced with that environment's variables; a build made for one origin cannot be reused for another. `.env.local` was never inspected or printed during evidence collection; only `.env.example` placeholders and source-level variable names were examined.

| Variable | Required in build? | Purpose | Source of truth |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Required | Supabase project URL (public) | `src/lib/supabase/env.ts` validates URL + presence |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Required | Supabase publishable/anon key | `src/lib/supabase/env.ts` validates presence |
| `SUPABASE_SERVICE_ROLE_KEY` | Declared, server-only | Reserved for trusted admin operations; **not used by app code** | `.env.example`; never expose to browser/CI logs |
| `NEXT_PUBLIC_APP_URL` | Optional | Password-reset redirect origin via `getAppOrigin()`; falls back to request/dev origin; **never** Supabase | `src/lib/navigation.ts` |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical, hreflang, Open Graph, Twitter, JSON-LD, sitemap, robots origin; fallback `https://ellixorrr.dpdns.org` | `src/lib/site-config.ts` |
| `NEXT_PUBLIC_GTM_ID` | Optional | Enables GTM only when set; no placeholder ID exists | `src/app/[locale]/layout.tsx` |

Environment guidance:

- **Local development:** `.env.example` copied to `.env.local` with real values; dev fallback origin `http://localhost:3000`. GTM absent.
- **Staging:** dedicated Supabase project values and a staging `NEXT_PUBLIC_APP_URL`/`NEXT_PUBLIC_SITE_URL` must be set by the operator; staging must be built separately. GTM optional.
- **Production:** verified Supabase values, with `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_APP_URL` pointing at the final origin; GTM only if a real container exists.

Missing or malformed public Supabase values now fail with a clear, **value-free** error (Phase 1 hardening). Status of contract: **Verified locally**; per-environment values **Requires credentials**.

### 2.4 Rollback prerequisite (must be confirmed before any deploy)

Before deployment, an authorized operator must confirm and record:

1. The deployment platform and the exact project/service that is authoritative for the origin.
2. That the platform exposes a rollback/deploy-history capability, and the exact command or UI path.
3. The identifier of the **last known good** revision/archive and its environment variable set.
4. Whether data migrations are part of the release and how they would be reversed (database rollback is a separate, authorization-gated procedure — see `INCIDENT_RESPONSE_AND_RECOVERY.md` §2/§9).

None of these is proven by the repository. Status: **Blocked** / **Requires authorization**.

---

## 3. Deployment steps — instructions for an authorized operator (NOT performed)

These steps are a checklist only. Do not execute without confirmed platform ownership, credentials, and a proven rollback path.

1. Complete §2.1–§2.4 and record the release commit/archive identifier.
2. Confirm the target environment's variables (§2.3) are present in the build environment without printing them.
3. Install exact dependencies (operator action; not run in evidence collection):

   ```powershell
   pnpm install --frozen-lockfile
   ```

4. Re-run the four gates (§2.2) on the release candidate.
5. Produce a **fresh build for the target environment** so `NEXT_PUBLIC_*` values are inlined correctly:

   ```powershell
   pnpm build
   ```

6. Deploy through the identified platform using its verified procedure. Do not change DNS, SSL, CDN, or external accounts as part of an unverified deploy; canonical/DNS/certificate changes are separately gated (see `DOMAIN_SSL_EVIDENCE.md`).
7. Apply database migrations only under the Supabase owner's authorization; do not blindly apply `002` after `003` (see `RELEASE_AUDIT.md` §12).
8. Record the deployed revision, timestamp, and operator in the release log.

Status: **Requires authorization** and **Requires credentials**. No step was executed.

---

## 4. Post-deploy verification commands and checks (operator to run)

Read-only checks against the final origin. Replace no values; do not print secrets.

### 4.1 HTTP and routing

```powershell
curl.exe -s -o NUL -w "%{http_code} %{redirect_url}`n" https://ellixorrr.dpdns.org/
curl.exe -s -o NUL -w "%{http_code}`n" https://ellixorrr.dpdns.org/en
curl.exe -s -o NUL -w "%{http_code}`n" https://ellixorrr.dpdns.org/hi
curl.exe -s -o NUL -w "%{http_code}`n" https://ellixorrr.dpdns.org/mr
curl.exe -s -o NUL -w "%{http_code}`n" https://ellixorrr.dpdns.org/sitemap.xml
curl.exe -s -o NUL -w "%{http_code}`n" https://ellixorrr.dpdns.org/robots.txt
```

Expected (based on the 2026-11-25 read-only recheck): `/` → **307** to `/en`; `/en`, `/hi`, `/mr`, `/sitemap.xml`, `/robots.txt` → **200**. Compare headers for `Server: cloudflare`, `x-render-origin-server: Render`, `cf-cache-status: DYNAMIC` only as provenance evidence, not as a success criterion.

### 4.2 SEO/metadata parity

```powershell
curl.exe -s https://ellixorrr.dpdns.org/robots.txt
curl.exe -s https://ellixorrr.dpdns.org/sitemap.xml
```

- `robots.txt` must match `src/app/robots.ts`: `User-Agent: *`, `Allow: /`, `Disallow: /auth/`, `/dashboard/`, `/admin/` (bare **and** locale-prefixed in source), and `Sitemap: https://ellixorrr.dpdns.org/sitemap.xml`. A stale `Disallow: /` response is a regression (see `DOMAIN_SSL_EVIDENCE.md`).
- `sitemap.xml` must list only `/en`, `/hi`, `/mr`.
- `/en` HTML must show canonical `https://ellixorrr.dpdns.org/en`, hreflang alternates for `en`/`hi`/`mr`, and `index, follow` (homepage overrides layout `noindex`).
- `public/llms.txt` is static: it does **not** follow a future `NEXT_PUBLIC_SITE_URL` change and must be updated manually if the origin changes.

### 4.3 Functional and privacy checks

- Anonymous `/dashboard` and `/admin` redirect to a safe localized login; customers cannot reach `/admin`.
- Public enquiry submission creates exactly one row with `status = 'new'` in an authorized test environment; no raw error text, email, or token appears in UI or logs (see `MONITORING_AND_DIAGNOSTICS.md`).
- Re-run the 7-viewport browser QA and axe pass against the **deployed** origin before declaring success.
- Confirm no health/readiness route, `error.tsx`, `global-error.tsx`, `instrumentation.ts`, or Web Vitals hook exists yet — these are explicit gaps to schedule, not post-deploy surprises.

Status of these checks: **Requires authorization** (not executed). The 2026-11-25 read-only observations supporting expected values: **Verified in production**.

---

## 5. Rollback procedure (contingent on platform confirmation)

Rollback is **contingent** on the platform capability confirmed in §2.4. No rollback was performed or verified.

1. Declare the incident and preserve evidence: timestamp, affected route, HTTP status, request id if provided, and the deployed revision identifier (see `INCIDENT_RESPONSE_AND_RECOVERY.md` §0).
2. Use the hosting platform's **verified** rollback procedure to return to the last known good revision. Do not assume one exists.
3. If rollback is unavailable, redeploy the last known good archive with its correct environment variables (§2.3). Rebuild so `NEXT_PUBLIC_*` inlining matches that environment.
4. If a database migration caused the regression, use only the documented, owner-authorized migration rollback; do not hand-edit production rows.
5. Verify: localized routes, `robots.txt`/`sitemap.xml`, canonical/hreflang metadata, portal redirects, and the four gates on the restored revision.
6. If DNS/SSL/canonical drift is involved, escalate to the DNS/hosting owner; do not change DNS or certificates without authorization.

Status: **Blocked** until platform rollback is confirmed; then **Requires authorization**.

---

## 6. Status summary

| Area | Status |
|---|---|
| Source, gates, browser QA, working-tree capture commands | Verified locally |
| Live routing/SEO observation (2026-11-25, read-only) | Verified in production |
| Deployment target, credentials, rollback capability | Blocked / Requires credentials / Requires authorization |
| Deployment execution | Not performed — Requires authorization |
| Post-deploy verification execution | Requires authorization |
| Target-specific environment values | Requires credentials |
| Rollback execution | Blocked |

**Bottom line:** the repository is locally buildable and QA-clean, but with no verified deploy target, credentials, or rollback path, autonomous deployment is **not authorized**. An authorized operator must complete §2 and accept the release explicitly before any deploy.
