# Phase 14 — Render Staging Preflight

## Date
2026-11-26

## Status

**Read-only inspection complete. No Render service configuration, environment variable, or deployment was changed.**

## Browser Method and Guardrails

- Browser: existing Golden DP Chrome window, `pid=21424`, `window_id=853998`.
- The protected ChatGPT tab remained open throughout. It was inspected read-only and confirmed at `https://chatgpt.com/c/6b05cf88-81a8-83ee-9a8e-7d8538d6954f` (tab title `Video Data Analysis`).
- Elixor and Ellic were never opened.
- Exact CDP attachment was refused: `browser_prepare` with `strategy={"kind":"existing_profile"}` returned that existing-profile attachment in standard mode requires `--grant existing-profile` or an embedding authorization host, and bounded mode requires a matching manifest.
- UIA/accessibility fallback was used. Two inline editors (Auto-Deploy and Branch) were opened read-only to inspect values/options and then closed with `Cancel`. `Save changes` was never clicked.
- `Show secret` was never clicked. No secret value was revealed, copied, hashed, or recorded.

## Staging Service Identity

| Field | Observed value |
|---|---|
| Service name | `ellixorrr-staging` |
| Service ID | `srv-dc3cneajnfac73acrk4g` |
| Render environment | Staging |
| Runtime | Node, Free instance |
| GitHub source | `akashjoshi1209 / Ellixorrr` |
| Branch | `master` |
| Last successfully deployed commit | `1c8ebf2` |
| Live URL | `https://ellixorrr-staging.onrender.com` |
| Root directory | Empty |
| Pre-deploy command | Empty |
| Build filters | Empty |
| Git credentials shown | `joshiakash1209@gmail.com (you)` |

## Current Deployment Observed

- Latest deploy shown on the staging Deploys page: `chore: add request-scoped Supabase transport diagnostics`
- Trigger: `Environment updated`
- Duration: `1m 10s`
- Commit: `1c8ebf2`
- Deployed: `22h ago` by `you`
- The staging deploy currently uses `master`, not the new release branch.

## Auto-Deploy

- Setting label: `Auto-Deploy`
- Description shown: "By default, Render automatically deploys your service whenever you update its code or configuration. Disable to handle deploys manually."
- Selected option observed in the open inline editor: **`On Commit`** (`selected=true`; alternatives `After CI Checks Pass` and `Off` were unselected).
- The editor was cancelled. Final read-only state showed no editor open.

## Build and Start Commands

Exact staging build command observed:

```sh
for v in PHASE7_SOURCE_OVERLAY_B64 PHASE7_SOURCE_OVERLAY_B64_02 PHASE7_SOURCE_OVERLAY_B64_03 PHASE7_SOURCE_OVERLAY_B64_04 PHASE7_SOURCE_OVERLAY_B64_05 PHASE7_SOURCE_OVERLAY_B64_06 PHASE7_SOURCE_OVERLAY_B64_07; do printf %s "$(printenv "$v")"; done | base64 -d | tar -xJf - && printf %s "$PHASE7_PUBLIC_LLMS_B64" | base64 -d > public/llms.txt && corepack pnpm install --frozen-lockfile && corepack pnpm build
```

Exact staging start command observed:

```sh
./node_modules/.bin/next start --hostname 0.0.0.0 --port $PORT
```

The overlay decode/extract and `llms.txt` write are the obsolete configuration candidate. They must not be removed until a deploy from the real GitHub branch proves they are no longer needed, and only with separate explicit authorization.

## Existing Source-Overlay Configuration

Twelve masked environment-variable keys were visible on the staging Environment page:

1. `NEXT_PUBLIC_APP_URL`
2. `NEXT_PUBLIC_SITE_URL`
3. `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. `NEXT_PUBLIC_SUPABASE_URL`
5. `PHASE7_PUBLIC_LLMS_B64`
6. `PHASE7_SOURCE_OVERLAY_B64`
7. `PHASE7_SOURCE_OVERLAY_B64_02`
8. `PHASE7_SOURCE_OVERLAY_B64_03`
9. `PHASE7_SOURCE_OVERLAY_B64_04`
10. `PHASE7_SOURCE_OVERLAY_B64_05`
11. `PHASE7_SOURCE_OVERLAY_B64_06`
12. `PHASE7_SOURCE_OVERLAY_B64_07`

Every value was displayed as masked bullets. No value was exposed or recorded.

## Branch Selectability

- Current staged value: `master`.
- The Branch inline editor was opened read-only.
- The `Branch options` list contained exactly `master` (selected) and `main`.
- **`staging-release` was not present** in the dropdown. This is expected because the remote branch does not exist yet (`REMOTE_STAGING_RELEASE_EXISTS=False`).
- The editor was cancelled without selecting a different branch and without saving.

Safe selection therefore requires: push `staging-release` first, refresh the Render settings page, confirm `staging-release` appears in the Branch options, and only then select it. No branch was changed in this preflight.

## Production Confirmation

| Field | Observed value |
|---|---|
| Service name | `Ellixorrr` |
| Service ID | `srv-dc21gqd6e07s73em9k1g` |
| Render environment | Production |
| Branch | `master` |
| Deployed commit | `1c8ebf2` |
| Live URL | `ellixorrr.dpdns.org` |

Production was inspected read-only only. Only masked environment-variable keys were seen there as well; no values were revealed.

## No-Change Confirmation

No Save button was clicked, no environment variable was added/edited/removed, no build or start command was changed, no branch was changed, no manual deploy was triggered, and neither service was modified.
