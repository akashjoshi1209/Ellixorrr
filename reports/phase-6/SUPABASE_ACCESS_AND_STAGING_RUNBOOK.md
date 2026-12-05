# Ellixorrr Phase 6 — Supabase Access and Staging Runbook (prepared, not executed)

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Release basis:** `master` at `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`; all Phase 1–6 work remains uncommitted.  
**Document type:** owner-operated Supabase access, migration, verification, cleanup, and handoff procedure. **No step in this runbook was executed by this audit lane.**  
**Evidence boundary:** repository reads and local read-only commands only. No Supabase project was contacted; no SQL was executed; no migration was applied; no local or live database row, policy, grant, trigger, function, or configuration was read or changed. No staging service was created or verified. `.env.local` was never inspected, printed, copied, or referenced by value. No credential, key, token, project reference, service ID, owner name, analytics ID, or live data appears here. No email, DNS, SSL, deployment, account creation, indexing request, or external message was performed.

**Status values used in every Status column below (and only these values):** `Verified`, `Partially verified`, `Unverified`, `Requires credentials`, `Requires authorization`, `Blocked`.

`Verified` means a repository/local read-only fact was observed. It never means staging-verified or production-verified.

---

## 0. Definitive current statement

| Statement | Value | Status |
| --- | --- | --- |
| Supabase project contacted | **None.** | Blocked |
| Staging Supabase project identified | **None.** Placeholder `<STAGING_SUPABASE_PROJECT_REF>` is used; no value was invented. | Blocked |
| Staging origin identified | **None.** Placeholder `<STAGING_ORIGIN>` is used; no value was invented. | Blocked |
| SQL executed by this lane | **None.** | Verified |
| Migration applied by this lane | **None.** | Verified |
| `.env.local` inspected or printed | **No.** | Verified |
| Service-role key used or exposed | **None.** It is declared in `.env.example` and unused in `src/`. | Verified |
| 30-assertion suite executed | **No.** No assertion is claimed to have passed. | Unverified |
| Local database dry run | Not possible with the discovered tooling; see §2. | Blocked |
| Production project read or changed | **Neither.** | Requires authorization |

---

## 1. Source-verified Supabase facts

| Item | Exact evidence | Count / value | Status |
| --- | --- | --- | --- |
| Baseline migration | `supabase/migrations/001_initial_schema.sql` | 405 lines; SHA-256 `5023F3304AC05C00969848BC62FDDC76EF6728B2B8BAF00D52A231E5D8E92A9A` | Verified |
| Historical migration | `supabase/migrations/002_security_hardening.sql` | 89 lines; SHA-256 `15E7DE8100C091B446E08520316A24EC095B4B1BAA6996D42AD1BE62F20286B5` | Verified |
| Authoritative migration | `supabase/migrations/003_security_hardening.sql` | 705 lines; SHA-256 `F6C21C9990B2077A08DC2BAD80DD0ED80D06F393F2EB6BA3A1A05F281D11FAD0` | Verified |
| Rollback-only suite | `supabase/tests/003_security_hardening.test.sql` | 683 lines; SHA-256 `D9A91CA9EBEEF7E5779F59379793ACE1653EE0B4224E710D12CADF658D228868` | Verified |
| `003` transaction shape | `003_security_hardening.sql` | 1 `begin;` at line 41; 1 `commit;` at line 597; rollback guidance at lines 599–705 | Verified |
| `003` hardening scope | `003_security_hardening.sql` | 14 `search_path` references; new INSERT restrictions on `profiles` and `enquiries`; recursive admin profile policies replaced with `public.is_admin()`; new INSERT triggers added | Verified |
| Assertion suite shape | `003_security_hardening.test.sql` | 30 assertion call sites; 1 `begin;`; 1 `rollback;`; 17 `SET LOCAL ROLE` uses; helpers in `pg_temp` | Verified |
| Environment contract | `.env.example`; `src/lib/supabase/env.ts`; recursive search under `src/` | 6 declared variable names; 0 `SUPABASE_SERVICE_ROLE_KEY` usages in `src/` | Verified |
| Live schema state | No project was contacted | Not observed | Requires credentials |

Same-day inherited evidence: `reports/phase-4/SUPABASE_READINESS.md`, `reports/phase-5/SUPABASE_FINAL_VERIFICATION.md`, `reports/phase-6/STAGING_ACCEPTANCE_REPORT.md`, `reports/phase-6/ACCESS_AND_AUTHORIZATION_MATRIX.md`, `reports/phase-6/BACKUP_AND_MONITORING_READINESS.md`, `reports/phase-6/STAGING_SETUP_RUNBOOK.md`.

