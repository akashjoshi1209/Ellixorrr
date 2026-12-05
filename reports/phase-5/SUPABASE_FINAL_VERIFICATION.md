# Ellixorrr Phase 5 — Supabase Final Verification

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Release basis:** `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`.  
**Evidence boundary:** read-only inspection of SQL files and local tooling availability. No Supabase project was contacted; no SQL was executed against a database; no migration was applied; no live row, policy, grant, or configuration was read or changed. `.env.local` was never inspected or printed and no project reference, key, or connection string appears here.  
**Status vocabulary (the only values assigned in Status columns):** Verified locally; Verified in staging; Verified in production; Requires authorization; Requires credentials; Blocked; Not applicable.

## 1. Posture summary

| Area | Finding | Status |
| --- | --- | --- |
| Migration files | Three SQL files plus one rollback-only test file exist with stable local checksums. | Verified locally |
| Baseline schema | `001_initial_schema.sql` defines `profiles`, `projects`, `project_updates`, `enquiries` with role/status constraints and four triggers. | Verified locally |
| Authoritative hardening | `003_security_hardening.sql` is a single `begin;`…`commit;` transaction (lines 41 and 597), 705 lines, 10 `create policy` and 8 `drop policy` statements, 2 `force row level security`, 1 `grant`, 1 `revoke`, 14 `search_path` references, 2 triggers, 9 function definitions. | Verified locally |
| Historical migration | `002_security_hardening.sql` (89 lines) is superseded; it must not be applied after `003`. | Verified locally |
| Test suite | `supabase/tests/003_security_hardening.test.sql` (683 lines) is rollback-only and declares 30 PASS assertions. | Verified locally |
| Local database execution | No `supabase`, `psql`, `postgres`, or `pg_ctl` binary; no `supabase/config.toml`; Docker Desktop failed to start. No local database dry run is possible. | Blocked |
| Live project identity/history | No authorized project identity or applied-migration history. | Requires credentials |
| Live RLS/grants/triggers | Not observed; no policy, grant, trigger, `relforcerowsecurity`, or function-ownership verification. | Requires credentials |
| Migration application | Not performed and not authorized. | Requires authorization |

## 2. File checksums

| File | SHA-256 | Status |
| --- | --- | --- |
| `supabase/migrations/001_initial_schema.sql` | `5023F3304AC05C00969848BC62FDDC76EF6728B2B8BAF00D52A231E5D8E92A9A` | Verified locally |
| `supabase/migrations/002_security_hardening.sql` | `15E7DE8100C091B446E08520316A24EC095B4B1BAA6996D42AD1BE62F20286B5` | Verified locally |
| `supabase/migrations/003_security_hardening.sql` | `F6C21C9990B2077A08DC2BAD80DD0ED80D06F393F2EB6BA3A1A05F281D11FAD0` | Verified locally |
| `supabase/tests/003_security_hardening.test.sql` | `D9A91CA9EBEEF7E5779F59379793ACE1653EE0B4224E710D12CADF658D228868` | Verified locally |

## 3. Authoritative order and rollback caution

| Rule | Basis | Status |
| --- | --- | --- |
| `001` is the baseline: four tables, role check `in ('customer','admin')`, enquiry status `new|reviewing|contacted|converted|closed`, project status `enquiry|planning|in_progress|review|completed|on_hold`, and the `handle_new_user` / role-protection / timestamp triggers. | Source inspection of `001_initial_schema.sql`. | Verified locally |
| `002` is historical and superseded by `003`; do not apply it after `003`. | Source inspection; `003` header documents the replacement. | Verified locally |
| `003` is authoritative hardening and is transactional; apply in full or not at all. | `begin;` at line 41, `commit;` at line 597. | Verified locally |
| `supabase/README.md` says to apply files in filename order and is stale; do not use it as the final runbook. | Direct file comparison. | Verified locally |
| The SQL test file rolls back all of its own changes; it is a verification suite, not a migration. | Header and `ROLLBACK` structure in the test file. | Verified locally |
| `003`'s documented policy/trigger rollback would restore weaker protection and must not be executed casually. | `ROLLBACK GUIDANCE` section in `003_security_hardening.sql`. | Verified locally |

## 4. What the 30-assertion suite checks (source level)

The suite exercises rejection and acceptance paths under `pg_temp` helper functions, using `SET LOCAL ROLE` so RLS policies are actually evaluated. It covers profile self-insert, role protection, admin read/update policies, public enquiry insert, owner-scoped project visibility, and rejection of invalid status/role values. Every assertion emits `PASS` or `FAIL` via `raise notice`; the transaction ends in `ROLLBACK`.

| Claim | Status |
| --- | --- |
| Suite text contains exactly 30 `PASS` assertion call sites. | Verified locally |
| Suite is rollback-only and leaves no persistent rows or policies. | Verified locally |
| Suite has been executed against any real or local Postgres instance. | Blocked |

## 5. Local tooling availability

| Tool / condition | Result | Status |
| --- | --- | --- |
| `supabase` CLI | Not found on `PATH`. | Verified locally |
| `psql` / `postgres` / `pg_ctl` | Not found on `PATH`. | Verified locally |
| `supabase/config.toml` | Absent. | Verified locally |
| Embedded/local Postgres server | Absent. | Verified locally |
| Docker Desktop | Failed: `Docker Desktop is unable to start`; Docker API endpoint `npipe:////./pipe/dockerDesktopLinuxEngine` unavailable. | Blocked |

No local database dry run may be claimed. The synthetic lifecycle test in `tests/first-customer-lifecycle.test.ts` uses an in-memory Supabase-shaped fake and is explicitly not an RLS or persistence test.

## 6. Live checks still required from an authorized operator

These are the exact checks that close this section. None has been executed in Phase 5.

| Check | Required evidence | Status |
| --- | --- | --- |
| Project identity | Authorized confirmation of the intended Supabase project and environment (staging vs production). | Requires credentials |
| Applied history | Read-only migration history compatible with `001` + `003` and no later conflicting `002` application. | Requires credentials |
| RLS enablement and force | `pg_class.relrowsecurity` and `relforcerowsecurity` for all four tables. | Requires credentials |
| Policies | Exact policy set from `003` present; no stale permissive `$001`/`002` policies. | Requires credentials |
| Grants/revokes | Intended grants present and excess grants removed. | Requires credentials |
| Triggers/functions | `handle_new_user`, role protection, timestamp triggers, function ownership, and pinned `search_path`. | Requires credentials |
| Role constraint | `profiles.role` still constrained to exactly `customer` and `admin`. | Requires credentials |
| Assertion suite | All 30 assertions report `PASS` under an isolated transaction that rolls back. | Requires credentials |
| Backup/restore | Backup scope, retention, restore owner, and one successful restore rehearsal. | Requires authorization |
| Staging execution | Same suite and lifecycle drill completed in staging before production. | Requires authorization |

## 7. Verification determination

Supabase readiness is **source-verified only**. Migration contents, ordering, and the rollback-only test suite are locally verified; no database, local or live, has been exercised. No staging or production status is claimed. The next permitted step is an authorized operator running the read-only checks above in an isolated staging project, followed by the full `003` migration only if compatibility is confirmed. No such step was taken here.
