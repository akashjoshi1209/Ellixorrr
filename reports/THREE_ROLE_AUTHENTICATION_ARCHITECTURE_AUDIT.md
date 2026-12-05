# Three-Role Authentication Architecture & Security Audit

**Repository:** Ellixorrr — `C:\Users\joshi\ellixorrr`  
**Audit date:** 2026-11-24  
**Audited HEAD:** `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` (`master`, tracking `origin/master`)  
**Audit type:** Read-only source and configuration audit. No live Supabase project was queried, no secrets were read, no application code, migrations, tests, environment files, or Supabase settings were modified, and nothing was committed, pushed, or deployed.  
**Deliverable:** This report only.

---

## Evidence legend

- **[Source-verified]** — directly observed in the repository at the audited HEAD, with file and line references.
- **[Platform fact]** — behavior documented by Supabase official documentation, not a statement about this project's live tenant.
- **[Live unknown]** — cannot be established from source under the read-only/no-secrets constraints. Must be verified before implementation.

---

## Executive summary

1. **The application is currently a two-role system.** The source-defined role union is `Role = "customer" | "admin"` at `src/lib/supabase/types.ts:13`; there is no `staff` value anywhere in types, schema source, guards, routes, or UI. **[Source-verified]**

2. **Authentication is Supabase Auth with cookie-based SSR sessions.** Browser, server, and proxy clients are separated; the proxy is the authoritative session-refresh/cookie writer; the service-role key is explicitly reserved for server-only administrative work and is never passed to application clients. **[Source-verified]** (`src/lib/supabase/client.ts:1-22`, `src/lib/supabase/server.ts:1-53`, `src/lib/supabase/proxy.ts:1-59`, `src/proxy.ts:1-186`)

3. **Role is derived server-side from `profiles`, not from client input or JWT claims.** `getCurrentProfile()` calls `auth.getUser()` and selects `id, email, role, full_name`; `registerAction()` sends only `full_name` metadata; `updateProfileAction()` deliberately omits `role`. **[Source-verified]** (`src/lib/profiles.ts`, `src/actions/auth.ts:129-135`, `src/actions/auth.ts:305`)

4. **Authorization is enforced in every server handler** via `requireAdmin()` and `requireCustomer()`, with locale-safe redirects. Admin data helpers suppress raw errors. **[Source-verified]** (`src/lib/profiles.ts:58-62`, `70-86`, `94-110`, `src/lib/admin-data.ts:54-173`, `src/actions/admin.ts`)

5. **A third `staff` role is feasible without redesigning auth**, but must be added consistently across five layers: database constraint and RLS helpers, TypeScript role type, server guards and login routing, locale-prefixed route tree, and an admin-only invitation lifecycle. The highest-risk mistakes are (a) leaking the service-role/secret key into a browser bundle, (b) letting `staff` inherit `admin` through a shared helper, and (c) trusting user-supplied metadata as authorization.

6. **Migration `003_security_hardening.sql` is source intent only.** Whether it was applied to the live database — and therefore whether the known INSERT escalation and RLS recursion issues are actually closed — is **[Live unknown]**.

7. **No architecture decision in this report has been implemented.** Everything under "Database changes", "Route changes", and "Staff invitation architecture" is a proposal for review, not a description of current code.

---

## Phase 0 — Branch, status, and HEAD verification

