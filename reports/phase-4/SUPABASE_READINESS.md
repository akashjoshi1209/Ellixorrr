# Ellixorrr Phase 4 — Supabase Readiness

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Release basis:** `master` at `1c8ebf2`; Phase 1–4 work, including this document, remains uncommitted.  
**Status vocabulary (only these values are assigned below):** Verified locally; Verified in staging; Verified in production; Requires authorization; Requires credentials; Blocked; Not applicable.

This document records **source and repository evidence only**. No Supabase project was contacted, no migration was applied, no SQL was executed against a live database, and no live data or configuration was read or changed. `.env.local` was not inspected or printed. No credential, project reference, connection string, or secret value appears here. No item is assigned `Verified in staging` or `Verified in production`; those statuses require independent staging/production evidence that does not exist for this repository.

---

## 1. Posture summary

| Area | Finding | Status |
| --- | --- | --- |
| Migration files and their contents | Three SQL files plus one rollback-only test file exist and were read in full. | Verified locally |
| Authoritative migration | `003_security_hardening.sql` is the current, self-contained hardening migration. | Verified locally |
| Live Supabase project identity | No project is identified by the repository; live identity is unknown. | Requires credentials |
| Applied migration history | Unknown; must be inspected in the target project before any action. | Requires authorization |
| Live RLS, policies, grants, triggers, functions, ownership | Unknown; read-only verification is specified in section 4 but was not run. | Requires authorization |
| Live data shapes and types | Unknown; checklist in section 5 was not executed. | Requires credentials |
| Rollback-only SQL test suite | Structure and 30-assertion expectation verified in source; **not executed**. | Requires authorization |
| Live migration result claims | None are made in this document. | Not applicable |

---

## 2. Migration inventory and classification

| File | Classification | Role in rollout | Status |
| --- | --- | --- | --- |
| `supabase/migrations/001_initial_schema.sql` | Baseline schema. Creates `pgcrypto` extension, four `public` tables, indexes, `set_updated_at()`, `protect_profile_role()`, `handle_new_user()`, enables RLS, and creates the initial policies. | Baseline to be present before `003`. Whether it is already applied live is unknown. | Verified locally |
| `supabase/migrations/002_security_hardening.sql` | **Historical** hardening pass. Pins `search_path` on `protect_profile_role()` and `handle_new_user()` only; addresses neither profile-INSERT escalation nor the unconstrained enquiry policy. | **Superseded by `003`. Must not be applied after `003`.** It adds no policies and is not required for a fresh rollout that applies `003`. | Verified locally |
| `supabase/migrations/003_security_hardening.sql` | **Authoritative**, self-contained, idempotent, transactional forward migration. Supersedes `002`; safe whether or not `002` ever ran. | Apply **in full, as one transaction**, by the owner of the `public` tables (stock Supabase: `postgres`). No fragments, no manual partial application. | Verified locally |
| `supabase/tests/003_security_hardening.test.sql` | Rollback-only RLS/security test suite. Simulates `anon` and `authenticated` roles with fixture identities; expects **30 PASS** assertions after `003`. | Run before `003` to capture the vulnerable baseline, then again after `003`. It changes no state (`BEGIN … ROLLBACK`). | Verified locally |

### 2.1 What `003` changes, precisely

