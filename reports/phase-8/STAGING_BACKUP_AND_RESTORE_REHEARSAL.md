# Ellixorrr Phase 8 — Staging Backup and Restore Rehearsal

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging Supabase project:** `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`  
**Staging Render service:** `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g`  
**Evidence boundary:** Supabase documentation retrieved 2026-11-25, local environment inspection, repository reads, Render dashboard UIA reads. No production backup touched, no production restore attempted, no paid service enabled, no purchase made.

---

## 1. Purpose

Prove that the staging database can be backed up and restored, or document the exact provider/configuration blocker preventing such proof.

---

## 2. Provider Capability Audit (Official Supabase Documentation)

Official Supabase documentation (retrieved 2026-11-25) states:

| Capability | Free tier (staging) | Paid tiers (Pro/Team/Enterprise) |
|---|---|---|
| Automatic daily backups | Not included | Daily backups, 7/14/up-to-30 days retention |
| Dashboard restore from scheduled backup | Not available | Available via Database > Backups > Scheduled |
| Point-in-time recovery (PITR) | Not available | Paid add-on; ~$100/$200/$400/month for 7/14/28-day retention |
| PITR WAL interval | N/A | 2 minutes by default, worst-case RPO 2 minutes |
| Recommended free-tier recovery | Manual `supabase db dump` CLI export | N/A |
| Backup scope caveats | N/A | Custom-role passwords not stored; Storage objects not included |
| Restore impact | N/A | Project inaccessible during restore; replaces current DB state |

**Sources:** https://supabase.com/docs/guides/database/backups, https://supabase.com/pricing

---

## 3. Staging Project Backup Configuration (Observed)

| Check | Result | Evidence / boundary |
|---|---|---|
| Supabase plan | `Ellixorrr FREE` / `NANO` | Verified in Phase 7 dashboard read; staging compute is NANO on FREE organization. |
| Automatic daily backups | Not available | Free-tier projects do not receive automatic daily backups. |
| Dashboard scheduled restore | Not available | Free-tier projects have no dashboard restore path. |
| PITR | Not available | PITR is a paid add-on for Pro/Team/Enterprise only. |
| Database backup button in dashboard | Not observed | No backup/restore UI element was observed for the free-tier staging project in Phase 7. |

---

## 4. Local Recovery Tooling Audit

| Tool | Required for | Available locally | Result |
|---|---|---|---|
| `supabase` CLI | `supabase db dump` / local restore | No | Not installed; no `supabase/config.toml` present. |
| `psql` | PostgreSQL client for local restore | No | Not installed. |
| `postgres` / `pg_ctl` | Local PostgreSQL server | No | Not installed. |
| Docker Desktop | Containerized local PostgreSQL | Failed | "Docker Desktop is unable to start" — could not initialize. |

**Result:** No local PostgreSQL tooling is available for a staging-only backup/restore rehearsal.

---

## 5. Safe Staging Backup Attempt

No staging database backup was created or attempted, because:

1. The Supabase free tier offers no automatic daily backup and no dashboard restore path.
2. No local `supabase` CLI, `psql`, or `pg_ctl` is available to run `supabase db dump`.
3. Docker Desktop failed to start, so a containerized local PostgreSQL restore cannot be attempted.
4. A paid PITR add-on or Pro plan upgrade would be required for provider-managed backups, but purchases and upgrades are not permitted in Phase 8.

**No backup was created.** This is a blocker, not a successful backup verification.

---

## 6. Restore Rehearsal — NOT Performed (Blocker)

| Rehearsal step | Status | Reason |
|---|---|---|
| Create staging backup | Not performed | No supported backup mechanism available on free tier without CLI/tooling. |
| Restore to isolated staging target | Not performed | No separate staging target exists under current entitlements; creating one may require payment or authorization. |
| Restore into active staging project | Not performed | Would overwrite current staging data; prohibited unless explicitly safe and authorized. |
| Local PostgreSQL restore | Not performed | No local `psql`, `postgres`, or Docker available. |
| Verify schema/RLS/functions after restore | Not performed | No restore was executed, so no verification possible. |

**Result:** No restore rehearsal was performed. This is a documented blocker.

---

## 7. Existing Recovery Baselines (Non-Database)

| Baseline | Type | Status |
|---|---|---|
| Source working-tree backup | `C:\Users\joshi\ellixorrr-phase6-backups\working-tree-20261125T145144.zip` | Verified locally; SHA-256 `C5835FA2FCA5B6524C71B34F1032C568618D2F1503878AA2FB44F13FF20D4835`; source-only, not a database backup. |
| Phase 6 release snapshot | `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase6-release-final-20261125T151100` | Verified locally; 407 files, 0 missing/extra/hash mismatches; allows application-tree reconstruction. |
| Render rebuild input | Overlay environment variables + source snapshot | Documented; allows Render service reconstruction from the verified snapshot. |

These baselines allow reconstruction of the application tree and re-deployment to Render, but they do **not** prove database recoverability.

---

## 8. Recovery Limitations (No RPO/RTO Invented)

| Limitation | Consequence |
|---|---|
| No automatic daily backups on free tier | No provider-managed backup exists to restore from. |
| No PITR on free tier | No point-in-time recovery path. |
| No local DB tooling | No CLI-based dump/restore possible. |
| Docker Desktop failed | No containerized local PostgreSQL restore possible. |
| No separate staging target | Cannot restore to an isolated project under current entitlements. |
| RPO/RTO not defined | No recovery objectives can be claimed without measured evidence. |

**No RPO or RTO is claimed or committed.** Inventing recovery objectives without measurement is prohibited.

---

## 9. Minimum Action to Unblock

1. Upgrade the Supabase staging project to Pro (or higher) to enable automatic daily backups and dashboard restore — requires purchase/upgrade approval.
2. Install the Supabase CLI locally to run `supabase db dump` against the staging project — requires local tooling setup.
3. Restore a backup to a separate isolated staging project to verify recoverability — requires a separate target under existing entitlements.

**Consequence of not unblocking:** Staging database recoverability remains unproven. Backup/restore is an acceptance criterion gap.

---

## 10. Conclusion

Staging database backup and restore cannot be verified under current entitlements and tooling. The free Supabase tier lacks automatic backups, PITR, and a dashboard restore path; no local PostgreSQL tooling or Docker is available; no separate staging target exists for a safe restore rehearsal.

**Phase 2 status:** Blocked — exact provider/configuration blocker documented.