| Check | Command | Result |
|---|---|---|
| Branch/status | `git -C C:/Users/joshi/ellixorrr status --short --branch` | `## master...origin/master` — clean working tree, no uncommitted changes |
| HEAD | `git rev-parse HEAD` | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` |
| Recent commits | `git log -3 --oneline` | `1c8ebf2 chore: add request-scoped Supabase transport diagnostics`; `b9f3e1a chore: include HTTP status in enquiry diagnostics`; `04536b5 chore: add privacy-safe enquiry error diagnostics` |

Prior validation recorded against this HEAD passed: `npx tsc --noEmit`, `npx eslint src/`, `npx vitest run` (3 files / 42 tests), and `npx next build` (44/44 static pages). That validation predates this audit; no code changed during the audit.

---

## 1. Current authentication architecture

### 1.1 Client boundaries

| Client | File | Key material | Notes |
|---|---|---|---|
| Browser | `src/lib/supabase/client.ts:1-22` | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key only; cookies, no `localStorage` tokens; comment explicitly forbids service-role key. **[Source-verified]** |
| Server | `src/lib/supabase/server.ts:1-53` | Publishable key | `createServerClient`, `getAll`/`setAll` cookie adapter; cookie writes best-effort because Server Components cannot mutate cookies; service-role key never passed. **[Source-verified]** |
| Proxy | `src/lib/supabase/proxy.ts:1-59` | Publishable key | Authoritative cookie writer; refreshes session and forwards refreshed cookies into request headers. **[Source-verified]** |
| Administrative | — | — | **Does not exist yet.** Required for staff invites; must be server-only. See §5. |

### 1.2 Request lifecycle

- `src/proxy.ts:1-186` negotiates locale, manages `ellixorrr-locale` cookie, skips Supabase round trips for anonymous traffic, and keeps `/auth/login` and `/auth/reset-password` reachable for signed-in users so recovery can complete. It classifies paths with `isAdminPath` / `isCustomerPath` / `isAuthPath`. **[Source-verified]**
- Server Components and Server Actions resolve identity through `getCurrentProfile()` → `supabase.auth.getUser()` → `profiles` row. Role is never taken from a form field. **[Source-verified]**
- `src/lib/navigation.ts:90-120` (`safeRedirectPath`) accepts only same-site, locale-prefixed paths and rejects protocol-relative URLs, query strings, fragments, `%`, backslashes, traversal segments, and auth routes. `getAppOrigin()` at `138-143` builds the absolute origin for Supabase `redirectTo`. **[Source-verified]**
- `src/lib/feedback.ts:1-175` allowlists all error/success codes; raw Supabase/database messages never enter URLs. **[Source-verified]**

### 1.3 Auth flows in `src/actions/auth.ts`

| Flow | Behavior | Evidence |
|---|---|---|
| Login | Validates `redirectTo` first; otherwise admin → `/admin`, others → `/dashboard` | `src/actions/auth.ts:95-104` |
| Register | `signUp()` with `full_name` metadata only; redirects to localized login | `src/actions/auth.ts:129-135` |
| Logout | Server-side sign-out and redirect | `src/actions/auth.ts` |
| Password reset | Recovery session established in browser; no token in server-rendered HTML | `src/actions/auth.ts` |
| Profile update | Updates non-role fields; `role` explicitly omitted | `src/actions/auth.ts:305` |
| Enquiry | Typed `{error} \| {success}` result; browser failure remains exactly `{ error: "enquiry_failed" }` | `src/actions/auth.ts` |

### 1.4 Locale contract

`src/i18n/config.ts:1-41` defines exactly `en`, `hi`, `mr`. All app routes live under `src/app/[locale]/`. The catch-all at `src/app/[locale]/[...rest]/page.tsx:1-6` calls `notFound()` so unknown localized paths render the localized 404. `tests/locales.test.ts:16-22` enforces identical dictionary leaf shapes across all three locales. Any new role strings must be added to all three dictionaries or the build-time test fails.

---

## 2. Existing role implementation

### 2.1 Type and schema source

- `src/lib/supabase/types.ts:13`: `export type Role = "customer" | "admin";` — no `staff`. **[Source-verified]**
- `supabase/migrations/001_initial_schema.sql:19-25`: `profiles.role text not null default 'customer' check (role in ('customer', 'admin'))`. **[Source-verified as migration source]**
- Triggers in migration source: new-user profile creation and `protect_profile_role()` role protection on `UPDATE`; `002_security_hardening.sql` pins `search_path`; `003_security_hardening.sql` supersedes it with broader hardening. **[Source-verified as migration source]**
- `003` explicitly addresses: C1 unpinned `search_path`; N1 privilege escalation because role trigger fired only on `UPDATE`, allowing an authenticated user to `INSERT` a profile with `role='admin'`; N8 unconstrained public enquiry `WITH CHECK (true)`; R1 self-referencing admin policies on `profiles`. **[Source-verified]** (`supabase/migrations/003_security_hardening.sql:12-16`, `382-397`)
- Applicability to the live database is **[Live unknown]**.

### 2.2 Server authorization

| Helper | Location | Behavior |
|---|---|---|
| `getCurrentProfile()` | `src/lib/profiles.ts` | `auth.getUser()` then `profiles` select; authoritative role source |
| `getAdminProfile()` | `src/lib/profiles.ts:58-62` | Returns admin profile or null |
| `requireAdmin()` | `src/lib/profiles.ts:70-86` | Unauthenticated → localized login with `redirectTo=/admin`; non-admin → `/dashboard` |
| `requireCustomer()` | `src/lib/profiles.ts:94-110` | Unauthenticated → localized login with `redirectTo=/dashboard`; admin → `/admin` |

`src/lib/admin-data.ts:54-173` contains admin-only read helpers; raw error details are collapsed to `failed: boolean`. `src/actions/admin.ts` exports only mutations, each guarded by `requireAdmin()`; module-private helpers avoid accidentally exposing extra Server Actions. **[Source-verified]**

### 2.3 Routes and UI

- `/[locale]/admin/**` pages call `requireAdmin()` (example: `src/app/[locale]/admin/customers/page.tsx:1-120`). **[Source-verified]**
- `/[locale]/dashboard/**` pages call `requireCustomer()` (example: `src/app/[locale]/dashboard/profile/page.tsx:1-141`). **[Source-verified]**
- `src/components/nav/SiteHeader.tsx:1-224` uses browser `getSession()` / `onAuthStateChange()` and shows the same `/dashboard` profile link to every authenticated user regardless of role. This is a UX inconsistency today and would become more visible with staff. **[Source-verified]**
- Auth dictionaries exist in all three locales with keys such as `adminOnly`, `customerPortal`, `notAuthenticated` (`src/i18n/locales/en.ts:199-302`, `hi.ts:198-292`, `mr.ts:196-302`). No staff keys exist. **[Source-verified]**

### 2.4 What does not exist

No `staff` role, no `requireStaff()` / `isStaff()`, no `/[locale]/staff/**` route tree, no staff invitation action, no admin client, no role-change audit log, no configurable permission matrix, and no staff-specific translations. **[Source-verified]**

---

## 3. Database changes (proposed — not applied)

All items below are recommendations. Apply to staging first, then production after live-state verification.

### 3.1 Preflight live verification (read-only)

Before writing any migration, confirm on the live project:

1. Applied migration history and whether `001`, `002`, `003` are recorded. **[Live unknown]**
2. Exact name and definition of the `profiles.role` check constraint (source uses an inline `check`, so the generated name may differ). **[Live unknown]**
3. Current trigger definitions for new-user profile creation and role protection, including whether `search_path` is pinned. **[Live unknown]**
4. Current RLS policies on `profiles`, `projects`, `project_updates`, `enquiries`, and the body of `public.is_admin()`. **[Live unknown]**
5. Auth settings: custom SMTP configured, redirect allowlist, email templates, and whether new secret keys (`sb_secret_...`) or legacy `service_role` keys are in use. **[Live unknown]**

### 3.2 New migration `004_three_role_rbac.sql` (proposal)

| Change | Detail | Why |
|---|---|---|
| Expand role domain | Replace the `('customer','admin')` check with `('customer','staff','admin')`; keep `default 'customer'`. Use a `DO` block that finds the constraint by `pg_constraint` definition if its name is unknown. | Introduce `staff` without weakening default-deny registration. |
| Add `public.is_staff()` | `SECURITY DEFINER`, `SET search_path = public, pg_temp`, returns true only when `profiles.role = 'staff'` for `auth.uid()`. | Separate staff from admin; avoid the critical mistake of making `is_admin()` accept staff. |
| Keep `is_admin()` strict | Continue to mean exactly `role = 'admin'`. | Prevents staff backdoor into admin RLS policies. |
| Update role-protection trigger | Permit role changes only through the server-only admin path; block self-promotion and staff promotion of others. Preserve pinned `search_path`. | Staff must never self-promote to admin. |
| Column privilege hardening | `REVOKE UPDATE(role) ON public.profiles FROM authenticated;` and grant role changes only to the trusted admin function / server-only client. | Defense in depth: row-level RLS `CHECK (auth.uid()=id)` does **not** by itself prevent modifying the `role` column; today protection relies on the trigger. **[Source-verified gap]** |
| Add scoped staff RLS policies | Staff may read the minimum customer/project/enquiry data needed for support; no role-writing policy. Follow the `003` `SECURITY DEFINER` helper pattern to avoid self-referencing policy recursion. | Least privilege; avoids reintroducing R1. |
| Add `role_audit_log` | Columns: actor id, target id, old role, new role, action, reason, created_at. Read: admin only. Insert: server admin path only. | Accountability for invite/promote/demote/disable/delete. |
| Preserve `003` fixes | Do not regress INSERT hardening, enquiry `WITH CHECK`, or recursion fixes. | Known vulnerabilities must remain closed. |

### 3.3 Key semantics to document

- `app_metadata` lives on `auth.users` and may become a JWT claim; `public.profiles.role` is a separate table value and is **not** in the JWT unless a Custom Access Token Hook adds it. **[Platform fact]**
- Because the app reads `profiles` on each request, a role change generally takes effect on the next profile fetch. If a JWT role claim or Custom Access Token Hook is introduced later, token refresh or re-login is required. **[Platform fact]**
- `ban_duration` blocks sign-in but does not revoke already-issued sessions; `deleteUser` invalidates refresh tokens but JWTs remain valid until `exp`. For immediate cutoff use `auth.admin.signOut(userId)` / session revocation in addition to role changes. **[Platform fact]**
- Secret keys (`sb_secret_...`) are replacing legacy `service_role` JWT keys by end of 2026; publishable keys (`sb_publishable_...`) are browser-safe and RLS-bounded. **[Platform fact]**

---

## 4. Route changes (proposed)

Preserve `en`, `hi`, `mr` prefixes everywhere. Do not introduce unlocalized role routes.

| Route / area | Current | Proposed |
|---|---|---|
| `/[locale]/dashboard/**` | `requireCustomer()`; admins redirected to `/admin` | Keep customer-only; staff and admin redirected to their own homes |
| `/[locale]/admin/**` | `requireAdmin()` | Unchanged — admin only |
| `/[locale]/staff/**` | Does not exist | New: `requireStaff()` on every page and any future staff action |
| Login routing (`src/actions/auth.ts:95-104`) | admin → `/admin`, else → `/dashboard` | admin → `/admin`, **staff → `/staff`**, customer → `/dashboard` |
| `safeRedirectPath()` (`src/lib/navigation.ts:90-120`) | Locale-prefixed same-site paths; auth routes rejected | Reuse unchanged; ensure `/[locale]/staff/...` is accepted |
| Path classifiers / proxy | `isAdminPath`, `isCustomerPath`, `isAuthPath` | Add `isStaffPath`; update `src/proxy.ts` so signed-out staff routes go to localized login with `redirectTo=/staff` and signed-in non-staff do not loop |
| Header link | Same `/dashboard` link for all | Optional: role-aware home link (`/admin`, `/staff`, `/dashboard`) |
| Dictionaries | No staff strings | Add `staffPortal`, `staffOnly`, invite/demote/delete messages to `en.ts`, `hi.ts`, `mr.ts` |

Recommended staff page set (minimal): `/[locale]/staff` (landing), `/[locale]/staff/customers` (read-only), `/[locale]/staff/enquiries` (read-only), `/[locale]/staff/projects` (read-only). Keep staff strictly separate from admin rather than granting blanket admin access.

---

## 5. Staff invitation architecture (proposed)

### 5.1 Trust boundary

- Create `src/lib/supabase/admin.ts` with `import "server-only";` and a factory using the server-held secret/service-role key. Never use a `NEXT_PUBLIC_` prefix. Never import this module from a Client Component.
- Create `src/actions/staff.ts` with an admin-only `inviteStaffAction()` that calls `requireAdmin(locale)` first, validates input with a schema added to `src/lib/validations.ts`, and uses the admin client only on the server.
- Add all `auth.admin.*` calls inside Server Actions / Route Handlers only. **[Platform fact]** documented methods include `inviteUserByEmail`, `createUser`, `updateUserById`, `deleteUser`, `listUsers`, `getUserById`, `generateLink`, `signOut`.

### 5.2 Invitation flow

1. Admin submits email + full name on `/[locale]/admin/staff/new`.
2. Server action calls `auth.admin.inviteUserByEmail(email, { redirectTo: getAppOrigin() + localizedPath(locale, "/staff/welcome"), data: { full_name, invited_by: admin.id } })`.
3. `redirectTo` must be present in the Supabase URL Configuration allowlist; custom email templates should use `{{ .RedirectTo }}`. **[Platform fact]**
4. After the invite creates the auth user, the same trusted server action upserts `profiles` with `role: 'staff'` using the admin client (`onConflict: 'id'`). This avoids trusting `user_metadata` as authorization.
5. Do **not** derive role from invite metadata at request time. Always read `profiles.role` server-side.
6. Write an entry to `role_audit_log`.

**Why not trust metadata:** `registerAction()` is safe because it sends only `full_name`, but a caller can contact Supabase Auth directly and supply arbitrary `user_metadata`. Therefore metadata may be used for display or invitation bookkeeping only, never as the authorization source. **[Platform fact + source-verified safe register path]**

### 5.3 Lifecycle operations

| Operation | Trusted implementation | Notes |
|---|---|---|
| Invite | `inviteUserByEmail` + profile upsert + audit | Admin only; custom SMTP strongly recommended |
| Promote/demote | Update `profiles.role` through admin path; optionally sync `app_metadata`; audit | Revoke column update from `authenticated`; next request reflects change |
| Disable | `updateUserById({ ban_duration })` plus `auth.admin.signOut(userId)` | Ban alone does not end existing sessions |
| Delete | Reassign owned projects/enquiries first, then `deleteUser` plus audit | Irreversible; require explicit confirmation |
| List staff | `auth.admin.listUsers` joined to `profiles` where `role='staff'` | Admin only |

### 5.4 Email delivery and allowlist

Default Supabase SMTP delivery is restricted and low-volume; arbitrary staff email addresses require custom SMTP. **[Platform fact]** Whether this project has SMTP configured and an allowlisted staff redirect URL is **[Live unknown]** and must be checked before rollout.

---

## 6. Permission matrix (proposed target state)

| Capability | Anonymous | Customer | Staff | Admin | Enforcement |
|---|---|---|---|---|---|
| Public marketing pages | ✓ | ✓ | ✓ | ✓ | Route |
| Login / register / reset | ✓ | ✓ | ✓ | ✓ | Auth routes intentionally reachable |
| `/[locale]/dashboard/**` | ✗ → login | ✓ | ✗ → `/staff` | ✗ → `/admin` | `requireCustomer()` + proxy |
| `/[locale]/staff/**` | ✗ → login | ✗ → `/dashboard` | ✓ | ✗ → `/admin` (or explicit `requireStaffOrAdmin` if preview is desired) | `requireStaff()` + proxy |
| `/[locale]/admin/**` | ✗ → login | ✗ → `/dashboard` | ✗ → `/staff` | ✓ | `requireAdmin()` + proxy |
| Submit enquiry | ✓ | ✓ | ✓ | ✓ | Public server action |
| View own profile / enquiries | ✗ | ✓ | ✓ (own profile) | ✓ | RLS + server helpers |
| View all customers | ✗ | ✗ | ✓ read-only | ✓ | Staff/admin RLS policies |
| View all enquiries | ✗ | ✗ | ✓ read-only | ✓ | Staff/admin RLS policies |
| Create / edit / delete projects | ✗ | ✗ | ✗ | ✓ | `requireAdmin()` + RLS |
| Update own non-role profile fields | ✗ | ✓ | ✓ | ✓ | RLS + `updateProfileAction()` |
| Change any `role` | ✗ | ✗ | ✗ | ✓ **only via server admin path** | Trigger + column privileges + audit |
| Invite / demote / disable / delete staff | ✗ | ✗ | ✗ | ✓ | `requireAdmin()` + admin client |
| Read role audit log | ✗ | ✗ | ✗ | ✓ | RLS |
| Use secret/service-role key | ✗ | ✗ | ✗ | ✗ from browser; server-only code | Build env discipline |

Legend: ✓ allowed, ✗ denied, `→ path` redirect destination.

---

## 7. Security risks and mitigations

| ID | Severity | Risk | Basis | Mitigation |
|---|---|---|---|---|
| R1 | High | INSERT escalation to `admin` if live DB lacks `003` fixes; extending the check to `staff` could reintroduce it | `003:12-16` source intent | Verify live application of `003`; preserve INSERT hardening in `004`; SQL regression test |
| R2 | High | Role column protection relies on trigger; row RLS does not restrict columns | `updateProfileAction()` omits role, but direct client updates are possible | `REVOKE UPDATE(role) FROM authenticated`; admin-only SECURITY DEFINER path; trigger must explicitly block self/staff changes |
| R3 | Critical | Service-role/secret key leakage via client bundle during invite implementation | Docs + `client.ts`/`server.ts` comments | `import "server-only"`, no `NEXT_PUBLIC_*` secret, grep build output, code review |
| R4 | High | Treating `user_metadata` / `app_metadata` as authorization | Supabase allows user-supplied metadata on direct signUp | Always resolve role from `profiles` server-side; metadata is informational only |
| R5 | Critical | Accidental staff→admin backdoor via shared helper | `is_admin()` must remain exact | Separate `is_staff()`; test that staff gets false from `is_admin()` |
| R6 | Medium | Open redirect during login/invite | `safeRedirectPath()` exists but must be reused | Route all role redirects through it; configure Supabase allowlist; use `{{ .RedirectTo }}` |
| R7 | Medium | RLS self-reference recursion when adding staff policies | R1 pattern in `003:382-397` | Use pinned `SECURITY DEFINER` helpers; avoid querying `profiles` inside `profiles` policies |
| R8 | Medium | Stale authorization if JWT claims are added later | Refresh/re-login caveat | Prefer profile-based checks; document refresh; use `signOut` for immediate cutoff |
| R9 | Medium | Proxy treats `/staff` as unknown/customer and loops | `src/proxy.ts` classifiers | Add `isStaffPath` and update proxy before shipping staff routes |
| R10 | Medium | Invite emails undeliverable or redirects rejected | SMTP/allowlist constraints | Verify SMTP and allowlist in Phase 1; do not rely on default SMTP for arbitrary staff |
| R11 | Medium | No audit trail for role changes | No such table in source | Add `role_audit_log`; admin-only reads |
| R12 | Low | i18n drift breaks build | `tests/locales.test.ts:16-22` | Add all strings to `en`, `hi`, `mr` together |
| R13 | Low | Header misleads staff by linking to `/dashboard` | `SiteHeader.tsx` role-agnostic link | Make link role-aware or hide until staff UI ships |

---

## 8. Phased roadmap

| Phase | Goal | Exit criteria |
|---|---|---|
| **0. Verification (already performed)** | Pin HEAD, confirm clean tree, inventory source | This report; no code changes |
| **1. Live-state confirmation** | Resolve all `[Live unknown]` items: migrations applied, constraint/trigger/policy definitions, SMTP, redirect allowlist, key type | Written checklist signed off; no surprises for migration `004` |
| **2. Schema migration** | Add `004_three_role_rbac.sql` and SQL tests to staging | Constraint accepts `staff` and rejects invalid roles; `is_admin()` excludes staff; non-admin cannot change role; audit logs writes; no recursion |
| **3. Server authorization** | Extend `Role`, add `requireStaff()`, admin client, login routing, column privileges | Unit tests pass; no secret key in client bundle; staff cannot reach admin helpers |
| **4. Routes and i18n** | Add `/[locale]/staff/**`, proxy classifier, header link, dictionaries | All three locales render; no redirect loops; localized 404 for unknown paths |
| **5. Invitation lifecycle** | Admin-only invite/promote/demote/disable/delete with audit | End-to-end invite works with real SMTP and allowlisted redirect; lifecycle actions audited |
| **6. Full verification** | `tsc`, `eslint`, `vitest`, `next build`, SQL tests, manual security sweep | All green; 44+ static pages build; locale parity holds |
| **7. Staging UAT → production** | Role-play admin, staff, customer, anonymous across `en/hi/mr`; rollback plan ready | Sign-off; migration applied in maintenance window with backup |

---

## 9. Files expected to change

| File | Change type | Reason |
|---|---|---|
| `supabase/migrations/004_three_role_rbac.sql` | New | Role domain, `is_staff()`, trigger, column privileges, staff RLS, audit table |
| `supabase/tests/004_three_role_rbac.test.sql` | New | SQL assertions for roles, RLS, trigger, recursion |
| `supabase/README.md` | Edit | Document server-only secret key and staff invite/SMTP/allowlist setup |
| `src/lib/supabase/types.ts` | Edit | `Role = "customer" \| "staff" \| "admin"` |
| `src/lib/supabase/admin.ts` | New | Server-only admin client (`import "server-only"`) |
| `src/lib/profiles.ts` | Edit | `requireStaff()`, `requireStaffOrAdmin()` if needed; keep `is_admin()` strict |
| `src/lib/navigation.ts` | Edit | `isStaffPath`, staff redirect handling; keep `safeRedirectPath()` semantics |
| `src/proxy.ts` | Edit | Recognize staff paths; avoid loops |
| `src/actions/auth.ts` | Edit | Staff branch in role-based login routing (`:95-104`) |
| `src/actions/staff.ts` | New | Admin-only invite/demote/disable/delete actions |
| `src/actions/admin.ts` | Review | Ensure all exports still `requireAdmin()`; no staff leakage |
| `src/lib/validations.ts` | Edit | Staff invite/demote schemas |
| `src/lib/feedback.ts` | Edit | New allowlisted staff feedback codes |
| `src/i18n/locales/en.ts`, `hi.ts`, `mr.ts` | Edit | Staff strings in all three locales |
| `src/app/[locale]/staff/**` | New | Staff landing and read-only pages |
| `src/components/nav/SiteHeader.tsx` | Edit (optional) | Role-aware home link |
| `tests/security.test.ts`, `tests/locales.test.ts` | Edit | Staff redirect, role, and dictionary assertions |
| `.env.example` | Edit (if needed) | Document new secret key name; **never** add real values |
| `reports/THREE_ROLE_AUTHENTICATION_ARCHITECTURE_AUDIT.md` | New | This deliverable |

Explicitly out of scope for changes: `.env.local`, any real secret, live Supabase settings, and any commit/push/deploy.

---

## 10. Testing strategy

### 10.1 Unit tests (Vitest)

- `Role` union accepts exactly `customer`, `staff`, `admin`; rejects unknown values at compile time.
- `safeRedirectPath()` accepts `/en/staff/...`, `/hi/staff/...`, `/mr/staff/...` and still rejects protocol-relative, query, fragment, `%`, backslash, traversal, auth paths.
- Login routing: admin→`/admin`, staff→`/staff`, customer→`/dashboard`, validated `redirectTo` wins.
- `requireStaff()` redirects anonymous to localized login with `redirectTo=/staff`, customer to `/dashboard`, admin to `/admin`.
- `is_admin()` is false for staff; `is_staff()` is true only for staff.
- New feedback codes are allowlisted; raw errors never rendered.

### 10.2 SQL tests (Supabase)

- Check constraint accepts `staff`, rejects `bogus`, preserves default `customer`.
- `is_staff()` / `is_admin()` truth table across all three roles.
- Non-admin cannot update `profiles.role`; staff cannot self-promote; admin path can promote/demote.
- INSERT with `role='admin'` by authenticated user fails (regression of N1).
- Enquiry INSERT policy still constrains `customer_id` / `status` (regression of N8).
- No infinite recursion on `profiles` policies (regression of R1).
- `role_audit_log` insert occurs only via admin path; read is admin-only.
- All `SECURITY DEFINER` functions have pinned `search_path`.

### 10.3 Integration / E2E (staging)

1. Admin invites a staff address → email received via custom SMTP → link uses allowlisted redirect → staff lands on `/[locale]/staff`.
2. Repeat invite across `en`, `hi`, `mr`; locale preserved end to end.
3. Staff visits `/admin` → redirected to `/staff`; customer visits `/staff` → redirected to `/dashboard`; anonymous visits `/staff` → localized login.
4. Staff attempts role change via profile form and direct API call → both rejected.
5. Admin promotes customer→staff and demotes staff→customer; effect visible on next request; audit entries present.
6. Admin disables staff → existing session terminated (explicit `signOut`), sign-in blocked.
7. Open-redirect payloads in `redirectTo` rejected.
8. Unknown `/[locale]/staff/nope` renders localized 404.

### 10.4 Regression commands

Run at Phase 6:

```bash
npx tsc --noEmit
npx eslint src/
npx vitest run
npx next build
```

Expected: no type errors, no lint errors, all tests including dictionary parity pass, and a successful static build (at least the current 44 pages). Additionally grep built artifacts to confirm no secret/service-role key value appears.

---

## 11. Limitations

- No live Supabase project was queried; all statements about applied migrations, constraints, triggers, RLS policies, auth settings, SMTP, and redirect allowlists are **[Live unknown]**.
- No secrets or `.env.local` were read; key names are taken from source comments and documentation.
- Supabase platform behavior is cited from official documentation as **[Platform fact]**, not verified against this tenant.
- This report proposes an architecture; it does not authorize or perform implementation.

---

## Appendix A — Source evidence index

| Topic | Evidence |
|---|---|
| Role type | `src/lib/supabase/types.ts:13` |
| Login role routing | `src/actions/auth.ts:95-104` |
| Register metadata | `src/actions/auth.ts:129-135` |
| Profile update omits role | `src/actions/auth.ts:305` |
| Profile role resolution | `src/lib/profiles.ts` (`getCurrentProfile`, `getAdminProfile:58-62`, `requireAdmin:70-86`, `requireCustomer:94-110`) |
| Safe redirects / origin | `src/lib/navigation.ts:90-120`, `138-143` |
| Admin read helpers | `src/lib/admin-data.ts:54-173` |
| Admin mutations | `src/actions/admin.ts` |
| Browser client | `src/lib/supabase/client.ts:1-22` |
| Server client | `src/lib/supabase/server.ts:1-53` |
| Proxy client | `src/lib/supabase/proxy.ts:1-59`, `src/proxy.ts:1-186` |
| Feedback allowlist | `src/lib/feedback.ts:1-175` |
| Header session UI | `src/components/nav/SiteHeader.tsx:1-224` |
| Locales | `src/i18n/config.ts:1-41`; dictionaries `en.ts:199-302`, `hi.ts:198-292`, `mr.ts:196-302`; parity test `tests/locales.test.ts:16-22` |
| Catch-all 404 | `src/app/[locale]/[...rest]/page.tsx:1-6` |
| Admin page guard | `src/app/[locale]/admin/customers/page.tsx:1-120` |
| Customer page guard | `src/app/[locale]/dashboard/profile/page.tsx:1-141` |
| Initial schema | `supabase/migrations/001_initial_schema.sql:19-25` |
| Hardening intent | `supabase/migrations/002_security_hardening.sql:1-89`, `003_security_hardening.sql:12-16`, `382-397` |
| Supabase README | `supabase/README.md:1-112` |
| Security tests | `tests/security.test.ts:1-352` |

## Appendix B — Supabase documentation consulted

- API keys: <https://supabase.com/docs/guides/api/api-keys>
- Auth admin methods: `inviteUserByEmail`, `createUser`, `updateUserById`, `deleteUser`, `listUsers`, `getUserById`, `generateLink`, `signOut` under `https://supabase.com/docs/reference/javascript/auth-admin-*`
- Managing user data: <https://supabase.com/docs/guides/auth/managing-user-data>
- Sessions: <https://supabase.com/docs/guides/auth/sessions>
- Custom access token hook: <https://supabase.com/docs/guides/auth/auth-hooks/custom-access-token-hook>
- Custom claims / RBAC: <https://supabase.com/docs/guides/api/custom-claims-and-role-based-access-control-rbac>
- Redirect URLs: <https://supabase.com/docs/guides/auth/redirect-urls>
- Custom SMTP: <https://supabase.com/docs/guides/auth/auth-smtp>
- Server-side Next.js auth: <https://supabase.com/docs/guides/auth/server-side/nextjs>
- Row Level Security: <https://supabase.com/docs/guides/auth/row-level-security>
