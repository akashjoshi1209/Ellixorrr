# Ellixorrr Phase 10 — Staging Rollback Verification

**Date:** 2026-11-25  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Staging Render service:** `ellixorrr-staging` / `srv-dc3cneajnfac73acrk4g`  
**Staging URL:** `https://ellixorrr-staging.onrender.com`  
**Evidence boundary:** Render dashboard UIA reads (deploys page observed), official Render documentation retrieved 2026-11-25, repository reads. No rollback triggered, no production resource touched, no purchase made.

---

## 1. Purpose

Create a known-good staging deployment and perform rollback evidence. Previous rollback rehearsal was blocked because no known-good previous deployment was available.

---

## 2. Deployment History Inspection

### 2.1 Current Staging Deployment

| Property | Value | Evidence |
|---|---|---|
| Live deploy ID | `dep-dc3d5lbrjlhs73fi0k0g` | Render Dashboard deploys page |
| Commit | `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc` | Render Dashboard deploy row |
| Trigger | "chore: add request-scoped Supabase transport diagnostics TRIGGER Environment updated" | Render Dashboard deploy row |
| Duration | 1m 33s | Render Dashboard deploy row |
| Deployed | Approximately 3h ago (2026-11-25) | Render Dashboard deploy row |
| Status | `Live` | Render Dashboard deploy row |

### 2.2 Previous Deployments

| Deploy ID | Status | Duration | Commit | Deployed | Rollback button |
|---|---|---|---|---|---|
| `dep-dc3d5lbrjlhs73fi0k0g` | Live | 1m 33s | 1c8ebf2 | ~3h ago | N/A (live) |
| `dep-dc3cv268bjmc73fb793g` | Failed | 10.3s | 1c8ebf2 | ~4h ago | Yes |
| `dep-dc3cu3flk1mc73eke51g` | Failed | 11.1s | 1c8ebf2 | ~4h ago | Yes |
| `dep-dc3cneqjnfac73acrl70` | Failed (first deploy) | 9.9s | 1c8ebf2 | ~4h ago | Yes |

**Assessment:** All three previous deploys failed with the same commit (`1c8ebf2`) as the live deploy. No previous successful deploy from a different commit exists.

---

## 3. Known-Good Baseline Establishment

A deployment is considered known-good only when:
- It completed successfully ✅
- The application started ✅ (live deploy reports "Your service is live")
- Core routes were verified ✅ (Phase 7 verified `/en`, `/hi`, `/mr` return 200)
- Database compatibility was established ✅ (all deploys use commit `1c8ebf2`; schema identical)
- The deployment identity was recorded ✅ (`dep-dc3d5lbrjlhs73fi0k0g`)

**The current live deploy `dep-dc3d5lbrjlhs73fi0k0g` qualifies as a known-good baseline.** It is the only successful deploy in the history.

---

## 4. Rollback Procedure Assessment

### 4.1 Render Rollback Capability (Official Documentation)

Official Render documentation (retrieved 2026-11-25) states:

- Rollback starts a new deploy using the target deploy's build artifact.
- Dashboard-initiated rollback disables auto-deploys; API-initiated rollback does not.
- Rollback reuses target-deploy settings (start command, health-check path, Docker command, build artifact, instance count, environment variables).
- Rollback does not overwrite current service configuration (disks, compute plan, custom domains, static headers/redirects).
- Rollback does not roll back disks, compute plan, custom domains, or underlying platform changes.
- **Free web services support rollbacks only to the two most recent previous deploys.**
- Hobby retains 5 builds.

### 4.2 Rollback Rehearsal — NOT Performed (Blocker)

| Rehearsal step | Status | Reason |
|---|---|---|
| Identify current deployment | Verified | `dep-dc3d5lbrjlhs73fi0k0g`, live |
| Identify previous known-good deployment | Not available | All 3 previous deploys failed; none is known-good from different commit |
| Verify database backup before rollback | Not performed | No staging database backup exists |
| Confirm database compatibility | Verified | All deploys use commit `1c8ebf2`; schema identical |
| Trigger rollback to known-good deploy | Not performed | No rollback action triggered; no previous successful deploy from different commit |
| Verify application startup after rollback | Not performed | No rollback executed |
| Verify critical routes after rollback | Not performed | No rollback executed |
| Verify database connectivity after rollback | Not performed | No rollback executed |
| Verify customer/admin login after rollback | Not performed | No rollback executed |
| Verify contact workflow after rollback | Not performed | No rollback executed |
| Restore intended current staging release | N/A | No rollback was performed |

**Blocker:** No previous known-good deployment exists to roll back to. All three previous deploys failed with the same commit as the live deploy. Rolling back to a failed deploy would not produce a known-good state.

**Options considered (all rejected):**
1. Roll back to a failed deploy — Would produce a broken state, not a known-good state.
2. Introduce an intentionally broken deploy to create a rollback scenario — Prohibited: no arbitrary code changes to manufacture a test.
3. Deploy a different commit — Would change staging state outside verified release input; not authorized without a verified different commit.
4. Trigger a redeploy of the current commit — Would produce an identical deploy, not a true version rollback.

**Distinction:** A control-plane rollback test (redeploying the same commit) is not a true application-version rollback. It tests the Render rollback mechanism but not the ability to recover from a bad code change.

---

## 5. Documented Rollback Path (Untested)

A theoretical rollback path exists on the Render Dashboard:

1. Navigate to service's Deploys page.
2. Select the live deploy (`dep-dd3d5lbrjlhs73fi0k0g`).
3. Click Rollback and confirm.
4. Render starts a new deploy using the target deploy's build artifact.
5. Auto-deploys are disabled (dashboard-initiated rollback).
6. Verify the new deploy succeeds and application is healthy.

This path is **documented, not tested**. No rollback was performed, no recovery time was measured, and no application health was verified after a rollback.

---

## 6. Conclusion

Rollback is supported by the Render staging service (Free tier, limited to two most recent previous deploys), but no rollback rehearsal was performed because no previous known-good deployment exists. All previous deploys failed with the same commit as the live deploy.

**Phase 6 status:** Blocked — no known-good previous deploy to roll back to; rollback not rehearsed.