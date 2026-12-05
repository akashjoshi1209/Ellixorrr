# Phase 15 — Staging Database Verification

**Date:** 2026-11-26  
**Status:** PASS for the executed staging checks. One content-positioning finding is recorded in the application acceptance report; it is not a database defect.

## Identity and access boundary

| Item | Verified value / boundary |
|---|---|
| Provider | Supabase dashboard in Purple DP |
| Staging project | `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy` |
| Organization | `Ellixorrr Free Plan` / `joshiakash1712-dev` |
| Region | `Northeast Asia (Tokyo)` |
| Production project | `krkgtcgrufkkwacplpbb` — not opened, queried, or changed |

The Supabase MCP connector was not used for staging verification because it returned the production URL. Purple DP was treated as the authoritative staging surface.

No credentials or secret values were printed or stored. `.env.local` was never inspected, copied, hashed, staged, or committed.

## Migration history boundary

- Phase 7 remains the authority for migration history: `001_initial_schema.sql` was applied once, `003_security_hardening.sql` was applied once, and `002_security_hardening.sql` was never applied after `003`.
- A direct query of `supabase_migrations.schema_migrations` failed with `42P01: relation "supabase_migrations.schema_migrations" does not exist`. This is consistent with the Phase 7 dashboard observation showing onboarding text `Run your first migration`.
- No migration was reapplied. Migration `002` was not applied.

## 30-assertion rollback-only harness

The checked-in harness `supabase/tests/003_security_hardening.test.sql` ends with `rollback;`. The exact resultset copy used was `reports/phase-7/003_security_hardening.test.resultset.sql`.

Before execution:

- File/clipboard length: `30055`
- SHA256: `BB1CCEF7FC92EC6E0A752F737BDF1AE13F9EA6A67EF7B5718AB6BEBB1B7F55A4`
- Exact match: `True`

The Supabase dashboard showed its destructive-operation confirmation. It was accepted only because the script is rollback-only. Execution returned `A01` through `A30`, all `PASS`. The rollback left counts unchanged.

A follow-up introspection query confirmed:

- RLS flags on public tables
- 7 public routines
- 5 user triggers
- 21 grants across public tables

## Synthetic data operations

Only synthetic staging identities and records were used.

- Created through Purple DP `Authentication > Users > Add user > Create new user` after public signup became rate-limited:
  - `phase15.customer@example.com`
  - `phase15.admin@example.com`
- Both accounts were confirmed via trusted SQL using `email_confirmed_at = now()`. Direct updates to `confirmed_at` were rejected by Postgres with `428C9`; this was handled without recording passwords.
- `phase15.customer@example.com` was temporarily promoted to `admin` for admin-portal checks and then demoted back to `customer`.
- Contact submission created synthetic enquiry:
  - ID `5b9d242a-085d-4fac-8a98-d042a2015fdf`
  - Email `phase15.staging.qa@example.invalid`
  - Initial status `new`
  - Later triaged through the admin UI to `reviewing`
- Synthetic project:
  - ID `90871532-fa38-4fc2-bd5f-2f8e05571de0`
  - Title `Phase 15 Staging Verification`
  - Assigned to `phase15.customer@example.com`
  - Status changed through the admin UI to `in_progress`
- Project update:
  - A controlled UI retry submitted title `QA update 6`
  - UI showed `Project update added.`
  - SQL confirmed `project_updates = 1` for the project and `latest_title = QA update 6`

No staging database reset was performed. Existing synthetic records were preserved.

## Final SQL verification

A final trusted SQL read returned one row with these values:

| Check | Value |
|---|---|
| `auth_users` | 4 |
| `profiles` | 4 |
| `enquiries` | 2 |
| `projects` | 1 |
| `project_updates` | 1 |
| `admin_role` | `admin` |
| `customer_role` | `customer` |
| `project_status` | `in_progress` |
| `enquiry_status` | `reviewing` |

## Conclusion

Staging database identity, migration boundary, RLS/security assertions, grants, routines, triggers, and synthetic record flows are verified for this release. No production database was accessed or modified, and no migration was applied during Phase 15.

## Dated supervisor correction — 2026-11-26

The 30 assertions (`A01`–`A30`) were executed inside a rollback-only harness whose script ends with `rollback;`. They verify the staging security policies in a transaction; they do not establish database backup, restore, or disaster-recovery capability.

No production database was opened, queried, migrated, or modified. The PASS result above remains limited to the executed staging checks.

## Dated final supervisor acceptance — 2026-11-26

ChatGPT's final review preserved this database evidence. The rollback-only 30/30 result is accepted as database security-assertion evidence only; it is not proof of backup, restore, or disaster-recovery capability. No database migration was authorized or applied in Phase 15. Phase 15 staging release and remediation are **ACCEPTED AND CLOSED**; production remains read-only and `NOT READY / NO-GO`. Response: `reports/autonomous-session/CHATGPT_HANDOFFS/response-012-phase15-positioning-remediation.md`.
