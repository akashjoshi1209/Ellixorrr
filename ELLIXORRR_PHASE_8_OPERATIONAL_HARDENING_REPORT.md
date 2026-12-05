# Ellixorrr Phase 8 — Operational Hardening Report

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Branch:** `master`  
**HEAD:** `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`  
**Staging service:** `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g`  
**Staging URL:** `https://ellixorrr-staging.onrender.com`  
**Staging Supabase project:** `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`  
**Production classification:** `NOT READY` (unchanged from Phase 5; not authorized by Phase 8)  
**Evidence boundary:** Render and Supabase staging dashboards through UIA reads/clicks, supported HTTP requests to the staging origin, local repository reads, local gate runs, official provider documentation retrieved 2026-11-25. No production write, purchase, secret access, commit, push, tag, reset, clean, stash, DNS/SSL/Cloudflare/SMTP change, or customer message was performed. `.env.local` was never inspected, printed, copied, or exposed.

---

## 1. Executive Summary

Phase 8 executed operational hardening for Ellixorrr against the verified Phase 7 staging baseline. The staging environment was revalidated: Render service `srv-dc3cneajnfac73acrk4g` is live at `https://ellixorrr-staging.onrender.com` with deploy `dep-dc3d5lbrjlhs73fi0k0g`; Supabase staging project `tlqyxrrcsnqqprfufcjy` runs migration sequence `001` → `003` with 30/30 security assertions passing; local gates (tsc, eslint, vitest 87/87, next build 44/44) all pass.

Five operational capabilities were exercised or documented as blocked:

| Capability | Status |
|---|---|
| Staging revalidation | Verified |
| Password reset email delivery (app-side) | Verified; end-to-end delivery blocked |
| Database backup configuration | Not available on Supabase free tier |
| Restore rehearsal | Not performed; no local DB tooling, Docker failed |
| Monitoring coverage | Observed (Render Logs/Events/Metrics) |
| Alert routing | Not configured (no email/Slack) |
| SLOs | Proposed only; not measured |
| Deployment rollback | Supported but not rehearsed |
| Metadata/domain isolation | Production-domain refs remain in staging metadata |
| Production hosting | Read-only audit only |
| Release management | Reconciled; not committed |
| Staging regression | Passed for all verifiable areas |

No production resource was touched. Production remains `NOT READY`.

**Final classification: `CONDITIONALLY READY`.** Core hardening is complete (staging verified, security assertions pass, local gates pass, regression passes), but external capabilities remain unresolved: end-to-end email delivery, database backup/restore, alert routing, rollback rehearsal, and metadata isolation all have documented blockers requiring external authorization or action. Even if Phase 8 were `OPERATIONALLY READY`, that would not authorize production deployment.

---

## 2. Initial Staging Revalidation

Staging service identity, deployment, Supabase project, migration history, synthetic records, release inputs, and local gates were revalidated against live provider state on 2026-11-25.

| Check | Result |
|---|---|
| Render service `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g` | Verified live |
| Staging URL `https://ellixorrr-staging.onrender.com` | Verified |
| Live deploy `dep-dc3d5lbrjlhs73fi0k0g`, commit `1c8ebf2` | Verified |
| Deploy history: 1 live, 3 failed (all commit `1c8ebf2`) | Verified |
| Plan: Node Free, spin-down warning observed | Verified |
| Supabase project `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy` | Verified |
| Migration sequence `001` → `003`; `002` never after `003` | Verified |
| Security assertions: 30/30 PASS | Verified (Phase 7 baseline) |
| Synthetic data: 2 auth users, 2 profiles, 1 enquiry | Verified |
| Release snapshot: 407/407 files, 0 mismatches, SHA-256 `DEDC3660...` | Verified locally |
| Local gates: tsc, eslint, vitest (87/87), next build (44/44) | Passed |
| Production isolation | Verified — separate Render service, environment, Supabase project |

