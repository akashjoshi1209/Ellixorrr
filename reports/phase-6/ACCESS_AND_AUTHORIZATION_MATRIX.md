# Ellixorrr Phase 6 — Access and Authorization Matrix

**Date:** 2026-11-25
**Repository:** `C:\Users\joshi\ellixorrr`
**Release basis:** `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`; Phase 5 ended **NOT READY** with **0 of 10** deployment authorization conditions positively verified.
**Evidence boundary:** repository reads and local read-only commands only. `.env.local` was not inspected, printed, copied, or referenced by value. No external service was contacted; no account, DNS, SSL, SMTP, monitoring, or live-data change was made. This document is a handoff, not a grant of permission.
**Status labels used:** `Verified` · `Partially verified` · `Unverified` · `Requires credentials` · `Requires authorization` · `Blocked`.
**Meaning of `Verified` here:** verified from repository/local read-only evidence only. It never means staging-verified or production-verified. `Verified in production` observations inherited from Phase 4/5 are explicitly read-only public-endpoint observations, not ownership or deployment proof.

---

## 1. Required access matrix (exact requested columns)

| System | Required access | Purpose | Minimum privilege | Status |
|---|---|---|---|---|
| Render | Confirmation of account/service ownership for the origin; read deploy history and logs; permission for an owner to deploy the captured archive to an isolated staging service and to demonstrate a rollback to a recorded prior revision | Identify the authoritative service behind `ellixorrr.dpdns.org`, deploy the exact captured tree to staging, and prove a rollback path before any production consideration | Owner attestation of account/service identity; scoped service-level deploy + deploy-history/log read + rollback permission for an authorized operator; no organization-wide admin; no API key shared with an agent | Requires authorization |
| Supabase staging | Access to a dedicated staging project: read applied migration history; SQL Editor/table-owner session for the `001` + authoritative `003` sequence and the rollback-only 30-assertion suite; Auth settings edit; read logs and backup settings | Execute staging database, RLS, auth, and lifecycle verification without touching production | Project-level owner/table-owner (`postgres` in a stock project) in the staging project only; read-only role for verification queries; distinct project from production; never a service-role key in a browser, client, CI log, or document | Requires authorization |
| Supabase production (read-only first) | Read-only visibility of the intended project: migration history, RLS/policy/grant/trigger/function state, Auth settings, and backup configuration; **no write access in this phase** | Establish live baseline and compatibility before any change; detect drift and identify a recovery point | Project read/viewer access or read-only catalog queries through an operator's normal SQL Editor session; write/table-owner access only in a separate, explicitly authorized change window; no credential values copied into reports or chat | Requires credentials |
| Cloudflare | Confirmation of zone ownership; zone-level read of DNS records, SSL/TLS mode, proxy/caching state, WAF/rate-limit rules, and logs | Verify DNS/TLS/canonical consistency and record a pre-change baseline; **no DNS/SSL/WAF change in this lane** | Zone-level read permission for the specific zone `ellixorrr.dpdns.org`; change permission withheld pending separate owner authorization; no global API key given to an agent | Requires authorization |
| SMTP | Supabase Auth email-configuration access: provider selection, verified sender identity/domain, confirmation and recovery templates, rate limits and link expiry, plus access to an authorized test inbox | Make and verify auth/recovery email delivery in staging; no email-sending code exists in the repository | Project-level Auth settings edit in staging only; read-only inspection in production; an operator-owned test mailbox; no plain-text provider password and no credential in the repository or report | Requires credentials |
| Monitoring | Permission to configure alerts in existing tooling only (Render service logs/deploy notifications, Supabase project alerts, Cloudflare zone analytics/logs) and to read aggregated logs; authorization for a future source change adding a health route and error boundary | Cover availability, build failures, server errors, DB connectivity, auth failures, failed enquiries, resource usage, and suspicious access | Workspace/project-level alert read + configure on the specific service/project/zone; named owner and delivery channel per alert; no new paid service or new tracking provider; alert payloads carry allowlisted codes and counts only | Requires authorization |

**Evidence anchors:** `reports/phase-5/GO_LIVE_AUDIT.md` §1/§5 (0/10 gates), `reports/phase-5/DEPLOYMENT_VERIFICATION.md` §1/§3 (no manifest/CI/rollback; Cloudflare + Render headers only), `reports/phase-4/DOMAIN_SSL_EVIDENCE.md` §4 (owner-gated DNS/SSL/CDN), `reports/phase-4/AUTH_EMAIL_READINESS.md` §3 (external Auth/SMTP checklist), `reports/phase-4/MONITORING_AND_DIAGNOSTICS.md` §3–§5 (no provider/routing; privacy rules), `reports/phase-5/SUPABASE_FINAL_VERIFICATION.md` §6 (read-only live checks), `.env.example` (names only).

---

