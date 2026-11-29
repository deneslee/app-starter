# Epic: tooling
Kind: technical
Status: research
Depends on: starter

## Goal and scope
- Goal: every coding agent gets the same rules, and CI stops code that breaks the Accepted contracts. — Proposed (src: tooling area)
- In scope — **Accepted** (tooling-1, 2026-11-28; items 10 and 11 added from review round 2):
  1. Mechanical checks for CONTRACTS K1.1, K1.2, K1.4, K1.6 (V-18).
  2. Agent loader files: root `AGENTS.md` + what Claude Code, Codex and Antigravity each read (V-29). Scoped `AGENTS.md` per package.
  3. Convex AI files: guidelines, 34 skills, two copies, npx text (V-19, V-20).
  4. Skill set and tiers (global vs repo): Pocock, Karpathy, TanStack Intent (starter-7); design skill stays → ui (V-7).
  5. Dependency updates and supply-chain policy: taze / Renovate, pnpm `minimumReleaseAge` and its exclusions (starter-3, V-21).
  6. Template extras: Storybook, stylelint, bundle visualizer (starter-3).
  7. Slow checks: browser smoke / end-to-end test, when it runs (QUALITY → Tests).
  8. Windows parity: local Windows run (V-17), CI on Windows or not, editor settings (V-25). Node 26 LTS pin in `.node-version` and CI (starter-2).
  9. Small fixes: root config typecheck (V-24), react-doctor (STACK → Tooling rest).
  10. Task runner: `vp run` vs Turborepo (tooling-8).
  11. Typecheck path: `tsc` per package vs type errors inside `vp check` (tooling-9, starter-5).
- Out of scope: theme and shell (ui), auth and Convex modules (backend), deploy (hosting), V-22, V-23, V-26, V-27, V-30.
- Done when — Proposed (src: tooling area):
  - A deliberate K1 violation fails `pnpm check` locally and in CI.
  - Each coding agent loads the root rules (checked once per agent, recorded in Verification).
  - No file in the repo tells an agent to use npx, and no repo script or tool run starts npx, except generated files that agents do not read.
  - `pnpm check && pnpm test && pnpm build` and `pnpm dev` pass on Windows and in CI.
  - Every scope item is Accepted, Deferred or N/A in Decisions.

## Inputs
- CONTRACTS K1.1–K1.7, K5.2–K5.6 (**Accepted**); CONTRACTS → Enforcement
- ARCHITECTURE → Dependency rules: enforce meaningful seams mechanically (**Accepted**)
- QUALITY → Tests: fast checks Accepted; slow checks Deferred → tooling
- AGENTS.md → Constraints (C-4): pnpm only, never npx; T-1 agents
- STACK → Not chosen: Nx. Turborepo is open (tooling-8).
- AGENT-TOOLING.md; epic.md (starter) → starter-2, starter-3, starter-7; review findings V-7, V-17…V-21, V-24, V-25, V-29

## Questions
| ID | Question | Needs research | Status |
|---|---|---|---|
| tooling-1 | Scope: keep, cut or add items? | no | **Accepted** |
| tooling-2 | Boundary check tool | yes (done) | **Accepted** |
| tooling-3 | Convex AI files: keep all, small set in one place, or guidelines only | yes (done) | **Accepted** |
| tooling-4 | Loader files: one root `AGENTS.md` + thin `CLAUDE.md` import, or generated per agent | yes | open |
| tooling-5 | Dependency updates: taze (manual), Renovate (PRs), or both | yes | open |
| tooling-6 | Slow checks: none yet, 1 browser smoke test locally, or smoke test in CI | no | open |
| tooling-7 | CI on Windows too, or Windows local only | no | open |
| tooling-8 | Task runner: keep `pnpm -r`, use `vp run` (Vite+), or add Turborepo | yes (user considers Turborepo) | open |
| tooling-9 | Typecheck: `tsc` per package (TS 7 native) or type-aware Oxlint inside `vp check` | yes | open |
| tooling-10 | Cycle check: count type-only imports? | no | **Accepted** |
| tooling-11 | Node 26 details: `engines` and `@types/node` | yes (done) | **Accepted** |