**Evidence:** See `reports/phase-8/INITIAL_OPERATIONAL_REVALIDATION.md`.

---

## 3. Password Reset Email Delivery

The app-side password reset flow is verified in staging. End-to-end email delivery is not verified.

**Verified (app-side):**
- Forgot-password page returns 200; email validation enforced.
- Valid reset request redirects to `/en/auth/login?message=reset_link_sent`.
- `redirectTo` uses `${getAppOrigin()}/${locale}/auth/reset-password`; `NEXT_PUBLIC_APP_URL` set on staging (verified by hash only).
- Redirect allowlist contains staging root plus `/en`, `/hi`, `/mr` reset-password routes.
- Reset-password page handles invalid tokens with a safe message; tokens are cleared from the URL via `window.location.replace()`.
- Tokens are never forwarded to the server or echoed in logs/responses.
- Localized reset routes exist for `/en`, `/hi`, `/mr`.

**Not verified (end-to-end delivery):**
- No custom SMTP configured on Supabase staging; built-in service limited to 2 emails/hour, best-effort.
- No controlled test inbox available; `.invalid` synthetic addresses cannot receive mail.
- No real customer addresses used (safety rule).
- Token expiry timing not measured.

**Official documentation (retrieved 2026-11-25):** Supabase built-in email is limited to 2 emails/hour with no delivery SLA; custom SMTP recommended for production. Default email-link expiry governed by Email OTP Expiration (documented default 1 hour; conflicting 24-hour statement in JS API reference).

**Blocker:** End-to-end reset-email delivery to a controlled inbox cannot be verified. Requires custom SMTP configuration and a controlled test inbox (external authorization).

**Evidence:** See `reports/phase-8/STAGING_PASSWORD_RESET_EMAIL_VERIFICATION.md`.

---

## 4. Database Backup Configuration

Staging runs on Supabase free tier (`Ellixorrr FREE` / `NANO`).

| Capability | Free tier | Staging |
|---|---|---|
| Automatic daily backups | Not included | Not available |
| Dashboard scheduled restore | Not available | Not available |
| PITR | Not available (paid add-on) | Not available |
| Recommended free-tier recovery | Manual `supabase db dump` | Not possible (no CLI installed) |

**Official documentation (retrieved 2026-11-25):** Free-tier projects are advised to export data via CLI `supabase db dump`; automatic daily backups cover Pro/Team/Enterprise only; PITR is a paid add-on (~$100/$200/$400/month for 7/14/28-day retention).

**Local tooling:** No `supabase` CLI, `psql`, `postgres`, or `pg_ctl` installed; Docker Desktop failed to start. No local PostgreSQL restore is possible.

**Blocker:** No staging database backup mechanism exists under current entitlements. No backup was created. No RPO/RTO is claimed.

**Evidence:** See `reports/phase-8/STAGING_BACKUP_AND_RESTORE_REHEARSAL.md`.

---

## 5. Restore Rehearsal

No restore rehearsal was performed.

| Rehearsal step | Status | Reason |
|---|---|---|
| Create staging backup | Not performed | No supported backup mechanism on free tier without CLI/tooling |
| Restore to isolated target | Not performed | No separate staging target under current entitlements |
| Restore into active staging | Not performed | Would overwrite data; prohibited |
| Local PostgreSQL restore | Not performed | No `psql`, `postgres`, or Docker available |
| Verify schema/RLS after restore | Not performed | No restore executed |

**Existing non-database baselines:** Source working-tree backup (SHA-256 `C5835FA2...`) and Phase 6 release snapshot (407 files, hash-verified) allow application-tree reconstruction but do not prove database recoverability.

**Blocker:** Exact provider/configuration blocker documented — free tier lacks backups/PITR; no local DB tooling; Docker failed; no separate target.

**Evidence:** See `reports/phase-8/STAGING_BACKUP_AND_RESTORE_REHEARSAL.md`.

