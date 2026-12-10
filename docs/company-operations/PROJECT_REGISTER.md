# ELLIXORRR — PROJECT REGISTER

**Status:** COMPLETE (baseline — project inventory in progress)
**Last updated:** 2026-12-08
**Owner:** Hermes (COO)

## 1. How to use

For every project, record: business objective, current state, intended users, technical stack, repository and workspace, existing functionality, missing functionality, known bugs, security issues, dependencies, milestones, next actions, acceptance criteria, responsible agent, verification results.

Completion requires actual acceptance criteria to pass — not merely that code compiles.

## 2. Prioritization

- P0: Active production outages; data loss risks; critical security vulnerabilities; failures affecting existing paying clients.
- P1: Contractual/client delivery commitments; important incomplete business functionality; blockers preventing a project from being used.
- P2: Sales opportunities; revenue-generating improvements; important product milestones.
- P3: Internal improvements; new experimental features; nice-to-have enhancements.

Do not distribute every agent across unrelated low-priority projects. Finish high-value work before opening too many parallel initiatives.

## 3. Known project / product areas (inventory — VERIFIED via ELLI-41)

All eight project areas were verified under ELLI-41 (OpenCode findings + COO independent verification). Every "unknown" correctly names where evidence was not found; nothing was invented.

| # | Project | Status | Evidence source | Review status | Intended users | Technical stack | Repository / workspace | Responsible agent | Next action |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Ellixorrr company website | **active** | package.json (v0.1.0), git log a005023/1c8ebf2/b9f3e1a, Next.js 16.4.6 + Supabase | Verified (ELLI-41 done) | Public visitors, customers, admins | Next.js 16, React 19, TypeScript, Tailwind 4, Supabase | `C:\Users\joshi\ellixorrr`, github.com/akashjoshi1209/Ellixorrr | COO (project lead) / OpenCode (Engineering) | CEO picks ELLI-36 option A/B/C; then apply ELLI-35 patch set |
| 2 | Joshi Couriers operational portal + DB migration | **active** | README, React 19 + Firebase + Vite, git log; two divergent checkouts | Verified (ELLI-41 done) | Merchants/customers (Jalna→Partur corridor), admin/team | React 19, TypeScript, Vite, Tailwind 4, Express/PostgreSQL (Drizzle), GSAP | `C:\Users\joshi\github-repos\Joshi-Couriers` (canonical), `C:\Users\joshi\joshi-couriers` (older static, not connected to live project) | None assigned in Multica | Confirm authoritative checkout; run ELLI-40 (done); independently re-verify production URL/tests if release is claimed |
| 3 | Alan — local-first AI assistant | **active** | requirements.txt, README, git log b090e38 (Phase 22) | Verified (ELLI-41 done) | Single local user (personal assistant) | Python 3.12+, PySide6 desktop, Ollama/local or cloud models | `C:\Work\Alan`, github.com/akashjoshi1209/Alan | None assigned in Multica | Live inference + desktop visual verification on a display machine |
| 4 | Ellix Connect billing SaaS | **unknown** | Two divergent trees; Tree A missing README, Tree B has README + 4 modified files | Verified (ELLI-41 done) | Local retailers/supermarkets/small businesses | React 19, TypeScript, Vite, Tailwind 4, Firebase Auth/Firestore, Express, Razorpay/Gemini | `C:\Work\Ellix-Connect` (no README), `C:\Users\joshi\Github\Ellic` (README present, 46 uncommitted files) | None assigned in Multica | COO to declare authoritative tree; commit or discard 46-file delta; then decide active/abandoned |
| 5 | TTOS v2 restaurant QR ordering | **unknown** | No repo on either GitHub account; no local directory; no Multica issue/doc | Verified (ELLI-41 done) | No evidence found | No evidence found | No evidence found | None assigned in Multica | CEO/COO to supply repo path or confirm project exists elsewhere |
| 6 | SD Tuition App | **unknown** | My-Tution exists (Kotlin/Android, git log 1c66168); "SD Tuition" identity unconfirmed; grep "SD Tuition" = no matches | Verified (ELLI-41 done) | Tuition/coaching institutes | Kotlin/Android, Firestore | `C:\Users\joshi\projects\My-Tution`, github.com/joshiakash1712-dev/My-Tution | None assigned in Multica | Confirm whether SD Tuition = My-Tution (FSI); if yes, register and set status from release evidence |
| 7 | Eliy clothing brand | **unknown** | Brand guidelines images only; no code/repo found | Verified (ELLI-41 done) | No evidence found | No evidence found | No evidence found | None assigned in Multica | Confirm what deliverable Eliy needs (brand only vs store/app) and where its repo/assets of record live |
| 8 | Carpenter invoicing application | **unknown** | No repo, no local directory, no Multica issue/doc | Verified (ELLI-41 done) | No evidence found | No evidence found | No evidence found | None assigned in Multica | Supply repo path/URL, then re-verify |

**Review status:** All eight projects verified under ELLI-41 (done). Projects 1–3 confirmed active; projects 4–8 confirmed unknown (no evidence found, not assumed abandoned).

## 4. Client projects vs internal products

Distinguish client projects (delivered to a specific client) from internal products (Ellixorrr-owned). This split is now informed by ELLI-40 (no active client relationships found) and ELLI-41 (project inventory verified). Project #2 (Joshi Couriers) remains the only candidate client project, but its relationship status is `unverified` pending direct client contact.

## 5. Next actions

- Verify status of each project above against real repositories and Multica issues. (DONE — ELLI-41 complete)
- Mark active/abandoned/completed; do not duplicate a completed project or rebuild an existing system without a specific reason.
- Identify technical debt, pending security issues, missing features, external dependencies, delivery blockers. (See ELLI-41 findings for per-project gaps)
- CEO to decide on authoritative tree for Ellixorrr website (ELLI-36 blocked).
- COO to declare authoritative tree for Ellix Connect (46-file delta).
- Confirm SD Tuition identity (My-Tution FSI vs SD Tuition).