## 2. Per-system permission detail

### 2.1 Render

| Field | Detail |
|---|---|
| System | Render (hosting/origin behind `https://ellixorrr.dpdns.org`) |
| Exact missing permission | Verified ownership of the Render account and the specific service serving the origin; deploy permission on an isolated staging service; deploy-history/log read; rollback permission with a known prior revision. Only `x-render-origin-server: Render` is observed publicly. |
| Provider and target | Render; target = (a) the existing production service, read-only identity confirmation, (b) a new or identified staging service for the captured archive. Service ID/account name are **UNKNOWN**. |
| Minimum role | Owner attestation + scoped service-level deploy/read/rollback role for a named operator; no org-wide admin and no shared API key. |
| Intended operation | Owner deploys the captured complete working-tree archive to staging via Render's normal flow, records deploy ID, reads logs, then demonstrates one rollback to a recorded prior revision. No production deploy in this lane. |
| Changes staging or production? | Staging: **yes** (service creation/deploy) after authorization. Production: **no** in this lane; any production deploy needs a separate explicit authorization and re-evaluation of all ten gates. |
| Rollback / recovery implication | Without deploy-history read and rollback permission, no deployment rollback can be proven; `INCIDENT_RESPONSE_AND_RECOVERY.md` §1/§7 containment is unavailable. Recovery would be limited to a separately authorized redeploy of a known-good archive with rebuilt `NEXT_PUBLIC_*` values. |
| What can still be completed WITHOUT this access | Local gates and build, complete-tree capture/hash, source review, release package definition, non-destructive CI validation proposal, rollback runbook (untested), backup/monitoring readiness documentation, read-only public HTTP/DNS/TLS observation, incident handoff. |
| Status | Requires authorization |

### 2.2 Supabase staging

| Field | Detail |
|---|---|
| System | Supabase staging project |
| Exact missing permission | No staging project is identified; no project membership or SQL Editor access; no permission to run the migration or the rollback-only assertion suite; no Auth settings access; no project log/backup read. |
| Provider and target | Supabase; target = dedicated staging project (to be identified or created), tables `public.profiles`, `projects`, `project_updates`, `enquiries`, and Auth settings. |
| Minimum role | Staging project owner/table-owner for schema work; read-only role for verification queries; synthetic accounts only; strictly separate from production. |
| Intended operation | Inspect applied history; run read-only queries 7.1–7.7 and grants checks; run `003_security_hardening.test.sql` (rollback-only, 30 assertions) before and after applying `001` + authoritative `003` in one transaction; configure staging Auth URLs; execute the authenticated lifecycle with synthetic identities. Never apply `002` after `003`. |
| Changes staging or production? | Staging: **yes** (schema/auth changes in an isolated project). Production: **no**. |
| Rollback / recovery implication | Staging is the only safe place to rehearse `003`'s documented policy rollback and any database restore. Without it, database rollback remains untested and production compatibility stays theoretical. |
| What can still be completed WITHOUT this access | SQL source and SHA-256 checksum review, migration ordering rules, readiness and test-matrix documentation, synthetic lifecycle test result, release inventory, CI proposal, incident and backup runbooks. |
| Status | Requires authorization |

### 2.3 Supabase production (read-only first)

| Field | Detail |
|---|---|
| System | Supabase production project |
| Exact missing permission | Project identity unknown; no read-only membership; no authorization to inspect applied migration history, live RLS/policies/grants/triggers/function ownership, Auth settings, or backup configuration. |
| Provider and target | Supabase; target = the production project behind the deployed app (identity **UNKNOWN**). Read-only first; any write is a separately gated change. |
| Minimum role | Read/viewer or read-only catalog queries in an operator's own SQL Editor session; table-owner only in a later, explicitly authorized change window; service-role key never used by the application (it is declared but unused in `src/`). |
| Intended operation | Capture a privacy-safe baseline: migration history, `pg_class` RLS/force flags, policy inventory, grants, triggers, `search_path`, role constraint, Auth site URL/redirect allowlist, and backup settings. Record outputs externally; copy no values into reports. |
| Changes staging or production? | Staging: **no**. Production: **no** for this read-only pass; any migration or settings change requires a new authorization. |
| Rollback / recovery implication | The read-only baseline is the prerequisite for identifying a recovery point, detecting drift, and choosing a rollback target. Without it, production rollback and restore cannot be scoped or verified. |
| What can still be completed WITHOUT this access | Source-level Supabase verification, checksums, external-configuration checklist, read-only verification query list, handoff dependencies, release and incident documentation. |
| Status | Requires credentials |

### 2.4 Cloudflare