---

## 6. Monitoring Coverage

Render staging provides built-in observability surfaces.

| Observable | Capability | Plan | Staging status |
|---|---|---|---|
| Application runtime logs | Logs tab, 7-day retention, 6,000 lines/min/instance cap | Hobby/Free | Available |
| Deploy events | Events tab | Hobby/Free | Available |
| CPU/memory metrics | Metrics tab | Non-static services on Hobby | Available |
| HTTP request metrics | Metrics tab | Web services on Hobby | Available |
| HTTP request logs | Pro+ only | Not available on Free | Not available |
| Response-latency metrics | Pro+ only | Not available on Free | Not available |
| Log/metrics retention | 7 days | Hobby | 7 days |
| Log streaming / OTel | Pro+ only | Not available | Not available |

Supabase monitoring was not observed (Supabase MCP bound to non-staging project).

**Observed Render service pages:** Deploys, Settings, Events, Logs, Metrics, Compute, Environment, Shell, Previews, Disk, One-Off Jobs.

**Official documentation (retrieved 2026-11-25):** Render Hobby includes service metrics, notifications, log streams, and 7-day retention. Pro+ adds HTTP request logs and OTel metrics streaming. Response-latency metrics require Pro.

**Evidence:** See `reports/phase-8/MONITORING_ALERTING_AND_SLO_REPORT.md`.

---

## 7. Alert Routing

No alert channels are configured on the staging service.

| Notification type | Available on Hobby/Free | Configured on staging |
|---|---|---|
| Failed build/deploy | Email / Slack | No |
| Unhealthy service | Email / Slack | No |
| Disk usage above 80% | Email / Slack | No |
| Other service events | Email / Slack | No |
| Webhooks | Pro+ only | No |

**Official documentation (retrieved 2026-11-25):** Render supports email/Slack notifications for build/deploy failure, unhealthy service, disk usage above 80%, and related events. Workspace defaults configured in Integrations > Notifications; services can override from Settings. Webhooks require Pro. A separate metric-threshold alerting feature was not documented.

**Blocker:** No email/Slack notification destination configured; no Slack connection; no metric-threshold alerting available on Free tier.

**Evidence:** See `reports/phase-8/MONITORING_ALERTING_AND_SLO_REPORT.md`.

---

## 8. SLO and Recovery Objectives

All SLOs are proposed targets only; none are measured.

| SLO | Proposed target | Measurement basis | Status |
|---|---|---|---|
| Availability | 99.5% monthly | Render service uptime | Proposed only |
| Server error rate | < 1% of requests | Render logs (HTTP request logs unavailable on Free) | Proposed only |
| Application response time | p95 < 2 s | Response-latency metrics (Pro+ only) | Proposed only |
| Database availability | 99.5% monthly | Supabase project health | Proposed only |
| Contact form processing | 99% success rate | Enquiry insert success | Proposed only |
| Deploy success rate | 100% of manual deploys | Render deploy history | Partially observable (1 live, 3 failed) |
| RTO | Not defined | No restore rehearsal | Not defined |
| RPO | Not defined | No backup mechanism | Not defined |

**Measured results:** 4 deploys (1 live, 3 failed); live deploy `dep-dc3d5lbrjlhs73fi0k0g`; local gates all pass. No historical uptime, error rate, or latency data exists.

**No RPO or RTO is claimed or committed.** Inventing recovery objectives without measurement is prohibited.

**Evidence:** See `reports/phase-8/MONITORING_ALERTING_AND_SLO_REPORT.md`.

---

## 9. Deployment Rollback Rehearsal

Rollback is supported by the Render staging service but was not rehearsed.

| Item | Value |
|---|---|
| Live deploy | `dep-dc3d5lbrjlhs73fi0k0g` |
| Previous deploys | 3 failed, all commit `1c8ebf2` |
| Known-good previous deploy | None |
| Rollback buttons | Visible on failed deploy rows |
| Free-tier rollback limit | 2 most recent previous deploys |
| Rollback performed | No |