- **C1 — `search_path` pinned** on six functions: `set_updated_at`, `handle_new_user`, `protect_profile_role`, `protect_enquiry_insert`, `has_trusted_provisioning_context`, `is_admin` (all to `public, pg_temp`).
- **N1 — profile INSERT escalation closed.** `Authenticated users can insert their own profile` now requires `auth.uid() = id` **and** `role = 'customer'`. `anon` has no profile INSERT policy.
- **N8 — public enquiry INSERT constrained** to `status = 'new'`, `customer_id is null or (auth.uid() is not null and customer_id = auth.uid())`, and `created_at = now()`.
- **R1 — recursive admin policies replaced.** The two self-referencing `public.profiles` admin policies now call `public.is_admin()` (SECURITY DEFINER, `EXECUTE` revoked from `PUBLIC`, granted to `authenticated`).
- **Triggers added:** `profiles_role_protection_insert` on `public.profiles` and `enquiries_protect_insert` on `public.enquiries`. The existing `profiles_role_protection` (UPDATE OF role) and `on_auth_user_created` triggers are preserved via `CREATE OR REPLACE` (function OIDs retained).
- **Trusted provisioning context:** `public.has_trusted_provisioning_context()` recognises `service_role` and no-JWT table-owner sessions (SQL Editor, `supabase db push`, psql), permitting first-admin provisioning. Application code has no role-assignment path.
- **Invariants:** no table, column, constraint, or index is altered, dropped, or truncated. Every statement is idempotent; the whole file is one transaction, so a failure rolls back completely.
- **Rollback:** documented in `003` lines 599–705. Note that restoring the original trigger would again block admin promotion from the SQL Editor; the file recommends rolling back only the policy sections if manual promotion is still needed.

**Critical sequencing rule:** if `002` was applied historically, leave it applied — do **not** re-apply it after `003`. `003` supersedes it and is safe with or without it.

---

## 3. Exact safe sequence for an authorized operator

All steps below require a named human operator with the appropriate Supabase project access. Nothing in this section was performed for this document.

| # | Operator action | Acceptance condition | Status |
| --- | --- | --- | --- |
| 1 | Identify the intended Supabase project from the deployment environment and confirm the target environment (staging vs production) without exposing values. | Project and environment recorded by the operator; no value copied into this report. | Requires credentials |
| 2 | Inspect applied migration history in that project (Dashboard → migrations, or `supabase_migrations.schema_migrations`). | The operator knows whether `001`, `002`, and/or `003` are already recorded. Do not infer from repository files. | Requires authorization |
| 3 | Run `supabase/tests/003_security_hardening.test.sql` **before** applying `003`, using the SQL Editor "Run" or `psql` with `ON_ERROR_STOP=0`. | Baseline failures recorded. Expected pre-`003` signals: `A03` succeeds (escalation), `A13` fails (original trigger blocks first-admin promotion), `A26` succeeds (policy is `with check (true)`), and `A09` may fail with "infinite recursion detected in policy for relation profiles"; `A05` may also fail. | Requires authorization |
| 4 | Apply `supabase/migrations/003_security_hardening.sql` **in full, once, as one transaction**, as the table owner (`postgres` in a stock project). Do not apply `002` after `003`. | Transaction commits; no partial/manual fragments. Owner confirmed by query 7.5. | Requires authorization |
| 5 | Rerun `supabase/tests/003_security_hardening.test.sql`. | **All 30 assertions report PASS** (A01–A30). Any FAIL is a stop condition: investigate before proceeding. | Requires authorization |
| 6 | Run the read-only verification queries 7.1–7.7 from `003` (section 4 below). | Each query matches its expected result; no state is changed. | Requires authorization |
| 7 | Run the supplementary read-only grants/ownership checks in section 4.1. | Only `anon`, `authenticated`, and the owner hold the intended privileges; no unexpected role has write grants. | Requires authorization |
| 8 | Verify real table shapes, types, defaults, constraints, and indexes per section 5. | All declared shapes match; no extra role value beyond `customer`/`admin`. | Requires credentials |
| 9 | Record the operator, timestamp, project identifier (not secrets), and observed outputs in the launch record. | Evidence attached externally; no live result is back-filled into this document. | Requires authorization |

**Stop conditions:** an unexpected FAIL in step 5, any additional permissive INSERT policy found in 7.4, `relforcerowsecurity = true` or an unexpected owner in 7.5, or a missing `now()` default in 7.6. In each case, halt and resolve before declaring the database ready.

---

## 4. Read-only verification queries from `003`

These are reproduced verbatim from `003_security_hardening.sql` §7 (lines 523–595). Every statement is informational and changes nothing. Run them after step 4 commits.

