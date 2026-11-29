# Epic: tooling
Kind: technical
Status: decided
Depends on: starter

## Goal and scope
- Goal: every coding agent gets the same rules, and CI stops code that breaks the Accepted contracts. — Proposed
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
- Done when — **Accepted** (tooling-15):
  - A deliberate K1 violation fails `pnpm check` locally and in CI.
  - Each coding agent loads the root rules (checked once per agent, recorded in Verification).
  - No file in the repo tells an agent to use npx, and no repo script or tool run starts npx, except generated files that agents do not read.
  - `pnpm check && pnpm test && pnpm build` and `pnpm dev` pass on Windows (local, and the Windows CI job on `main`) and in Linux CI.
  - Every scope item is Accepted, Deferred or N/A in Decisions.

## Inputs
- CONTRACTS K1.1–K1.7, K5.2–K5.6 (**Accepted**); CONTRACTS → Enforcement (K-6)
- ARCHITECTURE → Dependency rules: enforce meaningful seams mechanically (**Accepted**)
- QUALITY → Tests: fast checks Accepted; slow checks Deferred → ui (tooling-6)
- AGENTS.md → Constraints (C-4): pnpm only, never npx; T-1 agents; starter-4: Vite+ does not manage Node or pnpm
- STACK → Not chosen: Nx, Turborepo, `vp run` (tooling-8), setup-vp (starter-4)
- AGENT-TOOLING.md; epic.md (starter) → starter-2, starter-3, starter-7; review findings V-7, V-17…V-21, V-24, V-25, V-29

## Questions
| ID | Question | Needs research | Status |
|---|---|---|---|
| tooling-1 | Scope: keep, cut or add items? | no | **Accepted** |
| tooling-2 | Boundary check tool | yes (done) | **Accepted** |
| tooling-3 | Convex AI files: keep all, small set in one place, or guidelines only | yes (done) | **Accepted** |
| tooling-4 | Loader files: one root `AGENTS.md` + thin `CLAUDE.md` import, or generated per agent | yes (done) | **Accepted** |
| tooling-5 | Dependency updates: taze (manual), Renovate (PRs), or both | yes (done) | **Accepted** |
| tooling-6 | Slow checks: none yet, 1 browser smoke test locally, or smoke test in CI | no | Deferred → ui |
| tooling-7 | CI on Windows too, or Windows local only | yes (done) | **Accepted** |
| tooling-8 | Task runner: keep `pnpm -r`, use `vp run` (Vite+), or add Turborepo | yes (done) | **Accepted** |
| tooling-9 | Typecheck: `tsc` per package (TS 7 native) or type-aware Oxlint inside `vp check` | yes (done) | **Accepted** |
| tooling-10 | Cycle check: count type-only imports? | no | **Accepted** |
| tooling-11 | Node 26 details: `engines` and `@types/node` | yes (done) | **Accepted** |
| tooling-12 | Skill set and tiers (scope item 4) | yes (done) | **Accepted** |
| tooling-13 | Template extras, react-doctor, editor settings (scope items 6, 9; V-25) | yes (done) | **Accepted** |
| tooling-13.1 | react-doctor flags | yes (done) | **Accepted** |
| tooling-14 | Slice grouping | no | **Accepted** |
| tooling-15 | Done when | no | **Accepted** |
| tooling-16 | pnpm workspace settings (catalog strict, prune, engineStrict, dedupe check) | yes (done) | **Accepted** |
| tooling-17 | Pre-commit hook with `vp staged` | yes (done) | **Accepted** |

