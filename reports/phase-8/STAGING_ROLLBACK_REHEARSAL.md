# Ellixorrr Phase 8 — Staging Deployment Rollback Rehearsal

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging Render service:** `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g`  
**Staging URL:** `https://ellixorrr-staging.onrender.com`  
**Evidence boundary:** Render dashboard UIA reads (deploys page observed), official Render documentation retrieved 2026-11-25, repository reads. No rollback was triggered, no production resource touched, no purchase made.

---

## 1. Purpose

Perform a controlled staging deployment rollback rehearsal, or document the exact blocker preventing one. Verify that rollback is supported by the actual Render service and that the previous known-good deployment is identifiable.

---

## 2. Rollback Preflight

### 2.1 Current Staging Deployment

| Property | Value | Evidence |
|---|---|---|
| Live deploy ID | `dep-dc3d5lbrjlhs73fi0k0g` | Render Dashboard deploys page |
| Commit | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` | Render Dashboard deploy row |
| Trigger | "chore: add request-scoped Supabase transport diagnostics TRIGGER Environment updated" | Render Dashboard deploy row |
| Duration | 1m 33s | Render Dashboard deploy row |
| Deployed | Approximately 3h ago (2026-11-25) | Render Dashboard deploy row |
| Status | `Live` | Render Dashboard deploy row |

### 2.2 Previous Known-Good Deployment

No previous known-good deployment exists. The deploy history shows:

| Deploy ID | Status | Duration | Commit | Deployed | Rollback button |
|---|---|---|---|---|---|
| `dep-dc3d5lbrjlhs73fi0k0g` | Live | 1m 33s | 1c8ebf2 | ~3h ago | N/A (live) |
| `dep-dc3cv268bjmc73fb793g` | Failed | 10.3s | 1c8ebf2 | ~4h ago | Yes |
| `dep-dc3cu3flk1mc73eke51g` | Failed | 11.1s | 1c8ebf2 | ~4h ago | Yes |
| `dep-dc3cneqjnfac73acrl70` | Failed (first deploy) | 9.9s | 1c8ebf2 | ~4h ago | Yes |

All three failed deploys share the same commit (`1c8ebf2`) as the live deploy. The failures were caused by an invalid xz/tar archive from the concatenated overlay environment payload (root cause corrected in the live deploy). There is no previous successful deploy from a different commit to roll back to.

### 2.3 Database Schema Compatibility

| Check | Result |
|---|---|
| Current migration sequence | `001` → `003` applied on staging |
| Migration compatibility | All deploys use the same commit `1c8ebf2`, so the schema is identical across all deploy attempts |
| Database rollback | No backup/restore rehearsal performed; `001` and `003` cannot be automatically reversed from provider migration history |

### 2.4 Rollback Support on Render Free

Official Render documentation (retrieved 2026-11-25) states:

- Rollback starts a new deploy using the target deploy's build artifact.
- Dashboard-initiated rollback disables auto-deploys; API-initiated rollback does not.
- Rollback reuses target-deploy settings (start command, health-check path, Docker command, build artifact, instance count, environment variables).
- Rollback does not overwrite current service configuration (disks, compute plan, custom domains, static headers/redirects).
- Rollback does not roll back disks, compute plan, custom domains, or underlying platform changes.
- Free web services support rollbacks only to the **two most recent previous deploys**.
- Hobby retains 5 builds.

**Render rollback capability:** Supported on the staging service. Rollback buttons are visible on failed deploy rows. However, free-tier rollback is limited to the two most recent previous deploys, and there is no previous successful deploy from a different commit to roll back to.

---

## 3. Rollback Rehearsal — NOT Performed (Blocker)

| Rehearsal step | Status | Reason |
|---|---|---|
| Identify current deployment | Verified | `dep-dc3d5lbrjlhs73fi0k0g`, live |
| Identify previous known-good deployment | Not available | All 3 previous deploys failed; none is a known-good target from a different commit |
| Verify database backup before rollback | Not performed | No staging database backup exists (see Phase 2 report) |
| Confirm database compatibility | Verified | All deploys use commit `1c8ebf2`; schema is identical |
| Trigger rollback to known-good deploy | Not performed | No rollback action was triggered; no previous successful deploy exists |
| Verify application startup after rollback | Not performed | No rollback executed |
| Verify critical routes after rollback | Not performed | No rollback executed |
| Verify database connectivity after rollback | Not performed | No rollback executed |
| Verify customer/admin login after rollback | Not performed | No rollback executed |
| Verify contact workflow after rollback | Not performed | No rollback executed |
| Restore intended current staging release | N/A | No rollback was performed to reverse |

**Blocker:** No previous known-good deployment exists to roll back to. All three previous deploys failed with the same commit as the live deploy. Rolling back to a failed deploy would not produce a known-good state. A rollback rehearsal requires either:
1. A previous successful deploy from a different commit (none exists), or
2. A controlled test deployment that is intentionally broken and then rolled back (would require introducing arbitrary code changes, which is prohibited).

**Minimum action to unblock:** Create a known-good staging deploy (e.g., by redeploying the current snapshot or a different verified commit), then perform a rollback test. This would require triggering a new deploy, which may be outside the current phase boundary if it changes the staging service state.

**Consequence:** Deployment rollback has not been rehearsed. This is an acceptance criterion gap.

---

## 4. Documented Rollback Path (Not Tested)

A theoretical rollback path exists:

1. On the Render Dashboard, navigate to the service's Deploys page.
2. Select the live deploy (`dep-dc3d5lbrjlhs73fi0k0g`).
3. Click Rollback and confirm.
4. Render starts a new deploy using the target deploy's build artifact.
5. Auto-deploys are disabled (dashboard-initiated rollback).
6. Verify the new deploy succeeds and the application is healthy.

This path is **documented, not tested**. No rollback was performed, no recovery time was measured, and no application health was verified after a rollback.

---

## 5. Conclusion

Rollback is supported by the Render staging service (free tier, limited to two most recent previous deploys), but no rollback rehearsal was performed because no previous known-good deployment exists. All previous deploys failed with the same commit as the live deploy.

**Phase 4 status:** Blocked — no known-good previous deploy to roll back to; rollback not rehearsed.