## Decisions
| ID | Decision | Status |
|---|---|---|
| tooling-2 | Boundary checks = Oxlint built-in rules (`no-restricted-imports` with per-folder `overrides`, `import/no-cycle`) in root `vite.config.ts`, run by `vp check` locally and in CI. dependency-cruiser not chosen now. | **Accepted** |
| tooling-2.1 | Look again at dependency-cruiser only if Oxlint misses a cross-package cycle in slice tooling/03, and only on TS ≥ 7.1 GA | Proposed (src: tooling area) |
| tooling-10 | `import/no-cycle` with `ignoreTypes: false` | **Accepted** |
| tooling-3 | Convex AI files: `packages/convex/convex.json` with `aiFiles.enabled: false` and `aiFiles.skills.agents: []`. Keep `convex/_generated/ai/guidelines.md`. Remove `packages/convex/.agents/skills`, `packages/convex/.claude/skills`, `packages/convex/skills-lock.json`. Rewrite `packages/convex/AGENTS.md` and `CLAUDE.md` with our own text (no Convex markers, pnpm only). | **Accepted** |
| tooling-3.1 | Refresh guidelines by hand when `convex` is bumped: `pnpm --filter @app/convex exec convex ai-files update`, then restore `packages/convex/AGENTS.md` and `CLAUDE.md` from git | Proposed (src: tooling area) |
| tooling-3.2 | Which Convex skills (if any) | Deferred → backend |
| tooling-11 | `.node-version` = 26.13.1 (CI reads it through `node-version-file`). Root `engines.node` = `>=26.0.0`. Catalog `@types/node` = latest 26.x that passes pnpm `minimumReleaseAge` | **Accepted** (with starter-2) |
Updated docs: STACK.md (Runtime, Boundary checks, sources), ARCHITECTURE.md → Dependency rules, AGENT-TOOLING.md, CONTRACTS.md → Enforcement.

## Agent tooling
| Skill / plugin / MCP | Tier | Use for | Status |
|---|---|---|---|
| Convex `guidelines.md` | repo | Convex API rules | **Accepted** (tooling-3) |
| Convex agent skills | — | — | Not chosen; choice Deferred → backend (tooling-3.2) |

## Guidance
Rule map for root `vite.config.ts` → `lint` — Proposed (src: tooling area). The coding agent may adjust patterns; the rule intent is fixed.

| Contract | Files | Rule |
|---|---|---|
| K1.1 | all | `no-restricted-imports` patterns: `@app/*/src/**` and relative paths that climb into `apps/` or `packages/` (regex like `^(\.\./)+(apps\|packages)/`). Message: "Import a package through its exports (K1.1)." |
| K1.2 | all | `import/no-cycle` (`ignoreTypes: false`). Add the `import` plugin |
| K1.4 | `packages/ui/**` | forbid `@app/web`, `@app/convex`, `@app/convex/*`, `convex`, `convex/*`. Message names K1.4 |
| K1.6 | `packages/ui/**` | forbid `node:*` and `convex/server` (browser-safe shared code) |
| K1.6 | `packages/convex/convex/**` except `*.test.ts` | forbid `react`, `react-dom`, `@mantine/*`, `@app/ui`, `@app/web` (backend target) |
- Type-only imports count as imports in these rules (`allowTypeImports` stays `false`).
- Keep the rules in root `vite.config.ts` next to `oxc-config-mantine`. No new config file.

## Slices
| ID | Slice | Blocked by | Status |
|---|---|---|---|
| tooling/01 | Node 26 pin | none | not started |
| tooling/02 | Convex AI files | tooling/01 | not started |
| tooling/03 | Boundary rules | tooling/02 | not started |

## Verification
| What | Environment (OS, shell, versions, date) | Result | Source |
|---|---|---|---|
| `pnpm install`, `pnpm dev` (chose local), two-tab test | user machine, Node v26, 2026-11-28 | pass | user report (V-17) |
| `pnpm check`, `pnpm test`, `pnpm build`, shell check | user machine | not run yet | V-17 |
| slices tooling/01–03 | — | not run yet | — |