## Decisions
| ID | Decision | Status |
|---|---|---|
| tooling-2 | Boundary checks = Oxlint built-in rules (`no-restricted-imports` with per-folder `overrides`, `import/no-cycle`) in root `vite.config.ts`, run by `vp check` locally and in CI. dependency-cruiser not chosen now. | **Accepted** |
| tooling-2.1 | Look again at dependency-cruiser only if Oxlint misses a cross-package cycle in slice tooling/01, and only on TS ≥ 7.1 GA | Proposed |
| tooling-10 | `import/no-cycle` with `ignoreTypes: false` | **Accepted** |
| tooling-3 | Convex AI files: `packages/convex/convex.json` with `aiFiles.enabled: false` and `aiFiles.skills.agents: []`. Keep `convex/_generated/ai/guidelines.md`. Remove `packages/convex/.agents/skills`, `packages/convex/.claude/skills`, `packages/convex/skills-lock.json`. Rewrite `packages/convex/AGENTS.md` and `CLAUDE.md` with our own text (no Convex markers, pnpm only). | **Accepted** |
| tooling-3.1 | Refresh guidelines by hand when `convex` is bumped: `pnpm --filter @app/convex exec convex ai-files update`, then restore `packages/convex/AGENTS.md` and `CLAUDE.md` from git | Proposed |
| tooling-3.2 | Which Convex skills (if any) | Deferred → backend |
| tooling-11 | `.node-version` = 26.13.1 (CI reads it through `node-version-file`). Root `engines.node` = `>=26.0.0`. Catalog `@types/node` = latest 26.x that passes pnpm `minimumReleaseAge` | **Accepted** (with starter-2) |
| tooling-4 | `AGENTS.md` is the only source of rules. Next to each `AGENTS.md` sits a `CLAUDE.md` with the single line `@AGENTS.md` (root and `packages/convex`). Root `AGENTS.md` tells agents to read a package's `AGENTS.md` before work in that package (Antigravity does not load files below the opened folder). Keep all `AGENTS.md` files together under 32 KiB (Codex budget). No generator. Never add Vite+ markers to `AGENTS.md` (`vp config` rewrites marked sections). | **Accepted** |
| tooling-4.1 | New package `AGENTS.md` only when the package has its own rules | Proposed |
| tooling-5 | Dependency updates with taze by hand: `taze` as a pinned root devDependency (catalog), run as `pnpm exec taze -r` (with `-w` to write). Set `minimumReleaseAge: 1440` explicitly in `pnpm-workspace.yaml`. Remove the 7 exact-version `minimumReleaseAgeExclude` entries (V-21). Rule: an exact-version exclude is temporary; remove it once that version is older than `minimumReleaseAge`. Renovate not chosen now. | **Accepted** |
| tooling-16 | `pnpm-workspace.yaml`: catalog mode `strict`, `catalogPrune: true`, `engineStrict: true`. CI runs `pnpm dedupe --check` after install. | **Accepted** |
| tooling-6 | Slow checks (browser smoke / end-to-end) | Deferred → ui |
| tooling-7 | CI: Linux job on every push and PR (as now). Windows job (`windows-latest`, same steps) only on push to `main` and `workflow_dispatch`. Keep Corepack + `actions/setup-node`; `voidzero-dev/setup-vp` not chosen (starter-4). | **Accepted** |
| tooling-17 | Pre-commit hook: root `vite.config.ts` → `staged: { '*': 'vp check --fix' }`; `.vite-hooks/pre-commit` runs `vp staged`; root `prepare` = `vp config --no-agent`. `VP_GIT_HOOKS=0` skips the hook. | **Accepted** |
| tooling-8 | Keep `pnpm -r` for recursive scripts. `vp run` and Turborepo not chosen now; look again with timings when CI passes ~5 min. | **Accepted** |
| tooling-9 | Typecheck = `tsc --noEmit` per package (TS 7.0.2) plus a root typecheck of the root `tsconfig.json` / `vite.config.ts` (V-24), both in `pnpm check`. `lint.options.typeCheck` stays `false`; look again when tsrs targets a GA TS that matches the pinned version. | **Accepted** (closes starter-5) |
| tooling-12.1 | TanStack skills: pnpm native agent skills. `pnpm-workspace.yaml` → `permissions` approves the skills of `@tanstack/react-router` and `@tanstack/react-start`; `skills.dirs: [.claude/skills, .agents/skills]`. No TanStack Intent CLI. pnpm gitignores the links. | **Accepted** (closes starter-7) |
| tooling-12.2 | Pocock skills: global tier, installed by the user as a plugin per agent (Claude Code: `claude plugin install mattpocock-skills@claude-plugins-official`; Codex: `codex plugin marketplace add mattpocock/skills` + `codex plugin add mattpocock-skills@mattpocock`). Not in the repo. Antigravity: Not verified. | **Accepted** (V-7) |
| tooling-12.3 | Karpathy rules: 4 rules in our own words in root `AGENTS.md` → Working rules. No plugin, no copied file. | **Accepted** (V-7) |
| tooling-13 | Storybook Deferred → ui. stylelint not chosen now (revisit in ui). Bundle visualizer Deferred → hosting (Q-4). react-doctor: one manual run, findings into the Agent record; no CI, no skill install. Editor (V-25): `.vscode/settings.json` → `js/ts.tsdk.path: "./node_modules/typescript"`, `js/ts.experimental.useTsgo: true`; `.vscode/extensions.json` recommends `TypeScriptTeam.native-preview`. | **Accepted** (closes starter-3) |
| tooling-13.1 | react-doctor command: `pnpm dlx react-doctor@0.9.23 -y --no-telemetry --no-supply-chain` | **Accepted** |
| tooling-14 | Two slices: tooling/01 "checks and config" (Node 26, pnpm rules, taze, boundary rules, root typecheck, commit hook, CI, editor); tooling/02 "agent files" (Convex AI files, loader `CLAUDE.md` files, TanStack skills, react-doctor run, load check per agent). Replaces the earlier tooling/01–03. | **Accepted** |
Updated docs: STACK.md, ARCHITECTURE.md → Dependency rules, AGENT-TOOLING.md, CONTRACTS.md → Enforcement, QUALITY.md → Tests, AGENTS.md (Working rules, Packages, Constraints, Commands), PLAN.md, PLAN-MAP.md, epic.md (starter).

