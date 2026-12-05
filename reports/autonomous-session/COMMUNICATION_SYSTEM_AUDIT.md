# Communication System Audit — Ellixorrr Autonomous Session

**Date:** 2026-11-27  
**Session:** OpenCode → ChatGPT via CUA driver  
**Status:** Discovery phase — communication test 013 not yet executed

## 1. Actual CUA integration

The connected integration is **Cua Driver** (Windows), exposed via two namespaces:

- `tools["cua-driver"].*` — Windows UIA/CDP browser and desktop automation
- `tools.cua.*` — sandbox/remote computer shell (not the active local route)

The driver runs on this Windows host (`platform: windows`) and inspects/acts on native windows via UIA (accessibility tree) and pixel coordinates, plus CDP where available.

## 2. Available tools

| Tool | Capability | Notes |
|------|-----------|-------|
| `cua-driver.page` | `get_text`, `query_dom`, `click_element`, `insert_text`, `type_keystrokes`, `execute_javascript` | Legacy browser compat. Mutating actions require `CUA_DRIVER_ENABLE_LEGACY_PAGE_MUTATIONS=1` daemon restart. `execute_javascript` previously refused with `legacy page mutation is unbounded ...`. Read-only `get_text` and `query_dom` available by default. |
| `cua-driver.get_window_state` | UIA tree walk + screenshot per HWND; element tokens `snapshot_id:N`; diff reads via `since` | Tokens stale after any newer read of the same window. Must re-read before each action. |
| `cua-driver.get_browser_state` | Browser bind/snapshot (CDP target correlation, DOM refs, semantic v2) | Requires `browser_prepare` attachment first; refuses with `browser_consent_required` / `browser_requires_setup` if not attached. |
| `cua-driver.browser_prepare` | Attach to existing Chrome/Edge/Brave profile | Explicit existing-profile attachment; follows runtime permission mode; may refuse with `background_unavailable` or require `delivery_mode:"foreground"`. |
| `cua-driver.clipboard_write` / `clipboard_read` | System clipboard text/image/file URL | Verified working path for clipboard transfer. |
| `cua-driver.run_steps` | Ordered actions (click, double_click, right_click, set_value, type_text, press_key, hotkey, scroll, drag, move_cursor) with wait/expect checks | Tokens must come from a preceding `get_window_state` read in the same batch; one `observe` read at end. |
| `cua-driver.run_script` | Loop/condition/batch JavaScript over `cua` API | Sandboxed; 32 MiB heap; max 120 s. |
| `cua-driver.get_accessibility_tree` | Fast desktop discovery: processes + visible windows with bounds and pid | Used to enumerate windows before `get_window_state`. |
| `cua-driver.get_config`, `check_permissions`, `get_recording_state`, `get_guide` | Read-only config/discovery | `get_guide(topic:"browser")` etc. |
| PowerShell `Get-Clipboard` / `Set-Clipboard` | Local OS clipboard | Confirmed available on this Windows host. |

## 3. Tool limitations

- **UIA element tokens are single-use per window snapshot.** A new `get_window_state` of the same window invalidates previous tokens. Must obtain fresh state immediately before each element action.
- **`execute_javascript` is refused** (legacy page mutation unbounded; requires trusted launch-time risk acceptance). Do not use for page mutation.
- **CDP/browser attachment** requires `browser_prepare` and may return `browser_consent_required`. Not assumed to be available.
- **Clipboard write** replaces system clipboard; must be read back and hash-verified before assuming transfer.
- **No built-in tab enumeration** independent of UIA/CDP; tabs are discovered via `get_window_state` tree or `get_browser_state` after attachment.
- **No built-in "switch tab"** primitive; tab selection is done by clicking the tab element (UIA token or pixel coordinate) in the browser window.
- **No paste-into-contenteditable guarantee**; `insert_text`/`type_keystrokes` require DOM focus; UIA click may not focus Chromium's composer reliably.
- **Previous workflow**: pid `2236`, window_id `591430` was used with `page.get_text` targeting URL `6b05cf88-81a8-83ee-9a8e-7d8538d6954f`. That pid/window may or may not still be valid this session.

## 4. Browser access status

- Golden DP (`joshiakash1209@gmail.com`): Render — not yet verified this session.
- Purple DP (`joshiakash1712@gmail.com`): Supabase — not yet verified this session.
- ChatGPT protected tab: `https://chatgpt.com/c/6b05cf88-81a8-83ee-9a8e-7d8538d6954f`, title `Video Data Analysis` — must be positively identified via `get_accessibility_tree` / `get_window_state` before any interaction.
- Elixor / Ellic: must never be opened.

## 5. Clipboard support

- `cua-driver.clipboard_write` (text) — available.
- `cua-driver.clipboard_read` (include_text) — available.
- PowerShell `Set-Clipboard` / `Get-Clipboard` — confirmed available.
- **Recommended method:** write handoff text to clipboard via `clipboard_write`, read back via `clipboard_read` + PowerShell hash, compare char count and SHA-256 against source file before paste.

## 6. Tab and window switching support

- Window enumeration: `cua-driver.get_accessibility_tree` (fast discovery) then `cua-driver.get_window_state` (full UIA tree per HWND).
- Tab switching within a browser: no dedicated primitive; must click the tab element by role/name via `run_steps` targeting a fresh UIA read, or use pixel click after zoom.
- Window focus: `run_steps` with `delivery_mode:"foreground"` escalation if background input is dropped.

## 7. Consent requirements

- `browser_prepare` with `strategy:{kind:"existing_profile"}` may refuse with `browser_consent_required`.
- `execute_javascript` refused previously for legacy page mutation.
- **Policy:** do not bypass consent; do not repeatedly invoke rejected methods; use supported visible UI interaction; otherwise save handoff for manual transfer.

## 8. Recommended communication method

Given the limitations above, the recommended reliable path for OpenCode → ChatGPT is:

1. Write handoff text to system clipboard via `cua-driver.clipboard_write`.
2. Read it back via `cua-driver.clipboard_read` + PowerShell; verify char count and SHA-256 against `handoff-013.md`.
3. Obtain fresh `get_window_state` of the ChatGPT window (pid/window from `get_accessibility_tree`).
4. Click the ChatGPT composer input field by role/name via `run_steps` (fresh token, immediate action).
5. Paste clipboard content into the focused composer (attempt `insert_text` via `page` if CDP focus is established; otherwise rely on OS paste after focusing).
6. Submit via `press_key:{key:"return"}` or click the send button.
7. Re-read the window and `page.get_text` to verify the user bubble appears with the handoff ID.

For ChatGPT → OpenCode:

1. Wait for `Response complete`.
2. `page.get_text` on the ChatGPT window; isolate the last `ChatGPT said:` segment up to `Feedback`.
3. Save as `response-013.md`; hash-verify length.
4. Transfer into OpenCode task context.

If clipboard-to-browser paste proves unreliable, fall back to `type_keystrokes` character-by-character into a focused composer, or save the handoff and report the exact limitation for manual transfer.
