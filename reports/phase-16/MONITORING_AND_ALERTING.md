# Ellixorrr Phase 16.4 — Monitoring and Alert Routing

Date: 2026-11-27  
Repository: `C:\Users\joshi\ellixorrr`  
Status: **READ-ONLY ASSESSMENT COMPLETE — CONFIGURATION DEFERRED**  
Production: **UNTOUCHED / NOT READY — NO-GO**  
Supervisor authorization: ChatGPT `response-019.md`

## Authorization and scope

Response-019 authorized Phase 16.4 to proceed immediately and independently of the Phase 16.3 rollback blocker:

- Inspect Render staging Logs, Events, and Metrics.
- Inspect Supabase staging monitoring.
- Identify existing alert capabilities.
- Configure available staging alerts using existing entitlements.
- Test notifications through already-authorized channels.
- Prepare proposed availability, error-rate, and recovery objectives.
- Create this report.

Explicit constraints:

- Do not buy services or upgrade plans.
- Do not configure notifications to unverified recipients.
- Keep production read-only.
- Keep the protected ChatGPT tab open.
- Use Golden DP for Render and Purple DP for Supabase.
- Never open `Elixor` or `Ellic`.

No notification configuration, plan upgrade, purchase, customer contact, DNS/SSL/Cloudflare/SMTP change, production change, or credential disclosure was performed.

## Verified Render staging evidence

Render was inspected with the Golden DP, confirmed in the Render Account menu as `joshiakash1209@gmail.com`. The separate Render window was `pid 14200 / window_id 1247356`; the protected ChatGPT tab was not switched or navigated.

### Service identity

| Item | Verified value |
|------|----------------|
| Service | `ellixorrr-staging` |
| Service ID | `srv-dc3cneajnfac73acrk4g` |
| Environment | `ellixorrr-staging` |
| URL | `https://ellixorrr-staging.onrender.com` |
| Repository | `akashjoshi1209 / Ellixorrr` |
| Branch | `staging-release` |
| Current live commit | `52619de356022df50616d1308a88776200e692c0` |

### Events

Verified current deployment events:

- `Deploy live for 52619de:fix(staging): correct business positioning copy`
- Live timestamp: November 27, 2026 at 12:16 AM
- Started via `New commit via Auto-Deploy`
- Start timestamp: November 27, 2026 at 12:15 AM

Historical rollback activity to `3e46294` was visible on November 26, 2026. These events are historical monitoring evidence only; they do not change the current Live state or authorize another rollback.

### Logs

Render Logs were inspected read-only.

Verified text:

- Free-instance warning: `Your free instance will spin down with inactivity, which can delay requests by 50 seconds or more.`
- Application logs included Next start lines:
  - `http://localhost:10000`
  - `http://0.0.0.0:10000`

Operational implication: cold-start delay must be tolerated by any future availability check. A short one-shot HTTP probe is not sufficient evidence of sustained availability.

### Metrics

Render Metrics text exposed:

- `Outbound Bandwidth`
- `Disk`
- `CPU`
- `Limit 0.15 CPU`
- `Event timeline`

Application memory and CPU graphs were not available. Render displayed:

> `Upgrade to any paid compute plan to view application metrics like memory and CPU usage.`

No upgrade was performed.

### Read-only Settings

Settings inspection verified:

| Setting | Verified value / status |
|---------|-------------------------|
| Branch | `staging-release` |
| Build Command | `corepack pnpm install --frozen-lockfile && corepack pnpm build` |
| Start Command | `./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT` |
| Region | `Singapore (Southeast Asia)` |
| Service Notifications | Control present; current value not exposed by text-only UIA |
| Preview Environment Notifications | Control present; current value not exposed by text-only UIA |
| Health Check Path | Not configured in prior read-only audit; no change made |

No setting was edited and no test notification was triggered.

## Verified Supabase staging evidence

Supabase was inspected with the Purple DP window at `pid 14200 / window_id 394970`, titled `Settings | Database | ellixorrr-staging | Ellixorrr | Supabase - Google Chrome`. The protected ChatGPT tab was not switched or navigated.

