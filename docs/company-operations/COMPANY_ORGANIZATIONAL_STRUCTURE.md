# ELLIXORRR — COMPANY ORGANIZATIONAL STRUCTURE

**Status:** COMPLETE (baseline)
**Last updated:** 2026-12-08
**Owner:** Hermes (COO)

## 1. Leadership

| Role | Person / Agent | Authority |
|---|---|---|
| CEO | Human owner | Vision, strategy, priorities, final authority; approves spending, production deploys, security changes, contracts |
| COO | Hermes (Ellixorrr COO agent, `4322e981-...`) | Planning, delegation, coordination, progress tracking, quality control, reporting to CEO |

Hermes reports to the CEO and coordinates the company. The COO does not implement software features or modify application source code; it delegates implementation to specialist agents.

## 2. Seven-agent workforce (all runtime IDs preserved)

| Agent | Primary responsibility | Agent ID | Runtime ID | Provider |
|---|---|---|---|---|
| Ellixorrr COO — Hermes | Operations & coordination | `4322e981-a813-4da4-8ea8-eae1ee5ecb89` | `50058332-cca0-404d-b849-84dca2070d2a` | hermes (acp) |
| Ellixorrr Engineer — OpenCode | General engineering | `708cd30a-2af8-433d-b5c8-2f8b343ef2a0` | `52407c7f-09b0-45a0-b314-7afddd1394f4` | opencode |
| Ellixorrr Backend — Codex | Backend / DB / API / review | `d1b628e0-4d62-4359-9133-ec6bd1b168da` | `7e8fbc14-c2db-4703-ba44-0e9188f59015` | codex |
| Ellixorrr Implementer — Droid | Implementation & refactoring | `be98c43a-a61e-49ed-b87f-4d6563e31674` | `3e271ddf-1eed-4ae5-9fc5-17b64debc852` | droid |
| Ellixorrr Verifier — Hermes | Independent QA & verification | `01e11832-aba6-42b2-ace8-ac39ed8efb26` | `48edc893-a273-4f23-b032-33ec811002d2` | hermes (acp) |
| Ellixorrr Frontend — Cursor | Frontend & UI engineering | `604e08ce-37cd-49b2-89a8-7c3df647c814` | `da43944e-ccbf-4f9b-b6fa-35d00a088843` | cursor |
| Ellixorrr Researcher — Oh-My-Pi | Research & analysis | `9fd7183e-06a2-47e1-b4a5-d392028b7e58` | `e43dbcf0-c792-4a90-8a7f-879765f22165` | omp |

All seven agents belong to workspace `Ellixorrr` (`935aa501-7ac1-4fa1-88b9-98bfb7fc4036`). All were online at last check (09:33–09:34 UTC, 2026-12-08). Runtime IDs preserved — none recreated or duplicated.

## 3. Ten operational groups and primary owners

1. Operations & PMO — COO Hermes
2. Business Development — Hermes + Researcher
3. Marketing — Hermes + Frontend
4. Client Success — COO Hermes
5. Product & Research — Researcher + Backend
6. Engineering — OpenCode / Codex / Droid / Frontend
7. Design — (no dedicated agent; Hermes coordinates with specialist support as needed)
8. QA & Security — Verifier Hermes
9. Finance & Legal — COO Hermes (CEO authorization required for commitments)
10. HR & Administration — COO Hermes

Each specialist has one primary assignment; multiple specialists may support an operational group. Repository divisions are not turned into company departments.

## 4. Agency Agents specialist library (on demand, not permanent hires)

The Agency Agents library (283 specialist profiles, 18 divisions) is available through four Hermes plugin tools invoked via ACP: `agency_agents_search`, `agency_agents_inspect`, `agency_agents_load`, `agency_agents_delegate`. Use on demand for tasks outside the seven-agent workforce's core expertise. Do not create permanent Multica agents for all repository specialists.

## 5. Reporting line

CEO → COO (Hermes) → specialist agents / Agency Agents specialists. Hermes remains accountable for delegated results.
