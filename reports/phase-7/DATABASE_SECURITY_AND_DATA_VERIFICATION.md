# Ellixorrr Phase 7 — Staging Database Security and Synthetic Data Evidence

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Evidence boundary:** trusted Supabase `ellixorrr-staging` SQL editor, Supabase staging dashboard UIA reads, repository SQL/test files, and read-only application checks. No production database, service-role key, `.env.local`, or local database client was used.

---

## 1. Project identity and creation settings

| Check | Result |
| --- | --- |
| Project name | `ellixorrr-staging` |
| Project ref | `tlqyxrrcsnqqprfufcjy` |
| Dashboard | `https://supabase.com/dashboard/project/tlqyxrrcsnqqprfufcjy` |
| Organization | `Ellixorrr FREE` / `vhaauxvpjojlwqaajvhj` |
| Region observed | `ap-northeast-1` |
| Health | `Healthy` |
| Compute tier | `NANO` |
| `Enable Data API` | `true` |
| `Grant API access to new tables automatically` | `false` |
| `Enable RLS on new tables automatically` | `true` |
| Connected repository / migration history / backups | None configured on the staging project |
| Custom SMTP / auth templates | Not configured and not changed |

The account used for Phase 7 evidence is Supabase profile `Akash` / `joshiakash1712@gmail.com`. Earlier discovery performed in `Akash (Your Chrome)` was not accepted as Phase 7 evidence.

---

## 2. Migration sequence and SQL integrity

| File | SHA-256 | Staging action |
| --- | --- | --- |
| `supabase/migrations/001_initial_schema.sql` | `5023F3304AC05C00969848BC62FDDC76EF6728B2B8BAF00D52A231E5D8E92A9A` | Applied once in the trusted staging SQL editor: `Success. No rows returned`. |
| `supabase/migrations/002_security_hardening.sql` | `15E7DE8100C091B446E08520316A24EC095B4B1BAA6996D42AD1BE62F20286B5` | Historical file; not applied. |
| `supabase/migrations/003_security_hardening.sql` | `F6C21C9990B2077A08DC2BAD80DD0ED80D06F393F2EB6BA3A1A05F281D11FAD0` | Applied once after `001`: `Success. No rows returned`. |
| `supabase/tests/003_security_hardening.test.sql` | `D9A91CA9EBEEF7E5779F59379793ACE1653EE0B4224E710D12CADF658D228868` | Executed as a rollback-only adapted harness; see section 4. |

`003_security_hardening.sql` is authoritative. `002_security_hardening.sql` must never be applied after `003`; that sequence was not used.

---

## 3. Table privileges after automatic grants were disabled

Because automatic API grants were intentionally disabled, the baseline schema had RLS policies but insufficient table-level DML privileges for API roles. The staging-only corrective file `reports/phase-7/STAGING_DML_GRANTS.sql` was applied in the trusted staging SQL editor.

Granted table privileges:

| Table | Grantees | Privileges |
| --- | --- | --- |
| `public.profiles` | `anon`, `authenticated`, `service_role` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `public.projects` | `anon`, `authenticated`, `service_role` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `public.project_updates` | `anon`, `authenticated`, `service_role` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `public.enquiries` | `anon`, `authenticated`, `service_role` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |

These grants do not disable RLS and do not bypass any policy. They establish the normal Supabase API-role baseline that the project creation setting had suppressed. No equivalent grant was applied to production.

---

## 4. `003` assertion suite

### 4.1 Initial failure

The unmodified `supabase/tests/003_security_hardening.test.sql` failed before reaching its assertions with:

```text
23503: insert or update on table "profiles" violates foreign key constraint "profiles_id_fkey"
```

The initial result set is preserved at `reports/phase-7/003_security_assertion_results.initial-failed.csv`: 15 `PASS` and 15 `FAIL`, with the failure caused by missing trusted `auth.users` fixtures rather than a policy assertion failure.

### 4.2 Adapted rollback-only harness

To avoid leaving test fixture rows in staging, the assertion SQL was adapted into a rollback-only harness with an auth-fixture setup and a result-set adapter:

| Artifact | Purpose |
| --- | --- |
| `reports/phase-7/003_security_hardening.test.with-auth-fixtures.sql` | Adds trusted `auth.users` fixtures required by `profiles_id_fkey`. |
| `reports/phase-7/003_security_hardening.test.resultset.sql` | Converts assertions to a 30-row result set instead of PL/pgSQL `RAISE EXCEPTION`. |
| `reports/phase-7/003_security_assertion_results.final.csv` | Final evidence: 30 `PASS`, 0 `FAIL`. |