| Field | Detail |
|---|---|
| System | Cloudflare zone for `ellixorrr.dpdns.org` |
| Exact missing permission | Zone ownership confirmation; read access to DNS records, SSL/TLS mode, proxy/cache settings, WAF/rate-limit rules, and logs. Only response headers (`Server: cloudflare`, `cf-cache-status: DYNAMIC`) are observed. |
| Provider and target | Cloudflare; target = zone `ellixorrr.dpdns.org` (apex A `216.24.57.1` observed read-only); no `www` record. |
| Minimum role | Zone-level read on that zone; change permission explicitly withheld; no global API key or token shared with an agent or pasted into documents. |
| Intended operation | Confirm current DNS/TLS/proxy/WAF state, compare with canonical source expectations, and capture a pre-change baseline. No DNS, certificate, cache, redirect, or WAF change in this lane. |
| Changes staging or production? | Staging: **no**. Production: **no** (read-only); any cutover change is separately authorized. |
| Rollback / recovery implication | A recorded pre-change configuration is the rollback reference for a future cutover. Without it, a DNS/SSL/WAF change cannot be reverted to a known state, and TLS expiry/certificate-drift incidents cannot be confirmed from the account side. |
| What can still be completed WITHOUT this access | Read-only HTTP/DNS/TLS observations already recorded in Phase 4/5, canonical parity drift list, owner-gated change checklist, incident scenario §8 handoff. |
| Status | Requires authorization |

### 2.5 SMTP (via Supabase Auth email configuration)

| Field | Detail |
|---|---|
| System | SMTP / email delivery configured in Supabase Auth (there is no repository email layer) |
| Exact missing permission | Provider identity, verified sender identity/domain, confirmation and recovery templates, rate limits, link expiry, and access to an authorized test inbox are all unknown; no live email was sent. |
| Provider and target | Supabase Auth email settings for staging first; production settings read-only. Provider/sender are owner-supplied and intentionally not invented. |
| Minimum role | Staging Auth settings edit for a named operator; production read-only; an operator-controlled test mailbox; no plain-text password, no shared mailbox credential in source, chat, or screenshots. |
| Intended operation | Set/verify Site URL and localized reset allowlist, confirmation/recovery templates and link format, rate limits and expiry; run only the safe live test matrix with authorized addresses. |
| Changes staging or production? | Staging: **yes** when the operator configures it. Production: **no** in this lane. |
| Rollback / recovery implication | Capture the previous Auth email settings before change. Without a baseline, a bad change (e.g., wrong redirect or confirmation mode) cannot be reverted, and failed-enquiry/auth diagnostics cannot distinguish provider failure from configuration drift. |
| What can still be completed WITHOUT this access | Source-verified auth flows, allowlist/feedback-code design, exact external configuration checklist, safe test matrix, privacy rules, incident scenarios §3/§4. |
| Status | Requires credentials |

### 2.6 Monitoring

| Field | Detail |
|---|---|
| System | Monitoring/alerting in existing tooling (Render, Supabase, Cloudflare) |
| Exact missing permission | No provider or alert rule is configured; no owner names or delivery channels are recorded; no health/readiness route, error boundary, or instrumentation exists in source; no aggregated-log access is proven. |
| Provider and target | Existing Render service, Supabase staging/production project, Cloudflare zone only. No paid service and no new tracking provider is requested or proposed. |
| Minimum role | Project/service/zone-level alert read + configure for a named operator; privacy-safe payloads (allowlisted codes and aggregate counts only); no organization-wide admin. |
| Intended operation | Define thresholds, evaluation windows, and suppression rules; configure the minimum alert matrix for availability, 5xx, enquiry failures, DB pause/quota, auth failures, TLS/DNS drift, deployment regression, backup success; verify with a test alert. A future health route/error boundary requires a separately authorized source change. |
| Changes staging or production? | Staging/production tooling configuration: **yes**, only after authorization. Source code: **no** in this lane. |
| Rollback / recovery implication | Record prior alert rules so configuration can be restored. Without configured alerts, incidents are detected only by users, and `INCIDENT_RESPONSE_AND_RECOVERY.md` §10's "adjust monitoring after incident" step cannot be completed. |
| What can still be completed WITHOUT this access | Privacy-safe source diagnostics review, proposed alert matrix, incident handoff, backup/monitoring readiness documentation, local gates, CI validation proposal. |
| Status | Requires authorization |

---

## 3. Credential-handling rules (mandatory for every access above)