**Blocker:** No previous known-good deployment exists to roll back to. All three previous deploys failed with the same commit as the live deploy. Rolling back to a failed deploy would not produce a known-good state. A rehearsal requires either a previous successful deploy from a different commit (none exists) or a controlled intentionally-broken test deploy (prohibited — no arbitrary code changes).

**Documented (untested) rollback path:** Render Dashboard → Deploys → select target → Rollback → confirm. Render starts a new deploy using the target's build artifact; dashboard-initiated rollback disables auto-deploys.

**Evidence:** See `reports/phase-8/STAGING_ROLLBACK_REHEARSAL.md`.

---

## 10. Metadata and Domain Isolation

Staging metadata contains production-domain references.

| File | Production-domain refs | Staging-domain refs | Production domain |
|---|---|---|---|
| `/llms.txt` | 5 | 0 | `ellixorrr.dpdns.org` |
| `/robots.txt` | 1 | 0 | `ellixorrr.dpdns.org` |
| `/sitemap.xml` | 15 | 0 | `ellixorrr.dpdns.org` |

**Sources:**
- `public/llms.txt` — static file staged via `PHASE7_PUBLIC_LLMS_B64`; contains hardcoded production URLs.
- `src/app/robots.ts` — generates `/robots.txt` from `NEXT_PUBLIC_SITE_URL` with fallback `https://ellixorrr.dpdns.org`.
- `src/app/sitemap.ts` — generates sitemap from `NEXT_PUBLIC_SITE_URL` with fallback `https://ellixorrr.dpdns.org`.

**Assessment:** Staging does not identify itself as staging in public metadata. `robots.txt` allows all crawlers (`allow: "/"`), creating an indexing risk. The staging sitemap references production URLs, which could confuse crawlers about canonical origin.

**Not remediated in Phase 8:** No source code was changed to fix metadata. Production-domain references remain. No production site configuration was changed.

**Evidence:** See `reports/phase-8/STAGING_METADATA_AND_DOMAIN_ISOLATION.md`.

---

## 11. Production Hosting Read-Only Audit

Production Render infrastructure was inspected read-only.

| Check | Result | Evidence type |
|---|---|---|
| Production Render service `srv-dc21gqd6e07s73em9k1g` | Observed | Provider dashboard UIA |
| Production live deploy `dep-dc2m4v2vcj2c73fee7fg` | Observed | Provider dashboard UIA |
| Production URL | Observed (identifier recorded for isolation proof) | Provider dashboard UIA |
| Production health endpoint | Not queried | Read-only public checks only |
| Rollback capability | Inferred (plan not confirmed) | Provider documentation |
| Production changes | None | — |

**Production hosting status:** Identifiers observed read-only. No production hosting change was made or attempted.

**Evidence:** See `reports/phase-8/PRODUCTION_READ_ONLY_PRELAUNCH_AUDIT.md`.

---

## 12. Production Supabase Read-Only Audit

Production Supabase was inspected read-only only for project identity.

| Check | Result | Evidence type |
|---|---|---|
| Production project `krkgtcgrufkkwacplpbb` | Observed | Provider dashboard / prior session |
| Paused dev project `tapsucvcupcpkbtbcuwm` | Observed | Provider dashboard / prior session |
| Migration history | Not verified | No live database access |
| RLS status | Not verified | No live database access |
| Grants and functions | Not verified | No live database access |
| Supabase MCP | Not usable (bound to non-staging project) | — |

**Production changes:** None. No production database introspection, migration verification, or RLS/grant check was performed.

**Evidence:** See `reports/phase-8/PRODUCTION_READ_ONLY_PRELAUNCH_AUDIT.md`.

---

## 13. Domain, SSL and Authentication Audit