---

## 2. Tool discovery and local database blocker

These are local read-only observations from this lane. They do not authorize or replace staging execution.

| Tool / condition | Result | Status |
| --- | --- | --- |
| `supabase` CLI on `PATH` | Not found. | Verified |
| `psql` on `PATH` | Not found. | Verified |
| `postgres` on `PATH` | Not found. | Verified |
| `pg_ctl` on `PATH` | Not found. | Verified |
| `docker` executable | Found at `C:\Program Files\Docker\Docker\resources\bin\docker.exe`. | Verified |
| Docker daemon / local Postgres container | Phase 5 recorded `Docker Desktop is unable to start`; Docker API endpoint `npipe:////./pipe/dockerDesktopLinuxEngine` unavailable. No daemon was started here. | Blocked |
| `supabase/config.toml` | Absent. | Verified |
| `.codegraph/` index | Absent; built-in file reads were used. | Verified |
| Local SQL dry run | **Not possible.** No CLI, no server binaries, no local project config, no working database daemon. | Blocked |

**Conclusion:** the SQL suite and migration are source-verified only. No local execution result may be claimed.

---

## 3. Required access and placeholder register

No value below is filled in. Replace placeholders only inside the owner's authorized provider workflow; never paste values into this repository, a ticket, chat, screenshot, or report.

| Placeholder | Meaning | Required confirmation | Status |
| --- | --- | --- | --- |
| `<STAGING_SUPABASE_PROJECT_REF>` | Dedicated staging Supabase project reference. | Confirm it is not production and is isolated from production data and keys. | Requires credentials |
| `<STAGING_ORIGIN>` | HTTPS origin of the staging app. | Confirm callbacks and site URL point here, not to production. | Requires authorization |
| `[authorized Supabase owner]` | Named human or role with staging project access. | Project-level owner/table-owner for schema work; read-only role for verification queries. | Requires authorization |
| `[authorized email owner]` | Named human or role controlling an operator-owned test inbox. | Synthetic recipients only; no real customer or staff mailbox. | Requires credentials |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only secret declared in `.env.example`. | Must remain owner-managed; never in browser code, `NEXT_PUBLIC_*`, CI logs, screenshots, or reports. | Requires credentials |

Minimum privilege for staging schema work is project-level table-owner in `<STAGING_SUPABASE_PROJECT_REF>` only. Minimum privilege for read-only checks is a read/catalog session in the same project. Production access in this phase is read-only baseline only and requires separate authorization.

---

## 4. Authoritative migration order

| Rule | Exact basis | Status |
| --- | --- | --- |
| Apply `001_initial_schema.sql` first on a new/empty staging schema. | It creates `profiles`, `projects`, `project_updates`, `enquiries`, indexes, constraints, initial RLS policies, and baseline triggers. | Verified |
| `002_security_hardening.sql` is historical and superseded. | `003` header states it supersedes `002`; Phase 4/5 reports classify `002` as historical. | Verified |
| **Never apply `002` after `003`.** | Re-applying the superseded pass can reintroduce stale assumptions and contradicts the authoritative sequence. | Verified |
| If `002` appears in historical migration history, leave it applied; do not roll it back merely to reapply it. | `003` is safe whether or not `002` ran. | Verified |
| `003_security_hardening.sql` is authoritative and self-contained. | Apply **in full, once, in one transaction**, as the owner of the `public` tables (stock Supabase: `postgres`). No fragments, no manual partial application. | Verified |
| `supabase/README.md` filename-order instruction is stale. | It lists `002` in order; authoritative Phase 4/5 reports and `003` header override it. Do not use the README as the final runbook. | Verified |
| `003_security_hardening.test.sql` is not a migration. | It is a rollback-only verification suite (`BEGIN … ROLLBACK`). | Verified |

**Authoritative order:** `001` → authoritative `003`. **Forbidden after `003`:** `002`.

---

## 5. Staging-only owner procedure (not executed here)

Every step is an owner action through the provider's own interface. No step was performed by this lane.