| # | Rule | Status |
|---|---|---|
| 1 | No secret, token, API key, password, cookie, connection string, or service-role key in Markdown, source, terminal output, chat, screenshots, tickets, commits, or CI logs. Only variable **names** from `.env.example` may be written down. | Verified |
| 2 | `.env.local` is never inspected, printed, copied, archived, or attached. It is excluded from any release package. | Verified |
| 3 | The owner authenticates through each provider's normal sign-in flow. An agent is never given a password, a session cookie, an API token, or an MFA code. | Requires authorization |
| 4 | No plain-text passwords. Provider credentials stay in the provider's secret store or the owner's password manager; no credential is shared in chat or email. | Requires authorization |
| 5 | No MFA bypass, no shared accounts, no "temporarily disable MFA" request, no approval-of-push fatigue tactic. If MFA cannot be used normally, the access request is declined and escalated to the owner. | Requires authorization |
| 6 | Least privilege and least duration: request only the named action on the named target; revoke temporary access after the evidence is captured; no organization-wide admin rights for a verification task. | Requires authorization |
| 7 | `SUPABASE_SERVICE_ROLE_KEY` is server-only, declared but unused by the app, and must never appear in a `NEXT_PUBLIC_*` variable, browser code, CI log, or report. | Verified |
| 8 | Evidence captures (screenshots, exports, log extracts) are redacted: no tokens, cookies, emails, phone numbers, customer records, or raw error payloads. Aggregate counts and allowlisted codes only. | Requires authorization |
| 9 | If any credential is exposed, rotate it with the provider immediately and record only the fact and timestamp — never the value. | Requires authorization |

---

## 4. Ready-to-send access requests (specific action only)

Send these from the owner to the relevant provider administrator. Fill only bracketed owner fields. Do not attach credentials or ask anyone to share a password or MFA code.

### 4.1 Render

> Subject: Ellixorrr — staging deploy and rollback proof (one service)
>
> Please confirm, through your normal Render account, that you control the service serving `ellixorrr.dpdns.org`, and give a named operator permission to: (1) read that service's deploy history and logs (service ID only in the reply), and (2) deploy one captured release archive to an isolated staging service and demonstrate one rollback to the recorded prior deploy. **No production deploy, DNS, SSL, or account change is requested.** Please return the service ID and a redacted view of the deploy-history/rollback control; do not include tokens, cookies, or API keys. If this is not possible, please say so rather than granting broader admin rights.

### 4.2 Supabase staging

> Subject: Ellixorrr — isolated Supabase staging verification
>
> Please identify or create a Supabase project isolated from production and grant a named operator project-level access sufficient to: read applied migration history; run the read-only verification queries and the rollback-only 30-assertion suite; apply `001` then authoritative `003` as one transaction if compatible; and set staging Auth redirect URLs. No production project, real customer data, or service-role key is involved. Please confirm the project environment label and the operator role; do not send keys, connection strings, or MFA codes.

### 4.3 Supabase production (read-only first)

> Subject: Ellixorrr — read-only production baseline
>
> Please provide read-only access for a named operator to the Supabase project used by `ellixorrr.dpdns.org`, limited to inspecting migration history, RLS/policy/grant/trigger/function state, Auth settings, and backup configuration. **No write, migration, role change, or data access is requested in this step.** Please confirm the project identifier and the read-only role; do not send keys or secrets. A separate request will be made if any change is later authorized.

### 4.4 Cloudflare

> Subject: Ellixorrr — read-only Cloudflare zone baseline
>
> Please confirm zone ownership for `ellixorrr.dpdns.org` and grant zone-level read access for a named operator to DNS records, SSL/TLS mode, proxy/caching state, WAF/rate-limit rules, and relevant logs. **No DNS, certificate, cache, redirect, or WAF change is requested.** Please return a redacted confirmation of the current settings; no global API key or token.

### 4.5 SMTP / Supabase Auth email

> Subject: Ellixorrr — staging email delivery verification
>
> In the staging Supabase project only, please grant a named operator permission to configure and inspect Auth email settings: provider, verified sender identity/domain, confirmation and recovery templates, rate limits, and link expiry, plus use of an authorized test inbox. No production settings and no real customer addresses are involved. Please confirm the sender domain and test address; do not send provider passwords or tokens.

### 4.6 Monitoring

> Subject: Ellixorrr — owner-configured alerts in existing tools
>
> Please nominate the named owners and delivery channels, then configure (in existing Render/Supabase/Cloudflare tooling only) read access to logs plus alerts for: availability of `/en`, `/hi`, `/mr`; sustained 5xx; enquiry-insert failure codes; Supabase pause/quota; auth failure codes; TLS/DNS drift; post-deploy regression; and backup success. Include thresholds, evaluation windows, and suppression rules. No paid service, new tracking provider, or broad org admin is requested. Alert payloads must contain allowlisted codes and aggregate counts only, never personal data or credentials.

---

## 5. Summary

| Area | Status |
|---|---|
| Access requirements, minimum roles, and per-system handoff defined | Verified |
| Any access actually granted | Unverified |
| Render ownership / staging deploy / rollback proof | Requires authorization |
| Supabase staging and production read-only access | Requires authorization |
| Cloudflare zone access | Requires authorization |
| SMTP / Supabase Auth email access | Requires credentials |
| Monitoring configuration access | Requires authorization |
| Work possible without these accesses | Verified |
</content>