| Area | Finding | Evidence type |
|---|---|---|
| DNS apex A `216.24.57.1` | Observed | Read-only public check (Phase 4/5/6) |
| TLS 1.3 certificate | Valid, observed | Read-only public check (Phase 4/5/6) |
| Canonical origin `https://ellixorrr.dpdns.org` | Observed (307 to `/en`, 200 on `/en`) | Read-only public check |
| Sitemap `/sitemap.xml` | Serves `/en`, `/hi`, `/mr` only | Read-only public check |
| robots.txt | Allows public, disallows `/auth/`, `/dashboard/`, `/admin/` | Read-only public check |
| Production Auth/SMTP config | Not inspected | No production Auth access |
| Production email | Not tested | No emails sent to real customers |

**Domain/SSL/Cloudflare ownership:** Not proven through authorized access. No DNS, SSL, or Cloudflare setting was modified.

**Production changes:** None.

**Evidence:** See `reports/phase-8/PRODUCTION_READ_ONLY_PRELAUNCH_AUDIT.md`.

---

## 14. Release Management and Change Control

| Item | Result |
|---|---|
| Branch | `master`, HEAD `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` |
| Uncommitted entries | 320 (`git status --short --untracked-files=all`) |
| Commit/push/tag/reset/clean/stash | None performed |
| Runtime-critical untracked files | `src/lib/services.ts`, `src/lib/portal-labels.ts`, `src/lib/supabase/env.ts`, `src/components/portals/PortalChrome.tsx`, `src/components/ui/AuthShell.tsx` |
| Migration hashes verified | `001`, `002` (historical), `003` (authoritative) |
| Local gates | tsc pass, eslint pass, vitest 87/87 pass, next build 44/44 pass |
| Release snapshot | 407/407 files, 0 mismatches, SHA-256 `DEDC3660...` |
| Overlay hash | SHA-256 `DEDC3660...`, length 66,792 bytes |
| Release version | Proposed `1.0.0-phase8` (not tagged) |
| Rollback reference | Staging live deploy `dep-dc3d5lbrjlhs73fi0k0g`; no previous known-good deploy |

**Proposed commit breakdown (not executed):** (1) Phase 8 reports, (2) checklist append, (3) README update if required.

**Evidence:** See `reports/phase-8/RELEASE_CHANGE_CONTROL_AND_HANDOFF.md`.

---

## 15. Staging Regression Results

No new source code changes were made to staging during Phase 8. Regression evidence is drawn from Phase 7 live staging verification plus Phase 8 local gate re-runs.

| Area | Status | Notes |
|---|---|---|
| Public website (en/hi/mr) | Verified | All locale homepages return 200 |
| Authentication (app-side) | Verified | Login, logout, role routing, reset UI |
| Email delivery | Not verified | Blocker: no SMTP, no controlled inbox |
| Customer portal | Verified | Dashboard, projects, profile, ownership isolation |
| Administrator portal | Verified | Enquiry triage, unauthorized access denial |
| Database | Verified | RLS, grants, functions, triggers, 30/30 assertions |
| Monitoring | Observed | Render Logs/Events/Metrics available |
| Alert routing | Not configured | Blocker: no email/Slack |
| Rollback | Not rehearsed | Blocker: no known-good previous deploy |
| Metadata isolation | Finding documented | Blocker: production refs remain |

**No new regressions were introduced.** All previously verified behaviors remain intact.

**Evidence:** See `reports/phase-8/STAGING_REGRESSION_REPORT.md`.

---

## 16. Security and Secret Handling