```sql
-- 7.1 search_path is pinned on every function this migration touches.
--     Expect proconfig = {search_path=public, pg_temp} for all six.
select proname, proconfig
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'set_updated_at', 'handle_new_user', 'protect_profile_role',
    'protect_enquiry_insert', 'has_trusted_provisioning_context',
    'is_admin'
  )
order by 1;

-- 7.2 Trigger coverage.
--     Expect on public.profiles: profiles_updated_at (UPDATE),
--     profiles_role_protection (UPDATE OF role),
--     profiles_role_protection_insert (INSERT).
--     Expect on public.enquiries: enquiries_protect_insert (INSERT).
select tgrelid::regclass as table_name, tgname, pg_get_triggerdef(oid)
from pg_trigger
where tgrelid in ('public.profiles'::regclass, 'public.enquiries'::regclass)
  and not tgisinternal
order by 1, 2;

-- 7.3 The WITH CHECK clauses of the two INSERT policies.
select polrelid::regclass as table_name, policyname,
       pg_get_expr(polwithcheck, polrelid) as with_check
from pg_policy
where polrelid in ('public.profiles'::regclass, 'public.enquiries'::regclass)
  and polcmd = 'i'
order by 1, 2;

-- 7.4 FULL POLICY INVENTORY for public.profiles and public.enquiries.
--     THIS IS THE CHECK FOR REQUIREMENT "no additional permissive policy".
--     Expected after this migration:
--       profiles  : 5 policies - 2 select, 1 insert, 2 update.
--                   The 2 admin policies must use public.is_admin().
--       enquiries : 5 policies - 1 insert, 2 select, 1 update, 1 delete.
--                   The insert policy must carry the three conditions.
--     If any ADDITIONAL insert policy appears on either table, drop it -
--     a second permissive insert policy defeats the new restrictions.
select polrelid::regclass as table_name, polcmd, polroles::regrole[] as roles,
       policyname, pg_get_expr(polqual, polrelid) as using_expr,
       pg_get_expr(polwithcheck, polrelid) as with_check
from pg_policy
where polrelid in ('public.profiles'::regclass, 'public.enquiries'::regclass)
order by 1, 4;

-- 7.5 CONFIRM the tables are NOT FORCE ROW LEVEL SECURITY, and that the
--     migration role owns them. public.is_admin() and the SECURITY DEFINER
--     trigger reads of public.profiles only bypass RLS if the owner is
--     exempt. Expect relforcerowsecurity = false and owner = the role you
--     applied the migration as.
select relname, relforcerowsecurity, relrowsecurity,
       pg_get_userbyid(relowner) as owner
from pg_class
where relname in ('profiles','enquiries')
  and relnamespace = 'public'::regnamespace;

-- 7.6 CONFIRM the live created_at defaults are now(), which the new
--     enquiry policy assumes. Expect now() for both tables.
select table_name, column_name, column_default
from information_schema.columns
where table_schema = 'public'
  and table_name in ('enquiries','profiles')
  and column_name = 'created_at';

-- 7.7 CONFIRM the admin policies no longer reference public.profiles
--     directly. Expect the two admin policies on profiles to show
--     public.is_admin() and no `select ... from public.profiles` subquery.
select policyname, pg_get_expr(polqual, polrelid) as using_expr
from pg_policy
where polrelid = 'public.profiles'::regclass and polcmd in ('r','w')
order by 1;
```

### 4.1 Supplementary read-only grants/role checks

These queries are not part of `003`; they are included to satisfy the grants portion of the verification sequence. They are read-only.

```sql
-- Table-level grants: confirm no unexpected role has INSERT/UPDATE/DELETE.
select table_name, grantee,
       string_agg(privilege_type, ', ' order by privilege_type) as privileges
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('profiles','projects','project_updates','enquiries')
group by table_name, grantee
order by table_name, grantee;

-- Function inventory: confirm SECURITY DEFINER flags and pinned proconfig.
select p.proname, p.prosecdef, p.proconfig,
       pg_get_function_identity_arguments(p.oid) as arguments
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'set_updated_at', 'handle_new_user', 'protect_profile_role',
    'protect_enquiry_insert', 'has_trusted_provisioning_context', 'is_admin'
  )
order by 1;

-- Role inventory: exactly customer and admin are valid profile role values.
select conname, pg_get_constraintdef(oid) as definition
from pg_constraint
where conrelid = 'public.profiles'::regclass
  and contype = 'c';
```

