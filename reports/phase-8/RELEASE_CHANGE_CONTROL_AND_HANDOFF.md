# Ellixorrr Phase 8 — Release Management and Change Control

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Branch:** `master`  
**HEAD:** `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`  
**Evidence boundary:** Git metadata reads, local repository reads, Phase 6 release manifest reads, Phase 7 release input verification reads. No commit, push, tag, reset, clean, or stash was performed. No release was finalized.

---

## 1. Purpose

Reconcile Git inventory, release manifest, runtime/migration/test/doc/temp classification, checksums, rollback reference, and release notes. Prepare a reviewable release handoff without committing or pushing.

---

## 2. Git Inventory

| Check | Result | Evidence |
|---|---|---|
| Branch | `master` | `git branch --show-current` |
| HEAD | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` | `git rev-parse HEAD` |
| Uncommitted `git status --short` entries | 320 | `git status --short --untracked-files=all` |
| Commit operations performed | None | No commit, push, tag, reset, clean, stash |

**Working tree state:** 320 uncommitted entries remain. The working tree is unchanged from the Phase 7 baseline. No repository refs were moved.

---

## 3. File Classification

### 3.1 Required Runtime Files (Must Ship)

| File | Classification | Reason |
|---|---|---|
| `src/lib/services.ts` | Runtime-critical | Untracked; referenced by validations and app logic |
| `src/lib/portal-labels.ts` | Runtime-critical | Untracked; portal UI labels |
| `src/lib/supabase/env.ts` | Runtime-critical | Untracked; Supabase public env validation |
| `src/components/portals/PortalChrome.tsx` | Runtime-critical | Untracked; portal chrome component |
| `src/components/ui/AuthShell.tsx` | Runtime-critical | Untracked; auth shell component |

These five files were identified in Phase 6 as runtime-critical untracked files that a fresh `HEAD` clone would omit. They are present in both the working tree and the Phase 6 release snapshot.

### 3.2 Required Migrations

| File | SHA-256 | Classification |
|---|---|---|
| `supabase/migrations/001_initial_schema.sql` | `5023F3304AC05C00969848BC62FDDC76EF6728B2B8BAF00D52A231E5D8E92A9A` | Authoritative first migration |
| `supabase/migrations/003_security_hardening.sql` | `F6C21C9990B2077A08DC2BAD80DD0ED80D06F393F2EB6BA3A1A05F281D11FAD0` | Authoritative security migration |
| `supabase/migrations/002_security_hardening.sql` | `15E7DE8100C091B446E08520316A24EC095B4B1BAA6996D42AD1BE62F20286B5` | Historical — must not be applied after `003` |

### 3.3 Required Tests

| File | Classification |
|---|---|
| `tests/supabase-env.test.ts` | Required — Supabase env validation gates |
| `tests/services.test.ts` | Required — services validation |
| `tests/seo.test.ts` | Required — SEO consistency |
| `tests/security.test.ts` | Required — security validation |
| `tests/profile-action.test.ts` | Required — profile action |
| `tests/portal-labels.test.ts` | Required — portal labels |
| `tests/locales.test.ts` | Required — localization leaf shapes |
| `tests/first-customer-lifecycle.test.ts` | Required — first customer lifecycle |
| `tests/enquiry-diagnostics.test.ts` | Required — enquiry diagnostics |
| `tests/contact-consistency.test.ts` | Required — contact consistency |
| `supabase/tests/003_security_hardening.test.sql` | Required — 30-assertion rollback-only suite |

### 3.4 Documentation

| File | Classification |
|---|---|
| `README.md` | Operational documentation — may need update |
| `PRODUCTION_READINESS_CHECKLIST.md` | Requires dated Phase 8 assessment append |
| `reports/phase-8/` | Nine supporting reports + main report |
| `reports/phase-6/`, `reports/phase-7/` | Preserved historical reports |

### 3.5 Temporary Artifacts (Do Not Ship)

| Item | Classification | Reason |
|---|---|---|
| `C:\Users\joshi\ellixorrr-phase6-backups\working-tree-20261125T145144.zip` | Local-only backup | Outside repository; source-only, not a DB backup |
| `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase6-release-final-20261125T151100` | Local-only snapshot | Outside repository; immutable release input |
| `.env.local` | Local-only, gitignored | Never inspected, never committed |

### 3.6 Sensitive Exclusions

| Item | Exclusion reason |
|---|---|
| `.env.local` | Gitignored; never inspected or printed |
| Real credentials, tokens, service-role keys | Never recorded in any report or artifact |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` values | Verified by hash only on staging; never printed |
| `NEXT_PUBLIC_APP_URL` values | Verified by hash only on staging; never printed |
| `NEXT_PUBLIC_SUPABASE_URL` values | Verified by hash only on staging; never printed |

---

## 4. Release Manifest Reconciliation

| Phase | Manifest | Status |
|---|---|---|
| Phase 6 | `reports/phase-6/RELEASE_MANIFEST.md` | 407 files, verified locally, 0 missing/extra/hash mismatches/secret hits |
| Phase 7 | `reports/phase-7/RELEASE_INPUT_VERIFICATION.md` | Release inputs verified before provisioning |
| Phase 8 | Not yet created | Release manifest not updated in Phase 8 (no commit/push performed) |

**Overlay archive:** Reconstructed from seven base64 environment chunks with expected decoded length `66792` and SHA-256 `DEDC3660548EF96F187B5781088AE1D169B2198F649F8C3F0EAB370DC111A4AA`.

