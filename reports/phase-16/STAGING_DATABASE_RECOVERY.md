# Phase 16.2 — Staging Database Backup and Restore Rehearsal

**Date:** 2026-11-27  
**Phase:** 16 — Production Readiness Gap Closure  
**Workstream:** 16.2 — Database Backup and Restore  
**Status:** BLOCKED — genuine technical limitation documented  
**Supervisor:** ChatGPT (response-016, Phase 16.2 authorized staging-only)

## Authorization

Phase 16.2 is explicitly authorized by ChatGPT response-016. Scope: staging database only. Production database remains strictly read-only.

## Step A — Staging Project Verification (VERIFIED)

The staging Supabase project was positively verified:

| Item | Verified Value |
|------|---------------|
| Project reference | `tlqyxrrcsnqqprfufcjy` |
| Project name | ellixorrr-staging |
| Organization | Ellixorrr Free Plan / joshiakash1712-dev |
| Region | Northeast Asia (Tokyo) |
| Access method | Supabase SQL Editor dashboard |
| URL | `supabase.com/dashboard/project/tlqyxrrcsnqqprfufcjy/sql/new` |
| Access profile | Purple DP (`joshiakash1712@gmail.com`) — browser UIA |

The project reference `tlqyxrrcsnqqprfufcjy` matches the required value from response-016. Staging project access is confirmed via the browser SQL Editor UI.

## Step B — Tool Discovery (COMPLETE — gap found)

### Tooling inventory

| Tool | Available? | Method found | Notes |
|------|-----------|--------------|-------|
| `pg_dump` | ❌ No | Not installed anywhere on system | Required for logical backups |
| `pg_restore` | ❌ No | Not installed anywhere on system | Required for restore rehearsal |
| `psql` | ❌ No | Not installed anywhere on system | Required for direct SQL |
| Supabase CLI | ⚠️ Partially | v3.4.0 available via `npx supabase` | Requires `SUPABASE_ACCESS_TOKEN`; not authenticated |
| Docker | ✅ Yes | v29.9.3 at `C:\Program Files\Docker\Docker\resources\bin\docker.exe` | Available but `supabase db dump` requires Docker container |
| Local PostgreSQL server | ❌ No | Not installed | No isolated restore target available |
| Node.js / npx / npm | ✅ Yes | v18+ at `C:\Program Files\nodejs/` | Available |

### Supabase CLI authentication blocker

`npx supabase --version` returns `3.4.0` (installs on demand via npm).

