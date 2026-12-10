# ELLIXORRR — RISK AND BLOCKER REGISTER

**Status:** COMPLETE (baseline)
**Last updated:** 2026-12-08
**Owner:** Hermes (COO)

## Format

| ID | Date raised | Risk / blocker | Severity | Owner | Status | Required action | Follow-up |
|---|---|---|---|---|---|---|---|

## 1. Startup reliability risks

| B-001 | 2026-12-08 | WSL does not auto-start on Windows user logon → COO Hermes (WSL runtime) would not come online after sign-in | High | Hermes (COO) | Mitigated | Added Windows Run key `EllixorrrWSLMultica` + startup script `C:\Users\joshi\scripts\start-ellixorrr-wsl.ps1` | Verify after actual reboot/sign-in (reboot not yet performed per instructions) |
| B-002 | 2026-12-08 | Windows default CLI daemon PID metadata stale/inconsistent (`daemon.pid`=16904 no matching process; `daemon.status` reported crossed WSL PID 387) | Medium | Hermes (COO) | Documented, self-heals | No hardcoded PID; correct PID rewrites on next daemon start via Run-key autostart | Confirm on next sign-in that `daemon.status` reports correct PID |

## 2. Production-readiness risks

| B-003 | 2026-12-08 | Production: NOT READY / NO-GO; launch authorization NOT GRANTED | High | CEO | Open | CEO must authorize launch; Hermes prepares release candidate but does not deploy to production | Await CEO authorization |
| B-004 | 2026-12-08 | Live Supabase project, migrations, RLS, grants, triggers, auth callbacks, SMTP/templates, first-admin provisioning, monitoring, backups, restore capability — all unverified without external credentials | High | [authorized Supabase owner] | Blocked | Requires credentials; do not assume restorability or isolation | Obtain credentials / owner |
| B-005 | 2026-12-08 | Repository working tree uncommitted (49 modified tracked + 154 untracked). Fresh clone omits reports, scripts, tests, components, libraries, `.env.example`, QA evidence | Medium | Hermes (COO) | Open | Commit working tree (authorized) or at least back up critical uncommitted evidence | Determine commit authorization with CEO |

## 3. Business development risks

| B-006 | 2026-12-08 | Known clients (Suvarna Creations, Nirmal Family Clinic, Joshi Couriers) status unverified — cannot assume active customers | Medium | Hermes (COO) | Closed | Audited under ELLI-40 (Researcher report + COO independent verification). All three clients: no evidence of active engagements, none in codebase/Supabase/project register. Status set to "Unverified — no active relationship found." | Complete — B-006 resolved by ELLI-40 (done) |
| B-007 | 2026-12-08 | No approved pricing source; historical pricing provisional | Medium | CEO | Open | Verify pricing policy before quoting to any customer | CEO to approve pricing source |
| B-008 | 2026-12-08 | No approved legal/tax/financial policy; no SLA, response-time, or delivery-deadline commitments approved | Medium | CEO | Open | Do not imply or publish any such commitments | CEO authorization |

## 4. Agency Agents integration risks

| B-009 | 2026-12-08 | Agency Agents integration depends on WSL Hermes home config (`platform_toolsets.acp`, `tools.tool_search.enabled: off`). A Hermes release could overwrite it | Medium | Hermes (COO) | Protected | Treat as protected integration; back up + re-run ACP acceptance test after any Hermes change | Re-verify after Hermes updates |

## 5. Release risks

| B-010 | 2026-12-08 | ELLI-36 blocked: CEO decision required on authoritative tree (master vs staging-release) before release reconciliation (ELLI-35) can be executed | High | CEO | Open | CEO must pick Option A/B/C for ELLI-36; then ELLI-35 patch set can be applied; no production deploy without CEO approval | Await CEO decision on ELLI-36 |

## 6. Closed / resolved

| B-006 | 2026-12-08 | Known clients status unverified | Medium | Hermes (COO) | Closed | Audited under ELLI-40; all three clients unverified with no active relationship evidence | Resolved by ELLI-40 (done) |

## 6. Review cadence

Hermes reviews this register at every daily operating review and weekly business review. Blocked work does not halt independent work; record the blocker and continue elsewhere.