**Build command (Render, verbatim):**
```sh
for v in PHASE7_SOURCE_OVERLAY_B64 PHASE7_SOURCE_OVERLAY_B64_02 PHASE7_SOURCE_OVERLAY_B64_03 PHASE7_SOURCE_OVERLAY_B64_04 PHASE7_SOURCE_OVERLAY_B64_05 PHASE7_SOURCE_OVERLAY_B64_06 PHASE7_SOURCE_OVERLAY_B64_07; do printf %s "$(printenv "$v")"; done | base64 -d | tar -xJf - && printf %s "$PHASE7_PUBLIC_LLMS_B64" | base64 -d > public/llms.txt && corepack pnpm install --frozen-lockfile && corepack pnpm build
```

**Start command (Render, verbatim):**
```sh
./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT
```

---

## 5. Release Version Proposal

| Component | Proposed version |
|---|---|
| Application | `1.0.0-phase8` (proposed, not tagged) |
| Migration schema | `003_security_hardening` |
| Release snapshot | `phase6-final-release` (immutable) |

No tag was created. No version was committed.

---

## 6. Proposed Commit Breakdown (Not Executed)

| Commit | Scope | Files |
|---|---|---|
| 1 | Release infrastructure | `reports/phase-8/` (9 supporting reports + main report) |
| 2 | Checklist append | `PRODUCTION_READINESS_CHECKLIST.md` |
| 3 | README update (if required) | `README.md` |

No commits were made. This breakdown is proposed only.

---

## 7. Source Validation Results

| Gate | Result | Evidence |
|---|---|---|
| `npx tsc --noEmit` | Exit 0, no diagnostics | Run 2026-11-25 |
| `npx eslint src/ tests/` | Exit 0, no diagnostics | Run 2026-11-25 |
| `npx vitest run` | Exit 0, 11 files, 87 tests passed | Run 2026-11-25, 733ms |
| `npx next build` | Exit 0, 44/44 static pages, 20 app routes plus Proxy | Run 2026-11-25 |

All local gates passed against the current uncommitted working tree.

---

## 8. Deployment-Input Checksum

| Item | Value |
|---|---|
| Snapshot identity | `master` / `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` |
| Snapshot file count | 407 / 407 |
| Snapshot hash mismatches | 0 |
| Snapshot secret hits | 0 |
| Overlay decoded length | 66,792 bytes |
| Overlay SHA-256 | `DEDC3660548EF96F187B5781088AE1D169B2198F649F8C3F0EAB370DC111A4AA` |
| Source backup SHA-256 | `C5835FA2FCA5B6524C71B34F1032C568618D2F1503878AA2FB44F13FF20D4835` |

---

## 9. Rollback Reference

| Reference | Value |
|---|---|
| Staging live deploy | `dep-dc3d5lbrjlhs73fi0k0g` |
| Staging service | `srv-dc3cneajnfac73acrk4g` |
| Staging URL | `https://ellixorrr-staging.onrender.com` |
| Render rollback support | Supported on Free tier (limited to 2 most recent previous deploys) |
| Rollback buttons | Visible on 3 failed deploy rows; no rollback performed |
| Previous known-good deploy | None (all 3 previous deploys failed) |
| Database rollback | No backup/restore rehearsal performed |

**Rollback reference:** The staging service can be rolled back to the live deploy `dep-dc3d5lbrjlhs73fi0k0g` via the Render Dashboard. No production rollback reference exists (no production deploy was performed).

---

## 10. Release Notes (Proposed, Not Committed)

Phase 8 — Operational Hardening:
- Staging service revalidated: `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g` at `https://ellixorrr-staging.onrender.com`, live deploy `dep-dc3d5lbrjlhs73fi0k0g`.
- Supabase staging revalidated: `ellixorrr-staging` / `tlqyxrrcsnqqprfufcjy`, migration `001` → `003`, 30/30 security assertions PASS.
- Local gates: tsc, eslint, vitest (87 tests), next build all pass.
- Password reset email delivery: app-side verified, end-to-end delivery blocked (no custom SMTP, no controlled inbox).
- Database backup/restore: blocked (free tier, no backups/PITR, no local DB tooling, Docker failed).
- Monitoring: Render Logs/Events/Metrics observed, no alert channels configured, SLOs proposed but not measured.
- Rollback: supported but not rehearsed (no known-good previous deploy).
- Metadata: production-domain references remain in staging llms.txt (5), robots.txt (1), sitemap.xml (15).
- Production: read-only audit only, remains `NOT READY`.
- No production changes, no purchases, no commits.

---

## 11. Reproducibility

| Aspect | Status |
|---|---|
| Release input reproducibility | Verified locally — Phase 6 snapshot (407 files, hash-verified) can be reconstructed independently |
| Local-only file dependency | Five runtime-critical untracked files identified; present in snapshot and working tree |
| External dependency | Render overlay environment variables required for deployment; values are secrets, never recorded |
| Fresh `HEAD` clone sufficiency | No — omits five runtime-critical untracked files; snapshot required |

---

## 12. Conclusion

Git inventory, release manifest, file classification, checksums, rollback reference, and release notes are reconciled. No commit, push, or tag was performed. The release handoff is reviewable but not finalized.

**Phase 7 status:** Complete — release inventory reconciled, handoff prepared, not committed.