However:
- `npx supabase login --no-browser` fails: `"Cannot use automatic login flow inside non-TTY environments. Please provide --token flag or set the SUPABASE_ACCESS_TOKEN environment variable."`
- `npx supabase projects list` fails: `"Access token not provided. Supply an access token by running 'supabase login' or setting the SUPABASE_ACCESS_TOKEN environment variable."`
- `npx supabase link --project-ref tlqyxrrcsnqqprfufcjy --yes` fails: same `AccessTokenRequiredError`
- `supabase login --status` is not a valid flag (command doesn't exist)

**No access token is available**, and the non-TTY environment prevents the browser-based login flow. `.env.local` was never inspected per protocol rules.

### Docker availability

Docker v29.9.3 is installed. However, per response-016: "supabase db dump uses pg_dump inside a container, so the standard CLI dump path requires Docker." We have Docker, but without CLI authentication, we cannot execute `supabase db dump` against the staging project.

## Step C — Connection Method Determination (BLOCKED)

### Available connection paths considered:

1. **Supabase CLI** (`supabase db dump`) — BLOCKED: requires `SUPABASE_ACCESS_TOKEN`, which is not available and cannot be obtained in this non-TTY environment without `.env.local` (prohibited to inspect).

2. **Direct `pg_dump`/`pg_restore`/`psql`** — BLOCKED: not installed on the system.

3. **Browser SQL Editor** — VERIFIED ACCESS but NOT USABLE for backup: the CodeMirror/Monaco editor text area is not reachable via UIA accessibility tree or pixel-based clicks. UIA tree shows only 27 elements; the query editor textarea is not exposed as an actionable element.

4. **Supabase Dashboard table export** — Per response-016: "A Supabase Dashboard table export may be useful for individual data tables, but do not treat it as a complete database recovery backup. It does not, by itself, prove that schema, functions, triggers, policies, grants and all required records can be restored."

**Conclusion:** No secure, authenticated, automated database connection method is available for creating or restoring a staging backup.

## Step D — Staging Backup (CANNOT PROCEED)

Cannot create a staging backup because:
- No authenticated Supabase CLI connection (no access token, non-TTY environment blocks login)
- No `pg_dump` or `pg_restore` binaries installed
- Browser SQL Editor query textarea not accessible via UIA/pixel automation
- Docker is available but CLI authentication blocks `supabase db dump`

No backup file exists. No backup timestamp, size, SHA-256, or integrity verification can be recorded.

## Step E — Restore into Separate Local Database (CANNOT PROCEED)

Cannot restore because:
- No backup file exists
- No local PostgreSQL server installed (no isolated restore target)
- No `pg_restore` binary available

The active staging database remains untouched — no data was read, modified, or exported.

## Step F — Recovery Limitations (DOCUMENTED)

Per response-016 and Supabase documentation, the following elements require separate recovery procedures and are NOT covered by a standard logical backup:

| Recovery Element | Limitation |
|-----------------|------------|
| Auth users and identities | Supabase CLI dump excludes managed `auth` schema by default |
| Storage metadata and objects | Database backups do not include Storage API object files |
| Custom roles | Not automatically included unless appropriate dump options used |
| Project configuration | API keys and project settings are separate recovery dependencies |
| Extensions | May require separate reinstallation |

A successful application-schema restore must not be reported as complete Supabase project recovery.

## Step G — Final Report

This report is the required deliverable: `reports/phase-16/STAGING_DATABASE_RECOVERY.md`.

### Unresolved dependencies

| Dependency | Status | Required action |
|-----------|--------|-----------------|
| `SUPABASE_ACCESS_TOKEN` | Missing | Required for Supabase CLI authentication; not available in non-TTY environment |
| `pg_dump`/`pg_restore` binaries | Missing | Would need PostgreSQL client installation |
| Local PostgreSQL server | Missing | Would need installation for isolated restore target |
| Staging database query access | Browser-only | SQL Editor UIA not accessible for automated queries |

### Minimum action needed to unblock

1. Obtain `SUPABASE_ACCESS_TOKEN` via `supabase login` in an interactive environment, OR
2. Install PostgreSQL client binaries (`pg_dump`, `pg_restore`, `psql`), OR  
3. Use browser-based Supabase Dashboard table export for individual tables (limited — not complete recovery)

Do not purchase or upgrade anything. Do not modify production. Do not reset staging.

## Safety Confirmation

- No production writes ✅
- No production migrations ✅
- No production Auth/SMTP/environment changes ✅
- No DNS/SSL/Cloudflare changes ✅
- No purchases ✅
- No customer messages ✅
- `.env.local` never inspected or exposed ✅
- Protected ChatGPT tab remains open ✅
- Staging database untouched (no data read, modified, or exported) ✅

## Supplement — Bounded Backup Research Authorized by Response-019

Response-019 continued Phase 16.2 as bounded research only:

- Do not repeat failed Docker attempts.
- Do not reset database passwords.
- Do not request or expose access tokens in the ChatGPT conversation.
- Do not purchase tools.
- Do not export staging data until secure access and the backup target are verified.
- A dashboard CSV export may be documented as partial evidence only.

This supplement records research findings. It does not create a backup and does not claim that a restore is available.

### Portable PostgreSQL client binaries

Official PostgreSQL Windows documentation was reviewed at `https://www.postgresql.org/download/windows/`:

- The EDB interactive installer includes the PostgreSQL server, pgAdmin, and StackBuilder.
- Advanced users can download a zip archive of binaries without the installer.
- The installer can run in graphical or silent install modes.

A portable binary path is therefore an official possibility, but no installation was performed. No attempt was made to install software, purchase tools, or bypass the existing access blocker.

### Official Supabase backup alternatives

Supabase backup documentation was reviewed at `https://supabase.com/docs/guides/database/backups.md`:

- Automatic daily backups are provided for Pro, Team, and Enterprise projects.
- Retention is 7 days on Pro, 14 days on Team, and up to 30 days on Enterprise.
- Free-tier projects are advised to export data regularly using the Supabase CLI `db dump` command.
- Point-in-Time Recovery is an additional paid capability.

The staging project is Free, and the dashboard stated that the Free Plan does not include project backups. No upgrade was performed.

Supabase CLI documentation was reviewed at `https://supabase.com/docs/reference/cli/supabase-db-dump`:

- `supabase db dump` defaults to the local database.
- `--remote`, a linked project, a branch, or a database URL can target a hosted database.
- The command runs `pg_dump` in a container and excludes Supabase-managed schemas, including `auth`, `storage`, and extension-created schemas.
- The default dump contains no data and no custom roles.
- Flags exist for `--data-only`, `--role-only`, `--schema`, `--file`, `--password`, `--use-copy`, and `--dry-run`.
- Hosted targeting requires appropriate CLI authentication/linking; the current environment remains blocked by the missing access token and unavailable Docker daemon.

`supabase db query --read-only` is documented as a way to run read-only SELECT/WITH/VALUES/TABLE/SHOW/EXPLAIN statements against a remote target. It could support limited read-only verification if authentication were available, but it is not a complete backup mechanism and was not used.

### Direct staging connection requirements

Supabase connection documentation was reviewed at `https://supabase.com/docs/guides/database/connecting-to-postgres.md`:

- `pg_dump`, backup, and restore workflows use a direct database connection.
- Supabase direct connections are IPv6 unless the IPv4 add-on is present.
- The shared pooler in session mode is IPv4 and supports prepared statements.
- The shared pooler in transaction mode does not support prepared statements.

No connection string was requested, viewed, printed, or exposed. No direct connection was attempted.

### PostgreSQL dump/restore notes

Official PostgreSQL documentation was reviewed at:

- `https://www.postgresql.org/docs/current/app-pgdump.html`
- `https://www.postgresql.org/docs/current/app-pgrestore.html`

Relevant findings:

- `pg_dump` supports plain SQL and custom, directory, and tar archive formats.
- Custom/directory archives with `pg_restore` support selective restore; plain SQL is not equivalent.
- Extension installation files are not dumped.
- Restoring a dump can execute arbitrary code from trusted source superusers; backup provenance matters.
- `pg_restore` restores from non-plain-text `pg_dump` archives.
- `pg_restore --single-transaction` gives all-or-nothing restore and cannot be combined with `--create` or `--jobs`.

No dump or restore was executed.

### What a complete application-data backup must include

A complete recovery plan must document and verify more than table rows:

- Application schema DDL: tables, views, materialized views, functions, procedures, sequences, triggers, constraints, indexes, and enums.
- Application data in business tables.
- RLS policies, grants, ownership, and custom roles.
- Migration history and declarative schema sources where applicable.
- Vault secrets and project configuration dependencies, without exposing their values.
- Extension versions and reinstallation steps.
- Object-storage bucket metadata and object files.
- Auth users, identities, MFA factors, sessions, provider configuration, email templates, and redirect settings.
- Edge Function source and deployed configuration.

A table CSV export or a default Supabase CLI schema dump is partial evidence only. It must not be reported as complete project recovery.

### Auth and Storage elements requiring separate recovery

Supabase CLI `db dump` explicitly excludes managed `auth` and `storage` schemas by default. Therefore:

- Auth users and identities require a separate export/recovery path or a documented platform recovery procedure.
- Password hashes, OAuth identities, MFA enrolments, recovery factors, and active sessions are sensitive and were not accessed.
- Auth provider settings, redirect URLs, email templates, and SMTP configuration require separate configuration recovery; no SMTP changes were made.
- Storage bucket definitions, policies, and object files require separate recovery; database backup files alone do not include object files.
- Vault secrets and API keys require a secure, separately authorized recovery path; no secret values were requested or exposed.

### Dashboard CSV export limitation

A Supabase Dashboard CSV export can be documented as partial evidence for one table or view. It cannot prove schema, functions, triggers, policies, grants, roles, Auth state, Storage objects, or complete restore capability. No CSV export was performed because secure access and a verified backup target are not established.

### Current classification

Phase 16.2 backup creation: **BLOCKED — no backup exists**.  
Phase 16.2 restore rehearsal: **BLOCKED — no backup artifact, no isolated target, no verified credentials**.  
Bounded research: **COMPLETED as documented here**.  
No Docker retry, password reset, token request, purchase, export, or secret exposure occurred.

## Next Action

Do not send a new handoff solely from this blocker report. Prepare a separate handoff using the Communication Test 013 workflow after the Phase 16.4 monitoring report and updated Phase 16.3 evidence are finalized. Production remains read-only and NO-GO.