| Step | Owner action | Acceptance evidence | Status |
| ---: | --- | --- | --- |
| S-01 | Confirm `<STAGING_SUPABASE_PROJECT_REF>` in the Supabase UI and record its environment label. Do not proceed if it cannot be positively identified as staging. | Redacted project identifier + owner environment confirmation. | Requires credentials |
| S-02 | Read applied migration history read-only (Dashboard → migrations, or `supabase_migrations.schema_migrations`). | History listing showing whether `001`, historical `002`, and/or `003` are recorded. | Requires credentials |
| S-03 | If the schema is empty, apply `001` first. If `001` is already recorded, do not reapply blindly; verify its objects instead. | Apply/skip decision record and schema inventory. | Requires authorization |
| S-04 | Run `supabase/tests/003_security_hardening.test.sql` **before** applying `003`. Capture full output. Expect baseline defect signals; see §7. | Full sanitized output; confirmation that the transaction rolled back. | Requires credentials |
| S-05 | Apply `supabase/migrations/003_security_hardening.sql` in full as one transaction as the table owner. Do not apply `002` after `003`. | Apply log, transaction boundaries, owner confirmation, timestamp. | Requires authorization |
| S-06 | Rerun the rollback-only suite. Require exactly 30 `PASS` assertions and a rollback with no residual fixtures. | Full `PASS` output and rollback confirmation. No PASS is claimed here. | Requires credentials |
| S-07 | Run the read-only verification queries in §6. | Query outputs for functions, triggers, policies, RLS flags, defaults, grants, and role constraint. | Requires credentials |
| S-08 | Configure staging Auth Site URL and redirect allowlist under `<STAGING_ORIGIN>`, including localized reset paths. | Redacted settings export and callback outcomes. | Requires credentials |
| S-09 | Provision synthetic customer A, synthetic customer B, and synthetic admin only. Use `example.test` addresses. | Synthetic identifiers, role values, timestamps. No production identity. | Requires authorization |
| S-10 | Execute the synthetic enquiry → review → project → update → scoped-read → logout journey against real staging persistence and RLS. | Per-step evidence; no real customer data or real email recipient. | Requires authorization |
| S-11 | Record backup scope, retention, restore owner, and perform one restore rehearsal into a disposable staging target only. | Backup settings and restore log; no production restore. | Requires authorization |
| S-12 | Attach redacted evidence outside the repository and record the operator, timestamp, and environment label. | Evidence package per §9. | Requires authorization |

---

## 6. Read-only verification checks

All queries below are **informational**. They are documented here, not executed here. Run them only in `<STAGING_SUPABASE_PROJECT_REF>` after S-01 and after `003` commits in S-05.

### 6.1 Authoritative `003` §7 checks

```sql
-- 7.1 search_path pinned on the six touched functions.
-- Expect proconfig = {search_path=public, pg_temp} for all six.
select proname, proconfig
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'set_updated_at', 'handle_new_user', 'protect_profile_role',
    'protect_enquiry_insert', 'has_trusted_provisioning_context',
    'is_admin'
  )
order by 1;
```

```sql
-- 7.2 Trigger coverage.
-- Expect on public.profiles: profiles_updated_at (UPDATE),
-- profiles_role_protection (UPDATE OF role),
-- profiles_role_protection_insert (INSERT).
-- Expect on public.enquiries: enquiries_protect_insert (INSERT).
select tgrelid::regclass as table_name, tgname, pg_get_triggerdef(oid)
from pg_trigger
where tgrelid in ('public.profiles'::regclass, 'public.enquiries'::regclass)
  and not tgisinternal
order by 1, 2;
```

```sql
-- 7.3 WITH CHECK clauses of the INSERT policies.
select polrelid::regclass as table_name, policyname,
       pg_get_expr(polwithcheck, polrelid) as with_check
from pg_policy
where polrelid in ('public.profiles'::regclass, 'public.enquiries'::regclass)
  and polcmd = 'i'
order by 1, 2;
```

```sql
-- 7.4 Full policy inventory for public.profiles and public.enquiries.
-- Expected after authoritative 003:
--   profiles  : 5 policies - 2 select, 1 insert, 2 update;
--               the 2 admin policies use public.is_admin().
--   enquiries : 5 policies - 1 insert, 2 select, 1 update, 1 delete;
--               the insert policy carries the three conditions.
-- Any ADDITIONAL INSERT policy on either table is a stop condition.
select polrelid::regclass as table_name, polcmd, polroles::regrole[] as roles,
       policyname, pg_get_expr(polqual, polrelid) as using_expr,
       pg_get_expr(polwithcheck, polrelid) as with_check
from pg_policy
where polrelid in ('public.profiles'::regclass, 'public.enquiries'::regclass)
order by 1, 4;
```

```sql
-- 7.5 RLS flags and ownership.
-- Authoritative 003 expects relrowsecurity = true and
-- relforcerowsecurity = false on profiles/enquiries, with owner =
-- the role that applied the migration.
select relname, relforcerowsecurity, relrowsecurity,
       pg_get_userbyid(relowner) as owner
from pg_class
where relname in ('profiles','enquiries')
  and relnamespace = 'public'::regnamespace;
```