The fixture harness runs inside a transaction that is rolled back; no test fixture remains in the staging database.

### 4.3 Assertion coverage

| Area | Assertions | Result |
| --- | --- | --- |
| Role escalation | A01–A05: customer cannot update or insert `role=admin`; no admin profile created; customer cannot insert another user's profile. | 5/5 PASS |
| Normal customer profile access | A06–A10: customer can create own `role=customer`, update phone, read own profile, and cannot read another profile. | 5/5 PASS |
| Trusted promotion and signup | A11–A16: admin/trusted SQL promotion works; signup creates `role=customer`. | 6/6 PASS |
| Enquiry writes | A17–A25: anonymous and authenticated enquiry submission works with correct `customer_id`; forged status, foreign `customer_id`, and backdated `created_at` are rejected. | 9/9 PASS |
| Enquiry policy without trigger | A26: RLS policy alone rejects privileged status values when the trigger is disabled. | 1/1 PASS |
| Admin update and read isolation | A27–A30: admin can update status; anonymous cannot read enquiries; customer can read own enquiry. | 4/4 PASS |

**Total:** 30/30 PASS. No assertion was weakened or deleted to obtain the final result; the only adaptation supplied required auth fixtures, produced a tabular result set, and preserved rollback-only behavior.

---

## 5. Synthetic accounts and roles

| Account | UID | Role evidence |
| --- | --- | --- |
| `phase7.customer@example.invalid` | `594a7e3b-a90c-4dc5-89aa-9a55f67ab636` | `profiles.role = customer`; created through staging Auth signup. |
| `phase7.admin@example.invalid` | `4c30b115-b4ec-4135-bbfa-10552549739f` | `profiles.role = admin`; promoted only through the trusted Supabase staging SQL editor. |

Exactly two synthetic Auth users were created. No real customer record was used. No client-side role promotion path was used or added. `src/actions/auth.ts:330-333` explicitly omits `role` from profile updates, and the promotion was performed outside the application through the trusted SQL editor.

The admin account password was reset through trusted staging SQL to enable login. The password is not recorded in any report or artifact.

---

## 6. Authoritative staging data after acceptance

| Table | Row count |
| --- | ---: |
| `auth.users` | 2 |
| `public.profiles` | 2 |
| `public.enquiries` | 1 |

Synthetic enquiry:

| Field | Value |
| --- | --- |
| ID | `4cdd0c46-df29-455a-a664-17262c21e747` |
| Name | `Phase 7 Synthetic Tester` |
| Email | `phase7.enquiry@example.invalid` |
| Status | `reviewing` |
| Created at | `2026-11-25 13:08:52.076373+00` |

The status changed from `new` to `reviewing` through the live admin triage UI. After that update the authoritative SQL query returned `total_rows = 1` and `status = reviewing`. The admin dashboard showed `NEW ENQUIRIES = 0`. No duplicate enquiries were created during retests.

---

## 7. Cleanup policy

| Operation | Application path | Result |
| --- | --- | --- |
| Delete enquiry | None | No UI, Server Action, or application delete path exists for `enquiries`. |
| Delete customer | None | No UI, Server Action, or application delete path exists for customers/profiles. |
| Change enquiry status | `adminUpdateEnquiryStatus()` at `src/actions/admin.ts:192-213` | Supported statuses are `new`, `reviewing`, `contacted`, `converted`, `closed` (`src/lib/validations.ts:132-138`). |
| Delete project | `adminDeleteProject()` at `src/actions/admin.ts:146-186` | The only application delete; targets `projects`, not enquiries or customers. |
| Direct SQL cleanup | Trusted Supabase staging SQL editor only | Available as an operator action; no direct SQL was used to delete real data. |

RLS contains an admin delete policy for enquiries, but there is no application path that invokes it. Cleanup of the synthetic enquiry/customer/admin must therefore be an explicit operator action if desired; status-only triage is the supported UI path.

---

## 8. Determination

| Gate | Result |
| --- | --- |
| Isolated staging project with correct organization and settings | Verified |
| Authoritative migration sequence applied | Verified |
| RLS and trigger security assertions | Verified, 30/30 PASS |
| No client-side role promotion | Verified |
| Exactly two synthetic users and one synthetic enquiry | Verified |
| Admin triage persisted through application UI | Verified |
| Database backup and restore rehearsal | Not verified / not configured |
| Email delivery via custom SMTP | Not configured / not verified |

Staging database security and synthetic-data controls are verified within the stated boundaries. Production readiness is not established.
