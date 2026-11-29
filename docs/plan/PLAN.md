# Plan

## Status
Foundation done, except the Proposed Must items in Coverage (migration interview pending, 2026-11-29). Starter done: verified in the build session (Linux) and CI (GitHub Actions ubuntu-latest, run 46191693724, 2026-11-28); user machine (Node v26, 2026-11-28, user report): install, `pnpm dev`, two-tab test passed; check, test, build not run yet. Current epic: tooling (research); slices tooling/01–03 ready, not run yet.

## Record
| Item | Value |
|---|---|
| Docs of record | repo `docs/`, root `AGENTS.md`, `PLAN-MAP.md` — **Accepted** (V-13). claude.ai Project docs hold only a pointer. |
| Code | `deneslee/app-starter`, branch `main`; starter commit `2c7d2d1` (2026-11-28) |
| Last planning commit before the migration | `2b094e4` (2026-11-29) |

### Old → new IDs and paths
| Old | New |
|---|---|
| area, `docs/plan/areas/<x>.md` | epic, `docs/plan/epics/<x>/epic.md` |
| `docs/plan/README.md` | `docs/plan/PLAN.md`; starter decisions → epic.md (starter) |
| `docs/plan/interview-log.md` | `questionnaire-log.md` (foundation); decisions-log.md (tooling); review file → Decisions log (review rounds) |
| `docs/plan/review-2026-11-28.md` | `docs/plan/reviews/2026-11-28-foundation-starter.md` |
| `docs/plan/starter-agent-prompt.md` | dropped (job done; slices replace prompts) |
| tooling tasks 1, 2, 3 | slices tooling/01, tooling/02, tooling/03 |
| tooling-2a, tooling-3a, tooling-3b | tooling-2.1, tooling-3.1, tooling-3.2 |
| S-1…S-8 (first names) | starter-1…starter-8 |
| starter-1…8, tooling-1…11, V-1…V-30, K-rules, topic IDs | unchanged |

## Epics
Order — **Accepted** (W-1, R-1): spike → starter → tooling → ui → backend → data → extensions → hosting.

| ID | Epic | Kind (technical / product) | Status | Depends on |
|---|---|---|---|---|
| spike | version fit (STACK → Version-fit spike) | technical | done | — |
| starter | structure, reference examples, minimal shell | technical | done | spike |
| tooling | K1 checks, agent loader files, Convex AI files, skills, dependency updates, Windows parity | technical | research | starter |
| ui | Mantine theme (Supabase-like, blue, dark chrome, light + dark), full shell, design skill | technical | not started | tooling |
| backend | Convex modules, auth, connector seam spike | technical | not started | ui |
| data | Query, Zustand, TanStack DB, schema | technical | not started | backend |
| extensions | plugin stages 2–4 (runtime toggle spike), provider seams | technical | not started | data |
| hosting | zero-cost deploy (spike), remote/phone access | technical | not started | extensions |
| features | product features | product | out of starter scope | all |

## Coverage
| ID | Status | Where |
|---|---|---|
| W-0 | Answered | PLAN-MAP.md (working store = repo, V-13) |
| P-1 | Proposed | REQUIREMENTS.md → Purpose |
| P-2 | Answered (C-4); remote auth Deferred → backend | REQUIREMENTS.md → Users and access |
| P-3 | Answered (P-3.1, P-3.2) | REQUIREMENTS.md → Core capabilities |
| P-4 | Answered (C-4, A-4, A-5) | REQUIREMENTS.md → Non-goals |
| P-5 | Answered | REQUIREMENTS.md → Reuse model |
| C-1 | Answered (C-4) | REQUIREMENTS.md → Constraints |
| C-2 | Answered (C-4); details Proposed | REQUIREMENTS.md → Constraints |
| C-3 | Answered (T-1) | REQUIREMENTS.md → Constraints |
| C-4 | Answered | AGENTS.md → Constraints |
| A-1 | Answered; host internals and exports Proposed | ARCHITECTURE.md → Structure |
| A-2 | Answered | ARCHITECTURE.md → Ownership |
| A-3 | Answered | ARCHITECTURE.md → Dependency rules |
| A-4 | Answered | ARCHITECTURE.md → Extensibility |
| A-5 | Answered (V-9) | ARCHITECTURE.md → Extensibility |
| A-6 | Proposed; flow 3 Deferred → data | ARCHITECTURE.md → Main flows |
| A-7 | Answered | ARCHITECTURE.md → Composition |
| A-8 | Answered | ARCHITECTURE.md → Package extraction |
| K-1 | Answered | CONTRACTS.md → Module public APIs |
| K-2 | Answered; format and loader Deferred → extensions | CONTRACTS.md → Plugin contract |
| K-3 | Answered; shape Deferred → epic of each capability | CONTRACTS.md → Provider interfaces |
| K-4 | Answered (V-10) | CONTRACTS.md → Data |
| K-4.1 | Deferred → data | CONTRACTS.md → Data |
| K-5 | Answered | CONTRACTS.md → Errors and naming |
| K-6 | Proposed | CONTRACTS.md → Enforcement |
| Q-1 | Answered | QUALITY.md → Code structure |
| Q-2 | Answered (Q-2.1, Q-2.2); accessibility Proposed | QUALITY.md → UI |
| Q-3 | Answered; slow checks Deferred → tooling | QUALITY.md → Tests |
| Q-4 | Proposed: Deferred → hosting | QUALITY.md → Tests |
| S-1 | Answered (C-4) | STACK.md |
| S-2 | Answered (C-4) | STACK.md |
| S-3 | Answered (C-4) | STACK.md |
| S-4 | Deferred → data | STACK.md |
| S-5 | Deferred → backend | STACK.md |
| S-6 | Deferred → tooling | STACK.md |
| S-7 | Deferred → tooling (boundary checks Accepted: tooling-2) | STACK.md |
| R-1 | Answered | ARCHITECTURE.md → Open risks |
| T-1 | Answered | AGENT-TOOLING.md |
| T-2 | Deferred → tooling (V-7: Pocock, Karpathy wanted) | AGENT-TOOLING.md |
| W-1 | Answered | PLAN.md → Epics |
| G-1 | Proposed | CONTEXT.md |

## Next
1. User → answer the migration interview (X-1, X-2, P-1, C-2, Q-2, Q-4, K-6, G-1, A-1, starter prompt) → the save to `main` unblocks the slices.
2. Coding agent → slices tooling/01, tooling/02, tooling/03 in order; stop for review after each → unblocks tooling round 3 (tooling-4, tooling-9, tooling-8).
3. User → on your machine run `pnpm check`, `pnpm test`, `pnpm build` and the shell check (V-17) → feeds tooling-7.