```sql
-- 7.6 created_at defaults.
-- Expect now() for both tables; the enquiry INSERT policy assumes this.
select table_name, column_name, column_default
from information_schema.columns
where table_schema = 'public'
  and table_name in ('enquiries','profiles')
  and column_name = 'created_at';
```

```sql
-- 7.7 Admin policies on profiles.
-- Expect public.is_admin() and no direct select from public.profiles.
select policyname, pg_get_expr(polqual, polrelid) as using_expr
from pg_policy
where polrelid = 'public.profiles'::regclass and polcmd in ('r','w')
order by 1;
```

### 6.2 Supplementary grants, functions, and role constraint

```sql
-- Table-level grants on all four tables.
-- Expect only the intended privileges for anon, authenticated, and owner;
-- no unexpected INSERT/UPDATE/DELETE grant.
select table_name, grantee,
       string_agg(privilege_type, ', ' order by privilege_type) as privileges
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('profiles','projects','project_updates','enquiries')
group by table_name, grantee
order by table_name, grantee;
```

```sql
-- Function inventory: SECURITY DEFINER flags and pinned proconfig.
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
```

```sql
-- Role constraint on public.profiles.
-- Expect exactly role IN ('customer', 'admin').
select conname, pg_get_constraintdef(oid) as definition
from pg_constraint
where conrelid = 'public.profiles'::regclass
  and contype = 'c';
```

### 6.3 Important acceptance wording conflict

`reports/phase-6/STAGING_ACCEPTANCE_REPORT.md` item A-30 says “RLS enabled and forced on all four tables.” The authoritative `003` §7.5 expects `relforcerowsecurity = false` on `profiles` and `enquiries` so the table owner remains exempt for `public.is_admin()` and `SECURITY DEFINER` trigger reads. **Do not mark A-30 complete from the phrase “forced on all four tables.”** The owner must record a resolution. `relforcerowsecurity = true` on `profiles` or `enquiries` is a stop condition unless separately authorized and re-verified, because it can break the hardening design.

---

## 7. Rollback-only 30-assertion suite

| Item | Value | Status |
| --- | --- | --- |
| File | `supabase/tests/003_security_hardening.test.sql` | Verified |
| Assertion call sites | 30 (`A01`–`A30`) | Verified |
| Transaction behavior | `BEGIN` … `ROLLBACK`; fixtures and temporary helpers are discarded. | Verified |
| RLS enforcement mechanism | `SET LOCAL ROLE anon/authenticated` plus JWT claims; table-owner sessions would bypass RLS. | Verified |
| Execution by this lane | **None.** | Unverified |
| Post-`003` expectation in source | Exactly 30 `PASS`; any FAIL is a stop condition. | Verified as documented expectation |

Pre-`003` baseline expectations recorded in the suite (not observed here):

| Assertion | Pre-`003` expectation | Meaning |
| --- | --- | --- |
| `A03` | FAIL | The profile-INSERT role escalation succeeds. |
| `A13` | FAIL | The original trigger blocks first-admin promotion from a trusted context. |
| `A26` | FAIL | The original enquiry policy is `WITH CHECK (true)`. |
| `A09` | MAY FAIL | Recursive admin profile policy can report infinite recursion. |
| `A05` | MAY FAIL | Original profile INSERT policy does not constrain `role`. |

After `003`, the suite is expected to report 30 `PASS`. This document does **not** claim that any assertion passed.

---

## 8. Stop conditions, rollback caution, and cleanup

### 8.1 Stop conditions

Stop and preserve evidence if any of the following occurs:

1. `<STAGING_SUPABASE_PROJECT_REF>` cannot be confirmed as non-production.
2. Migration history is incompatible with `001` + authoritative `003`, or a conflicting `002` appears after `003`.
3. Any post-`003` assertion reports FAIL, or the suite leaves residual rows, policies, or helper objects.
4. An additional permissive INSERT policy appears on `profiles` or `enquiries`.
5. `relforcerowsecurity = true` on `profiles` or `enquiries`, an unexpected owner appears, or `created_at` defaults are not `now()`.
6. Grants, function ownership, `SECURITY DEFINER` flags, `search_path`, triggers, or the role constraint differ from §6.
7. A real customer row, production key, production service-role credential, or real email recipient is discovered.
8. Staging callbacks point to production, or an indexing request is made.
9. A secret, raw error, token, cookie, or personal value appears in logs or evidence.

Do not bypass a stop condition by disabling RLS, hand-editing rows, reapplying `002`, or using production credentials.

### 8.2 Rollback caution