Expected role constraint: `role IN ('customer', 'admin')`. No third role exists in source or migration.

---

## 5. Real data shape and type verification

Run read-only against the target project after `003` is applied. All entries are **Requires credentials** until an operator observes them.

| Object | Expected shape from `001` / `003` | Status |
| --- | --- | --- |
| `public.profiles` | `id uuid` PK → `auth.users(id)` ON DELETE CASCADE; `full_name text`, `email text`, `phone text`, `avatar_url text`; `role text NOT NULL DEFAULT 'customer'` with `CHECK (role in ('customer','admin'))`; `created_at` and `updated_at timestamptz NOT NULL DEFAULT now()`. | Requires credentials |
| `public.projects` | `id uuid` PK DEFAULT `gen_random_uuid()`; `customer_id uuid NOT NULL` → `profiles(id)` CASCADE; `project_name text NOT NULL`; `service_type text` in `'Websites','Applications','Automations','Custom Solutions'`; `description text`; `status text DEFAULT 'enquiry'` in `'enquiry','planning','in_progress','review','completed','on_hold'`; `start_date date`, `expected_completion_date date`; timestamps. | Requires credentials |
| `public.project_updates` | `id uuid` PK; `project_id uuid NOT NULL` → `projects(id)` CASCADE; `author_id uuid NOT NULL` → `profiles(id)` CASCADE; `title text NOT NULL`; `description text`; `created_at timestamptz DEFAULT now()`. | Requires credentials |
| `public.enquiries` | `id uuid` PK; `customer_id uuid NULL` → `profiles(id)` ON DELETE SET NULL; `name`, `email`, `service_type`, `project_description` NOT NULL; `phone`, `business_name` nullable; `status text DEFAULT 'new'` in `'new','reviewing','contacted','converted','closed'`; `created_at timestamptz DEFAULT now()`. | Requires credentials |
| Indexes | `idx_profiles_role`, `idx_projects_customer_id`, `idx_projects_status`, `idx_project_updates_project_id`, `idx_project_updates_author_id`, `idx_enquiries_customer_id`, `idx_enquiries_status`. | Requires credentials |
| RLS | Enabled on all four tables; `relforcerowsecurity = false` on `profiles`/`enquiries` (query 7.5). | Requires authorization |
| Policy counts | `profiles`: 5 (2 select, 1 insert, 2 update). `enquiries`: 5 (1 insert, 2 select, 1 update, 1 delete). `projects` and `project_updates` retain the `001` admin/customer policies. | Requires authorization |
| Triggers | `profiles_updated_at`, `profiles_role_protection`, `profiles_role_protection_insert`, `on_auth_user_created`, `enquiries_protect_insert` present with expected definitions (query 7.2). | Requires authorization |
| Functions | Six functions listed in 7.1 present, pinned, with expected `SECURITY DEFINER` flags; `is_admin()` executable by `authenticated`, not `PUBLIC`. | Requires authorization |
| Grants | No unexpected write grants to `anon`/`authenticated`; service-role key unused in `src/`. | Requires authorization |

---

## 6. Boundaries and non-claims

- **No live result claims.** Nothing here states that any migration is applied, that RLS is enforced, that the test suite passes live, or that a project is reachable.
- **No credential exposure.** Only `.env.example` variable names and empty placeholders were read; no value was inspected, printed, or reproduced.
- **No external changes.** No migration, grant, policy, role, project setting, or data was created or modified.
- **Not applicable:** verifying staging or production migration outcomes from this repository, because no staging/production evidence is available.
- **Handoff:** all rows marked `Requires authorization` or `Requires credentials` remain open until an authorized operator executes section 3 and attaches their own evidence to the launch record.