| Item | Verified value |
|------|----------------|
| Project reference | `tlqyxrrcsnqqprfufcjy` |
| Project name | `ellixorrr-staging` |
| Plan | Free |
| Region | Northeast Asia (Tokyo) |

Observability text values:

| Metric | Verified value |
|--------|----------------|
| Slow queries | `1` |
| Peak connections | `7/60` |
| Disk usage | `16%` |
| Disk IO balance | `99%` |
| Memory | `56%/57%` |
| CPU | `2%` |
| API Gateway health | Visible in dashboard |

Logs, last 60 minutes:

| Log category | Verified value |
|--------------|----------------|
| API Gateway | `4/5` |
| PgBouncer | `3` |
| Success 2xx | `4/5` |
| Warning 4xx | `0` |
| Error 5xx | `0` |

Integrations:

- `INSTALLED · 2`
- `Data API`
- `Vault`

Backups:

- Supabase UI stated: `Free Plan does not include project backups`.
- Log Drains require a paid plan; UI stated: `Each Log Drain costs $60 per month`.

No log drain, backup, integration, environment variable, database setting, or notification recipient was created or changed.

## Official documentation reviewed

Official provider documentation fetched during this workstream:

- `https://render.com/docs`
- `https://render.com/docs/notifications.md`
- `https://render.com/docs/service-metrics.md`
- `https://render.com/docs/logging.md`
- `https://render.com/docs/platform-features-by-plan.md`
- `https://render.com/docs/deploys.md`
- `https://render.com/docs/rollbacks.md`
- `https://supabase.com/docs/guides/observability/log-drains`
- `https://supabase.com/docs/guides/monitoring-and-debugging.md`
- `https://supabase.com/docs/guides/database/backups.md`
- `https://supabase.com/docs/reference/cli/supabase-db-dump`

Findings relevant to existing entitlements:

- Render supports email and/or Slack notifications for supported service events. Failure notifications include failed builds/deploys, failed image pulls, failed cron jobs, unhealthy services, disk usage above 80%, failed Blueprint sync, and repeated start/health failures. Successful-deploy and healthy-again notifications require the `All notifications` level and are Slack-supported; disk recovery supports email and Slack.
- Render per-service notification settings can override workspace defaults.
- Preview notification settings require a Pro workspace or higher.
- Render HTTP request logs and response latency metrics (p50, p75, p90, p99) require Pro or higher.
- Render Pro or higher receives increased retention of historical service metrics and logs.
- Render free instances spin down with inactivity and can delay requests by 50 seconds or more.
- Supabase Log Drains are available only on Pro, Team, and Enterprise plans and can route Postgres, Auth, Storage, Edge Functions, and other logs to external observability destinations.
- Supabase automatic daily backups require Pro, Team, or Enterprise; free-tier projects are advised to export data regularly using the Supabase CLI `db dump` command.

Unavailable/non-evidence URLs from this session:

- `https://render.com/docs/alerts` returned 404.
- `https://supabase.com/docs/guides/platform/monitoring` returned 404.
- `websearch` failed with HTTP 402; no search result was used as evidence.

These URLs and the failed search are not evidence for any alerting decision.

## Existing alert capability assessment

| Capability | Current status | Safe action taken |
|------------|----------------|-------------------|
| Render Service Notifications | Controls present; current level/recipients not exposed by text-only UIA | None. No verified recipient and no current value, so no change or test was attempted. |
| Render Slack notifications | Official docs confirm support; no connected Slack workspace verified | None. No Slack authorization or recipient was available. |
| Render email notifications | Official docs confirm support for failure events; current destination not verified | None. No unverified recipient used. |
| Render HTTP request logs / response-time metrics | Pro feature; staging is Free/Hobby | Not enabled. No upgrade. |
| Render custom health check path | Not configured in prior read-only audit | No change. Cold-start caveat recorded. |
| Supabase dashboard monitoring | Health indicators visible | Read-only values recorded. |
| Supabase Log Drains | Paid plan required; UI quoted `$60 per month` | Not enabled. No upgrade. |
| Supabase automatic backups | Paid plan required; free plan shows no project backups | Not enabled. CLI backup remains a separate Phase 16.2 path. |
| Notification delivery test | Blocked | No test sent; no verified recipient and no current destination exposed. |

