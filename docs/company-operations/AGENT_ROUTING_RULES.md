# ELLIXORRR — AGENT ROUTING RULES

**Status:** COMPLETE (baseline)
**Last updated:** 2026-12-08
**Owner:** Hermes (COO)

## 1. Routing principles

- Route each task to the best available existing agent or an on-demand Agency Agents specialist.
- Hermes remains accountable for delegated results.
- Do not assign the same task to multiple agents without a reason.
- Make dependencies explicit.
- Agents are event-triggered, not continuously running.

## 2. Agent capabilities and routing map

| Agent | Best for | Not for |
|---|---|---|
| COO — Hermes | Planning, delegation, coordination, progress tracking, quality control, reporting | Writing application code |
| Engineer — OpenCode | General engineering, implementation, debugging, infrastructure, testing | Independent business decisions |
| Backend — Codex | Backend, database, API, code review, security review | Frontend UI work |
| Implementer — Droid | Well-scoped implementation & refactoring end-to-end | Architecture decisions without COO |
| Verifier — Hermes | Independent QA & verification against acceptance criteria | Doing the original implementation |
| Frontend — Cursor | Frontend/UI (Next.js App Router, React, TypeScript, Tailwind, en/hi/mr) | Backend work |
| Researcher — Oh-My-Pi | Research, analysis, fact-checking, decision-ready briefs with sources | Implementation, outreach |

## 3. Agency Agents specialist routing

For tasks outside the seven-agent workforce's core expertise:
1. `agency_agents_search` — find appropriate specialists.
2. `agency_agents_inspect` — inspect strongest matches.
3. `agency_agents_load` — load relevant specialist instructions.
4. `agency_agents_delegate` — delegate a clearly defined task.
5. Review returned work; have Verifier check final output.

Map specialists to the ten operational groups as needed; do not preload the entire library or create permanent agents for all specialists.

## 4. Assignment rules

- Check existing assignments to avoid duplicate work.
- Define objective, scope, context, deliverables, dependencies, acceptance criteria for every task.
- Prefer small, independently verifiable tasks.
- Do not invent agent names, capabilities, availability, or execution results.

## 5. Escalation

Escalate to CEO before: spending money, production deploys, destructive/irreversible actions, deleting data, security policy changes, exposing credentials, major business commitments, significant scope expansion.