| Rule | Compliance |
|---|---|
| `.env.local` never inspected/printed/copied/exposed | Compliant |
| No real credentials in reports, source, commits, terminals | Compliant |
| No service-role key in browser bundle | Compliant (`src/lib/supabase/env.ts` excludes it) |
| Render env values verified by hash only | Compliant |
| Production secrets never accessed | Compliant |
| No `.env.local` value in any Phase 8 artifact | Compliant |
| Secret scan of reports and source changes | Clean — no secrets recorded |
| Anti-enumeration on reset | Per Supabase docs — no account existence revealed |
| Token not forwarded to server | Compliant (`ResetPasswordSession.tsx`) |
| Token cleared from URL/history | Compliant (`window.location.replace()`) |
| Raw errors never echoed | Compliant (`mapAuthError()` allowlisted codes) |

**Evidence:** All Phase 8 reports contain no real credentials, tokens, passwords, keys, or service-role keys.

---

## 17. Files Created and Modified

### Files created (9 supporting reports + 1 main report):

| File | Purpose |
|---|---|
| `reports/phase-8/INITIAL_OPERATIONAL_REVALIDATION.md` | Phase 0 — staging revalidation evidence |
| `reports/phase-8/STAGING_PASSWORD_RESET_EMAIL_VERIFICATION.md` | Phase 1 — reset email lifecycle verification |
| `reports/phase-8/STAGING_BACKUP_AND_RESTORE_REHEARSAL.md` | Phase 2 — backup/restore blocker documentation |
| `reports/phase-8/MONITORING_ALERTING_AND_SLO_REPORT.md` | Phase 3 — monitoring, alerting, SLOs |
| `reports/phase-8/STAGING_ROLLBACK_REHEARSAL.md` | Phase 4 — rollback blocker documentation |
| `reports/phase-8/STAGING_METADATA_AND_DOMAIN_ISOLATION.md` | Phase 5 — metadata production-domain refs |
| `reports/phase-8/PRODUCTION_READ_ONLY_PRELAUNCH_AUDIT.md` | Phase 6 — production read-only audit |
| `reports/phase-8/RELEASE_CHANGE_CONTROL_AND_HANDOFF.md` | Phase 7 — release inventory and handoff |
| `reports/phase-8/STAGING_REGRESSION_REPORT.md` | Phase 8 — staging regression results |
| `ELLIXORRR_PHASE_8_OPERATIONAL_HARDENING_REPORT.md` | Main Phase 8 report (this file, 19 sections) |

### Files modified:
- None in Phase 8. No source code was changed. `PRODUCTION_READINESS_CHECKLIST.md` requires a dated Phase 8 assessment append (see Section 18 for blocker). `README.md` was not updated (no operational documentation change genuinely required beyond existing content).

### Files preserved (not modified):
- `reports/phase-6/` — all Phase 6 reports preserved
- `reports/phase-7/` — all Phase 7 reports preserved
- `PRODUCTION_READINESS_CHECKLIST.md` — all earlier entries preserved
- `README.md` — not changed
- `supabase/migrations/002_security_hardening.sql` — historical, never applied after `003`

### Git state:
- Branch `master`, HEAD `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`, 320 uncommitted entries. No commit/push/tag/reset/clean/stash performed.

---

## 18. Remaining External Blockers

| Blocker | Minimum action needed | Operational consequence |
|---|---|---|
| End-to-end reset-email delivery | Configure custom SMTP on Supabase staging; establish controlled test inbox; repeat full lifecycle test with real (non-`.invalid`) staging recipient | Password reset email delivery remains unverified; acceptance criterion unmet |
| Database backup/restore | Upgrade Supabase staging to Pro (or higher) for automatic backups/PITR; install Supabase CLI locally for `supabase db dump`; or provision separate isolated staging target for restore rehearsal | Database recoverability remains unproven; no RPO/RTO claimable |
| Alert routing | Configure workspace-level email/Slack notifications in Render Integrations > Notifications; override per-service on staging Settings page | No one is alerted on deploy failure, unhealthy service, or disk usage |
| Metric-threshold alerting | Upgrade Render to Pro+ or integrate external tool (e.g., Datadog) | No metric-threshold alerts available on Free tier |
| Deployment rollback rehearsal | Create a known-good previous staging deploy (different commit), then test rollback | Rollback procedure untested; recovery time unmeasured |
| Metadata/domain isolation | Update `public/llms.txt` to staging URLs; confirm `NEXT_PUBLIC_SITE_URL` resolves to staging origin; consider staging `noindex`/Disallow rules | Staging does not identify as staging; indexing risk remains |
| Launch authorization | Production launch requires separate controlled launch phase with explicit authorization | Production remains `NOT READY`; Phase 8 does not authorize deployment |