Conclusion: Phase 16.4 can produce an evidence-backed monitoring design under existing entitlements, but safe notification configuration or delivery testing cannot be completed without a verified recipient and a readable current notification destination. No such recipient was authorized in response-019.

## Proposed staging objectives (not yet approved)

These are proposals for supervisor review, not configured policy.

### Availability

- Target: staging homepage and `/en` locale route return HTTP `2xx` on repeated checks.
- Proposed objective: `>= 99.5%` successful checks over a rolling 30-day window.
- Interpretation caveat: Render free instances may spin down and delay requests by `50 seconds or more`; checks must allow an adequate cold-start grace window.
- Proposed alert condition: two consecutive failed checks after cold-start grace, plus confirmation from a second check before escalation.

### Error rate

- Target: no sustained application `5xx` responses.
- Proposed objective: application `5xx < 1%` over a rolling 15-minute window once HTTP request logs are available on an entitled plan.
- Currently available proxy: Supabase Logs showed `Error 5xx: 0` and `Warning 4xx: 0` over the last 60 minutes at inspection time. This is a point-in-time dashboard value, not a configured long-term alert.
- Proposed alert condition: any non-zero `5xx` trend sustained across two observation windows, or API Gateway health dropping below the verified `4/5` baseline pattern.

### Latency

- Target: p95/p99 response-time tracking for staging web routes.
- Current blocker: Render response latency metrics require Pro or higher.
- Proposed objective after entitlement: p95 below an agreed threshold after warm-up; threshold to be set by supervisor because no baseline p95 was available.

### Resource health

- Verified baseline: Render CPU limit `0.15 CPU`; Supabase CPU `2%`, memory `56%/57%`, disk `16%`, disk IO balance `99%`, peak connections `7/60`.
- Proposed alert conditions:
  - Render disk usage above `80%`, matching Render's documented notification trigger.
  - Supabase peak connections above `80%` of `60` (`>48`) sustained over an observation window.
  - Supabase disk usage above `80%` sustained over an observation window.
  - Repeated Render free-instance cold starts observed in logs.

### Recovery

- Proposed application rollback RTO: `<= 30 minutes` after all response-019 preconditions are positively verified, including rollback to `dep-dc46caui0phs7399iojg` and return to `52619de`.
- Proposed rollback verification: Live deploy ID, commit, timestamp, homepage `/en` HTTP `200`, locale routes, auth route reachability, and database-backed route health.
- Proposed database RPO: **UNKNOWN**. No backup artifact exists and no restore evidence is available. Do not set a numeric RPO until Phase 16.2 has verified evidence.
- Proposed recovery-state requirement: record Auto-Deploy state before and after any rollback; restore the approved current configuration if rollback changes it.

## Implementation plan under existing entitlements

1. Keep Render dashboard monitoring as the primary application event source.
2. Use Supabase dashboard Observability and Logs for database/API health snapshots.
3. Record baseline observations in a repeatable check log rather than claiming alert delivery.
4. Await supervisor-provided verified notification recipient and current Render notification setting if email/Slack routing is to be configured.
5. Do not enable Pro-only HTTP request logs, response latency metrics, preview notifications, or Supabase Log Drains without explicit authorization and budget approval.
6. Revisit recovery objectives after Phase 16.2 produces a real backup artifact with timestamp, size, hash, and restore verification.

## Safety confirmation

- Production untouched: yes.
- No plan upgrade or purchase: yes.
- No paid service enabled: yes.
- No unverified notification recipient used: yes.
- No notification delivered or test sent: yes.
- No customer message: yes.
- No DNS/SSL/Cloudflare/SMTP/environment change: yes.
- No database export, reset, migration, password reset, or token request: yes.
- `.env.local` never inspected or exposed: yes.
- Protected ChatGPT tab remained open: yes.
- `Elixor` and `Ellic` never opened: yes.

## Final classification

Phase 16.4 read-only monitoring assessment: **COMPLETE**.  
Notification configuration/delivery test: **BLOCKED — no verified recipient and no readable current destination**.  
Phase 16.3 rollback: **still BLOCKED PENDING VERIFICATION**; this report does not authorize a rollback click.  
Production decision: **NOT READY — NO-GO**.