## Agent tooling
| Skill / plugin / MCP | Tier | Use for | Status |
|---|---|---|---|
| Root `AGENTS.md` + `CLAUDE.md` (`@AGENTS.md`) | repo | shared rules, all agents | **Accepted** (tooling-4) |
| Convex `guidelines.md` | repo | Convex API rules | **Accepted** (tooling-3) |
| Convex agent skills | — | — | Not chosen; choice Deferred → backend (tooling-3.2) |
| TanStack Router / Start skills (pnpm `permissions`) | repo | library guidance | **Accepted** (tooling-12.1) |
| Matt Pocock skills (plugin) | global | design, TDD, debugging discipline | **Accepted** (tooling-12.2) |
| Karpathy rules (own words) | repo, in `AGENTS.md` | simplicity, surgical changes | **Accepted** (tooling-12.3) |
| react-doctor 0.9.23 | — | one manual scan | **Accepted** as one run (tooling-13, tooling-13.1) |

## Guidance
Rule map for root `vite.config.ts` → `lint` — Proposed. The coding agent may adjust patterns; the rule intent is fixed.

| Contract | Files | Rule |
|---|---|---|
| K1.1 | all | `no-restricted-imports` patterns: `@app/*/src/**` and relative paths that climb into `apps/` or `packages/` (regex like `^(\.\./)+(apps\|packages)/`). Message: "Import a package through its exports (K1.1)." |
| K1.2 | all | `import/no-cycle` (`ignoreTypes: false`). Add the `import` plugin |
| K1.4 | `packages/ui/**` | forbid `@app/web`, `@app/convex`, `@app/convex/*`, `convex`, `convex/*`. Message names K1.4 |
| K1.6 | `packages/ui/**` | forbid `node:*` and `convex/server` (browser-safe shared code) |
| K1.6 | `packages/convex/convex/**` except `*.test.ts` | forbid `react`, `react-dom`, `@mantine/*`, `@app/ui`, `@app/web` (backend target) |
- Type-only imports count as imports in these rules (`allowTypeImports` stays `false`).
- Keep the rules in root `vite.config.ts` next to `oxc-config-mantine` (Vite+ monorepo guide: root config with `overrides`). No new config file.
- pnpm skill approval: `pnpm approve` fails without a terminal; write `permissions` in `pnpm-workspace.yaml` by hand, then run `pnpm install`. Record the linked skill names.
- pnpm 12 fails on unknown settings in `pnpm-workspace.yaml`: run `pnpm install` after each edit.
- Windows CI job: same steps as the Linux job; no matrix on PRs.
- Hook: `vp config --no-agent` so Vite+ never touches agent files.

## Slices
| ID | Slice | Blocked by | Status |
|---|---|---|---|
| tooling/01 | Checks and config (`slices/01-checks-and-config.md`) | none | not started |
| tooling/02 | Agent files (`slices/02-agent-files.md`) | tooling/01 | not started |

## Verification
| What | Environment (OS, shell, versions, date) | Result | Source |
|---|---|---|---|
| `pnpm install`, `pnpm dev` (chose local), two-tab test | user machine, Node v26, 2026-11-28 | pass | user report (V-17) |
| `pnpm check`, `pnpm test`, `pnpm build`, shell check | user machine | not run yet | V-17 |
| Cross-package `import/no-cycle`; lint `overrides` in `vp check`; deliberate K1 violation fails | — | Not verified → tooling/01 | — |
| Root typecheck; pnpm rules; commit hook; Windows CI job | — | Not verified → tooling/01 | — |
| `./node_modules/typescript` editor path and the hook on Windows | — | Not verified → user after tooling/01 | — |
| `pnpm dev` starts no npx after tooling-3; pnpm skill links; react-doctor on TS 7 | — | Not verified → tooling/02 | — |
| Root rules loaded in Claude Code, Codex, Antigravity (once each) | — | Not verified → tooling/02 + user | — |
| Pocock plugin install (global, user) in Antigravity | — | Not verified → user | — |