- A failed `003` transaction rolls back completely; no separate rollback is needed for a failed apply.
- Deliberate rollback after a successful `003` is a **separately authorized change**. `003` lines 599–705 document it, but restoring the original policies/triggers reintroduces the escalation and unconstrained-enquiry weaknesses and can block manual admin promotion.
- If manual admin provisioning is still needed, the source recommends preferring a partial policy rollback over the full rollback.
- Production rollback is not part of this runbook.

### 8.3 Cleanup

| # | Cleanup action | Status |
| ---: | --- | --- |
| 1 | Confirm the rollback-only suite left no fixture rows, no persistent helper functions, and no policy changes. | Requires credentials |
| 2 | Remove or disable synthetic accounts and synthetic rows after evidence capture, if owner policy requires; delete nothing outside staging. | Requires authorization |
| 3 | Revoke temporary project access granted for the verification window; retain least-privilege access only if separately approved. | Requires authorization |
| 4 | Confirm no service-role key appears in browser code, `NEXT_PUBLIC_*`, CI logs, evidence, or reports. | Verified as repository rule / Requires authorization for external tools |
| 5 | Keep staging non-indexable; do not submit a sitemap or request indexing. | Requires authorization |
| 6 | Redact all evidence: no tokens, cookies, keys, raw error payloads, emails, phone numbers, customer names, or production identifiers. | Requires authorization |
| 7 | Preserve the release archive hash and report hashes; do not overwrite phase-6 evidence. | Verified |
| 8 | Record any exposure event by timestamp only and escalate for credential rotation; never record the value. | Requires authorization |

---

## 9. Evidence package

The owner should retain the following outside the repository, with secrets redacted:

1. `<STAGING_SUPABASE_PROJECT_REF>` confirmation and staging/production separation statement.
2. Read-only migration history and the decision to apply/skip `001` and apply `003`.
3. Pre-`003` suite output with expected baseline failures and rollback confirmation.
4. `003` apply log showing one transaction and the table-owner session, without credential values.
5. Post-`003` suite output showing exactly 30 `PASS` and rollback confirmation.
6. Read-only outputs for functions, triggers, policies, RLS flags, defaults, grants, and role constraint from §6.
7. Auth callback, confirmation, recovery, SMTP sink, template, expiry, and synthetic-recipient evidence.
8. Synthetic lifecycle evidence with real staging persistence and RLS.
9. Backup settings, restore owner, and disposable-target restore rehearsal evidence.
10. Written owner approval covering the 14 sign-off criteria in `reports/phase-6/STAGING_ACCEPTANCE_REPORT.md`.

---

## 10. Production verification handoff

Production work in this phase is **read-only baseline only** and requires separate authorization.

| Gate | Owner action | Status |
| --- | --- | --- |
| Staging completion | All staging sign-off criteria S-01 to S-14 must pass with attached evidence before production baseline is meaningful. | Blocked |
| Production project identity | Confirm the intended production project and environment without exposing values. | Requires credentials |
| Production migration history | Read-only check for compatibility and drift; no write in this phase. | Requires credentials |
| Production RLS/policy/grant/trigger/function baseline | Run only read-only catalog checks; no `003` apply here. | Requires authorization |
| Production Auth/email/backup baseline | Read Site URL, redirect allowlist, email settings, and backup configuration; change nothing. | Requires credentials |
| Ten deployment authorization conditions | Re-evaluate all ten conditions in `reports/phase-5/GO_LIVE_AUDIT.md` against the new evidence. | Requires authorization |
| Release decision | Issue a new dated owner decision; do not infer release approval from this runbook. | Requires authorization |
| Customer onboarding | Not permitted until staging gates and the new release decision pass. | Requires authorization |

This runbook does not authorize deployment, migration, account creation, email delivery, indexing, production change, or customer onboarding.

---

## 11. Determination

| Area | Status |
| --- | --- |
| Migration source, order, and hashes | Verified |
| Tool discovery and local database blocker | Verified / Blocked |
| Staging project and credentials | Blocked / Requires credentials |
| Migration application | Requires authorization |
| 30-assertion suite execution | Unverified |
| Live RLS, grants, functions, triggers, and Auth state | Requires credentials |
| Cleanup and access revocation | Requires authorization |
| Production verification handoff | Requires authorization |

**Bottom line:** Supabase staging readiness is **source-prepared only**. No SQL was executed, no assertion passed, no project was contacted, and no secret was inspected. The next permitted action is an authorized owner completing §5–§9 in an isolated staging project and attaching redacted evidence; only then may a production read-only baseline and new release decision be considered.
