# Area: tooling
Status: research
Depends on: starter

## Goal and scope
- Goal: every coding agent gets the same rules, and CI stops code that breaks the Accepted contracts. — Proposed
- In scope — **Accepted** (tooling-1, 2026-11-28):
  1. Mechanical checks for CONTRACTS K1.1, K1.2, K1.4, K1.6 (imports through exports, no cycles, UI does not import host/backend, one execution target per entry) (V-18).
  2. Agent loader files: root `AGENTS.md` + what Claude Code, Codex and Antigravity each read (V-29). Scoped `AGENTS.md` per package.
  3. Convex AI files: guidelines, 34 skills, two copies, npx text (V-19, V-20).
  4. Skill set and tiers (global vs repo): Pocock, Karpathy, TanStack Intent (starter-7), design skill stays → ui (V-7).
  5. Dependency updates and supply-chain policy: taze / Renovate, pnpm `minimumReleaseAge` and its exclusions (starter-3, V-21).
  6. Template extras: Storybook, stylelint, bundle visualizer (starter-3).
  7. Slow checks: browser smoke / end-to-end test, when it runs (QUALITY → Tests).
  8. Windows parity: local Windows run (V-17), CI on Windows or not, editor settings (V-25). Node 26 LTS pin in `.node-version` and CI (starter-2, Accepted).
  9. Small fixes: root config typecheck (V-24), react-doctor (STACK → Tooling rest).
  10. Task runner: `vp run` vs Turborepo (tooling-8). Added 2026-11-28.
  11. Typecheck path: `tsc` per package vs type errors inside `vp check` (tooling-9, starter-5). Added 2026-11-28.
- Out of scope: theme and shell (ui), auth and Convex modules (backend), deploy (hosting), V-22, V-23, V-26, V-27, V-30.
- Done when — Proposed:
  - A deliberate K1 violation fails `pnpm check` locally and in CI.
  - Each coding agent loads the root rules (checked once per agent, recorded in Verification).
  - No file in the repo tells an agent to use npx, except generated files that agents do not read.
  - `pnpm check && pnpm test && pnpm build` and `pnpm dev` pass on Windows and in CI.
  - Every item above is Accepted, Deferred or N/A in Decisions.

## Inputs
- CONTRACTS K1.1–K1.7 (**Accepted**), K5.2–K5.6 (**Accepted**)
- ARCHITECTURE → Dependency rules: enforce meaningful seams mechanically; tool Deferred → tooling (**Accepted**)
- QUALITY → Tests: fast checks Accepted; slow checks Deferred → tooling
- REQUIREMENTS → Constraints: pnpm only, never npx; solo; agents Claude Code, Codex, Antigravity (**Accepted**)
- STACK → Rejected: Turborepo / Nx (not now)
- AGENT-TOOLING.md; plan/README → starter-3, starter-7; review V-7, V-17…V-21, V-24, V-25, V-29

## Questions
| ID | Question | Answer | Status |
|---|---|---|---|
| tooling-1 | Scope above: keep, cut or add items? | keep the 9 items | **Accepted** |
| tooling-2 | Boundary check tool (candidates to research: oxlint import rules, dependency-cruiser, Knip, eslint-plugin-boundaries) | — | open — research first |
| tooling-3 | Convex AI files: keep all, keep a small set in one place, or guidelines only | — | open — research first |
| tooling-4 | Loader files: one root `AGENTS.md` + thin `CLAUDE.md` import, or generated per agent | — | open — research first |
| tooling-5 | Dependency updates: taze (manual), Renovate (PRs), or both | — | open — research first |
| tooling-6 | Slow checks: none yet, 1 browser smoke test locally, or smoke test in CI | — | open |
| tooling-7 | CI on Windows too, or Windows local only | — | open |
| tooling-8 | Task runner: keep `pnpm -r`, use `vp run` (Vite+, already installed), or add Turborepo | — | open — research first (user considers Turborepo) |
| tooling-9 | Typecheck: `tsc` per package (TS 7 native) or type-aware Oxlint inside `vp check` | — | open — research first |

## Research
Not researched — the area starts in the next session. Plan per question:
| For | Check | Sources |
|---|---|---|
| tooling-2 | can it express K1.1/K1.2/K1.4 in a pnpm workspace with TS 7 and `exports`; speed; maintenance | Context7 + tool docs; 1–2 repos that use it |
| tooling-3 | `convex ai-files` options (which skills, target folders, update/remove), whether text can use `pnpm exec` | docs.convex.dev/ai, `convex ai-files --help`, convex/agent-skills repo |
| tooling-4 | which instruction and skill folders each agent reads (root, nested) | Claude Code, Codex, Antigravity docs; one run per agent |
| tooling-5 | pnpm 12 catalog support, `minimumReleaseAge` interplay | taze, Renovate, pnpm docs |
| tooling-6 | Vitest browser mode vs Playwright with Vite+ | Vite+ and Vitest docs |
| tooling-8 | caching (local, CI), config cost, Windows, overlap with `vp run`; remote cache at zero cost | viteplus.dev/guide/run, turborepo.dev docs, 1 repo that migrated |
| tooling-9 | Oxlint type-aware `typeCheck` maturity with TS 7; per-package vs one run; speed | Vite+ check docs, Oxlint docs |
| starter-2 | Vite+ 1.8, Start, Convex engine ranges on Node 26 | npm registry `engines`; one install with engine-strict |

## Options
Deferred — after research.

## Decisions
| ID | Decision | Status |
|---|---|---|
| — | none yet | — |

## Agent tooling
| Skill / plugin / MCP | Tier | Use for | Status |
|---|---|---|---|
| see AGENT-TOOLING.md | — | — | decided in tooling-3, tooling-4 |

## Guidance
Deferred — after decisions.

## Tasks for the coding agent
Deferred — after decisions. Expected first slice: boundary check + one failing test case (V-18).

## Verification
| What | Environment (OS, shell, date) | Result |
|---|---|---|
| `pnpm install`, `pnpm dev` (chose local), two-tab test | user machine, Node v26, 2026-11-28 (user report) | pass |
| `pnpm check`, `pnpm test`, `pnpm build`, shell check | user machine | not run yet |

## Review
N/A — no code in this area yet.