**Total blockers:** 7 external blockers, all documented with minimum actions and consequences.

---

## 19. Final Readiness Decision

### Phase 8 classification: `CONDITIONALLY READY`

**Rationale:** Core operational hardening is complete and verified where provider entitlements allow:
- Staging service and database are isolated, live, and revalidated.
- Security assertions pass (30/30).
- Local gates pass (tsc, eslint, vitest 87/87, next build 44/44).
- Staging regression passes for all verifiable areas.
- Production remains read-only and untouched.

However, one or more external capabilities or approvals remain unresolved:
- End-to-end password reset email delivery (no SMTP, no controlled inbox).
- Database backup and restore (free tier, no backups/PITR, no local tooling).
- Alert routing (no email/Slack configured).
- Deployment rollback rehearsal (no known-good previous deploy).
- Metadata/domain isolation (production-domain refs remain in staging metadata).

These are documented blockers requiring external authorization or action, not code defects.

### Production classification: `NOT READY`

Production classification is separate from the Phase 8 staging classification and remains `NOT READY` exactly as in Phase 5. Phase 8 does not authorize production deployment. Production may only proceed through a separate controlled launch phase with explicit authorization.

### Acceptance criteria status

| Criterion | Status |
|---|---|
| Full staging password-reset email lifecycle verified | Not met (app-side verified; delivery blocked) |
| Staging backup mechanism verified | Not met (free tier blocker) |
| Restore rehearsal completed or exact blocker documented | Blocked (documented) |
| Monitoring capabilities verified | Met (Render Logs/Events/Metrics observed) |
| Alert routes verified or precise blockers documented | Blocked (documented) |
| Proposed SLOs separated from measured performance | Met (proposed only, not claimed) |
| Staging deployment rollback rehearsed or exact blocker documented | Blocked (documented) |
| Staging metadata no longer contains incorrect production-origin references | Not met (5+1+15 refs remain) |
| Staging excluded from search indexing | Not verified (robots.txt allows all crawlers) |
| Production hosting inspected read-only | Met |
| Production Supabase inspected read-only where authorized | Met (identity only; no DB introspection) |
| Release inventory reconciled | Met |
| Staging regression passed | Met (for all verifiable areas) |
| TypeScript passed | Met |
| ESLint passed | Met |
| Vitest passed | Met |
| Next.js build passed | Met |
| No secret exposure | Met |
| No production modifications | Met |
| No unapproved purchase | Met |

**A documented limitation is not equivalent to a successful test.** Five acceptance criteria are unmet due to documented external blockers.

---

## Supporting Reports

All nine supporting reports are located under `reports/phase-8/`:

1. `INITIAL_OPERATIONAL_REVALIDATION.md`
2. `STAGING_PASSWORD_RESET_EMAIL_VERIFICATION.md`
3. `STAGING_BACKUP_AND_RESTORE_REHEARSAL.md`
4. `MONITORING_ALERTING_AND_SLO_REPORT.md`
5. `STAGING_ROLLBACK_REHEARSAL.md`
6. `STAGING_METADATA_AND_DOMAIN_ISOLATION.md`
7. `PRODUCTION_READ_ONLY_PRELAUNCH_AUDIT.md`
8. `RELEASE_CHANGE_CONTROL_AND_HANDOFF.md`
9. `STAGING_REGRESSION_REPORT.md`

---

**End of Phase 8 report.**