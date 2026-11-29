# Area: tooling
Status: research — round 2 decided tooling-2, tooling-3, starter-2 details; tooling-4…tooling-9 open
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
  - No file in the repo tells an agent to use npx, and no repo script or tool run starts npx, except generated files that agents do not read.
  - `pnpm check && pnpm test && pnpm build` and `pnpm dev` pass on Windows and in CI.
  - Every item above is Accepted, Deferred or N/A in Decisions.

## Inputs
- CONTRACTS K1.1–K1.7 (**Accepted**), K5.2–K5.6 (**Accepted**)
- ARCHITECTURE → Dependency rules: enforce meaningful seams mechanically (**Accepted**); tool → tooling-2
- QUALITY → Tests: fast checks Accepted; slow checks Deferred → tooling
- REQUIREMENTS → Constraints: pnpm only, never npx; solo; agents Claude Code, Codex, Antigravity (**Accepted**)
- STACK → Rejected: Turborepo / Nx (not now)
- AGENT-TOOLING.md; plan/README → starter-2, starter-3, starter-7; review V-7, V-17…V-21, V-24, V-25, V-29

## Questions
| ID | Question | Answer | Status |
|---|---|---|---|
| tooling-1 | Scope above: keep, cut or add items? | keep the 9 items | **Accepted** |
| tooling-2 | Boundary check tool | Oxlint rules in `vp check` | **Accepted** 2026-11-29 |
| tooling-3 | Convex AI files: keep all, keep a small set in one place, or guidelines only | guidelines only | **Accepted** 2026-11-29 |
| tooling-4 | Loader files: one root `AGENTS.md` + thin `CLAUDE.md` import, or generated per agent | — | open — research first |
| tooling-5 | Dependency updates: taze (manual), Renovate (PRs), or both | — | open — research first |
| tooling-6 | Slow checks: none yet, 1 browser smoke test locally, or smoke test in CI | — | open |
| tooling-7 | CI on Windows too, or Windows local only | — | open |
| tooling-8 | Task runner: keep `pnpm -r`, use `vp run` (Vite+, already installed), or add Turborepo | — | open — research first (user considers Turborepo) |
| tooling-9 | Typecheck: `tsc` per package (TS 7 native) or type-aware Oxlint inside `vp check` | — | open — research first |
| tooling-10 | Cycle check: count type-only imports? | count them (`ignoreTypes: false`) | **Accepted** 2026-11-29 |
| tooling-11 | Node 26 details: `engines` and `@types/node` | `engines.node >=26.0.0`, `@types/node` 26.x | **Accepted** 2026-11-29 |

## Research
| Source (URL) | Version / date | Fact | Applies how |
|---|---|---|---|
| https://oxc.rs/docs/guide/usage/linter/rules/import/no-cycle.html | read 2026-11-29 | `import/no-cycle` options: `ignoreTypes` (default `true`), `maxDepth` (default Infinity), `ignoreExternal` | K1.2 (tooling-2, tooling-10) |
| https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-imports.html | read 2026-11-29 | `paths`, `patterns` with `group` (gitignore style) or `regex` (Rust regex, no lookahead), custom `message`; `allowTypeImports` default `false` | K1.1, K1.4, K1.6 |
| https://oxc.rs/docs/guide/usage/linter/multi-file-analysis.html | read 2026-11-29 | Module graph is built in the Oxlint core; `import/*` rules need the `import` plugin; tsconfig `paths` found automatically | K1.2 speed, setup |
| https://zenn.dev/k0chi/articles/b3a5e3816569ee | 2026-10-06 | Vite+ project on TS 7: file-scoped `no-restricted-imports` (package name + relative-bypass regex) and `import/no-cycle` with `ignoreTypes: false` run in `vp check`; a deliberate violation failed `vp check` and CI | pattern for tooling-2 |
| https://github.com/sverweij/dependency-cruiser/blob/main/doc/faq.md, release v18.8.0 | 2026-11-16 | Supports TS 7 only from 7.1 (beta now). With TS 7.0 installed it acts as if no TS compiler exists | dependency-cruiser not chosen now |
| https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | 2026-07-08 | TS 7.0 ships no API; tools that need it use `@typescript/typescript6` via an alias; 7.1 will bring a new API | why API-based tools fail |
| https://nilaykabariya.blog/tested/typescript-7-compatibility-tools-tested | re-run 2026-11-07 | typescript-eslint 8.72 fails on TS 7.0.2 (peer `<6.1.0`) | eslint-plugin-boundaries path needs ESLint + TS 6 |
| https://docs.convex.dev/cli/reference/ai-files | read 2026-11-29 | `ai-files` install/update write guidelines, Convex sections in `AGENTS.md`/`CLAUDE.md`, and skills; `disable` writes `aiFiles.enabled: false` to `convex.json` and keeps files | tooling-3 |
| https://docs.convex.dev/ai/overview | read 2026-11-29 | `aiFiles.skills.agents` default `["claude-code", "codex"]` → one skill copy per agent folder | V-20 (two copies) |
| https://cdn.jsdelivr.net/npm/convex@1.51.0/src/cli/lib/aiFiles/index.ts | convex 1.51.0 | In an interactive terminal, `convex dev` reinstalls the AI files on every start when they were installed before and `aiFiles.enabled` is not `false` | why hand edits return; why `pnpm dev` may run npx |
| https://cdn.jsdelivr.net/npm/convex@1.51.0/src/cli/lib/aiFiles/skills.ts | convex 1.51.0 | Skill install spawns `npx --yes skills@latest add convex/agent-skills --yes --copy`; no option to pick skills; `skills.agents: []` skips the skill step | npx ban, supply chain (V-19, V-20) |
| repo `main` 3773dec (read via GitHub API) | 2026-11-29 | `guidelines.md`: 0 `npx`. `packages/convex/AGENTS.md` and `CLAUDE.md`: only the Convex section, with `npx convex ai-files install`. No `convex.json` in the repo | tooling-3 |
| https://registry.npmjs.org (package `engines`) | 2026-11-29 | vite-plus 1.8.0 `^22.18 \|\| ^24.11 \|\| >=26`; vite-plus-core 8.3.8001 `>=24.11`; react-start 1.170.0 `>=22.12`; convex 1.51.0 `>=22`; knip 6.49.0 and oxlint 1.95 `>=22.12`; typescript 7.0.2 `>=16.20` | starter-2: Node 26 fits |
| https://nodejs.org/dist/index.json | 2026-11-29 | Latest Node 26 = v26.13.1, LTS "Lithium" | `.node-version` |
| https://registry.npmjs.org/@types/node | 2026-11-29 | Latest 26.x = 26.6.11 (published 2026-11-26) | catalog |
Not verified: `import/no-cycle` follows `@app/*` workspace links across packages; `vp check` (Vite+ 1.8.0) passes lint `overrides` through to Oxlint; `pnpm dev` runs `npx skills@latest` today. All three are checked in the tasks below.

## Options
### tooling-2 Boundary check
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| Oxlint built-in rules in root `vite.config.ts` | yes: runs in `vp check`, works with TS 7.0, no new dependency | cross-package cycle detection Not verified | low |
| dependency-cruiser | yes after TS 7.1 GA; now only with a TS 6 alias | two TS installs; extra config | medium |
| eslint-plugin-boundaries | needs ESLint + typescript-eslint | does not install with TS 7.0 | high |
| Knip | no: finds unused files, exports and dependencies, not boundaries | — | — |
Recommendation: Oxlint built-in rules — no new tool, already in the check path.

### tooling-3 Convex AI files
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| Guidelines only, auto-install off | yes: no npx, one source | no Convex skills until the backend area picks some | low |
| Small skill set in one folder, auto-install off | yes | hand updates; skill choice not researched | medium |
| Keep all, auto-install on | no: npx at dev start, two copies, npx text returns | supply chain (`skills@latest`) | none |
Recommendation: guidelines only — removes the npx runs and the 2 × 34 skills now; skills are chosen on evidence in backend.

## Decisions
| ID | Decision | Status |
|---|---|---|
| tooling-2 | Boundary checks = Oxlint built-in rules (`no-restricted-imports` with per-folder `overrides`, `import/no-cycle`) in root `vite.config.ts`, run by `vp check` locally and in CI. dependency-cruiser not chosen now. | **Accepted** |
| tooling-2a | Look again at dependency-cruiser only if Oxlint misses a cross-package cycle in the task 3 test, and only on TS ≥ 7.1 GA | Proposed |
| tooling-10 | `import/no-cycle` with `ignoreTypes: false` | **Accepted** |
| tooling-3 | Convex AI files: `packages/convex/convex.json` with `aiFiles.enabled: false` and `aiFiles.skills.agents: []`. Keep `convex/_generated/ai/guidelines.md`. Remove `packages/convex/.agents/skills`, `packages/convex/.claude/skills`, `packages/convex/skills-lock.json`. Rewrite `packages/convex/AGENTS.md` and `CLAUDE.md` with our own text (no Convex markers, pnpm only). | **Accepted** |
| tooling-3a | Refresh guidelines by hand when `convex` is bumped: `pnpm --filter @app/convex exec convex ai-files update`, then restore `packages/convex/AGENTS.md` and `CLAUDE.md` from git | Proposed |
| tooling-3b | Which Convex skills (if any) → Deferred → backend | Deferred → backend |
| starter-2 / tooling-11 | `.node-version` = 26.13.1 (CI reads it through `node-version-file`). Root `engines.node` = `>=26.0.0`. Catalog `@types/node` = latest 26.x that passes pnpm `minimumReleaseAge` | **Accepted** |
Updated: STACK (Runtime, Boundary checks, sources), ARCHITECTURE → Dependency rules, AGENT-TOOLING (Convex agent skills).

## Agent tooling
| Skill / plugin / MCP | Tier | Use for | Status |
|---|---|---|---|
| Convex `guidelines.md` | repo | Convex API rules | **Accepted** (tooling-3) |
| Convex agent skills | — | — | removed; choice Deferred → backend (tooling-3b) |
| others | — | — | decided in tooling-4 and the skill-set item |

## Guidance
Rule map for root `vite.config.ts` → `lint` — Proposed (the coding agent may adjust patterns; the rule intent is fixed):
| Contract | Files | Rule |
|---|---|---|
| K1.1 | all | `no-restricted-imports` patterns: `@app/*/src/**` and relative paths that climb into `apps/` or `packages/` (regex like `^(\.\./)+(apps\|packages)/`). Message: "Import a package through its exports (K1.1)." |
| K1.2 | all | `import/no-cycle` (`ignoreTypes: false`). Add the `import` plugin |
| K1.4 | `packages/ui/**` | forbid `@app/web`, `@app/convex`, `@app/convex/*`, `convex`, `convex/*`. Message names K1.4 |
| K1.6 | `packages/ui/**` | forbid `node:*` and `convex/server` (browser-safe shared code) |
| K1.6 | `packages/convex/convex/**` except `*.test.ts` | forbid `react`, `react-dom`, `@mantine/*`, `@app/ui`, `@app/web` (backend target) |
- Type-only imports count as imports in these rules (`allowTypeImports` stays `false`).
- Keep the rules in root `vite.config.ts` next to `oxc-config-mantine`. No new config file.

## Tasks for the coding agent
- [ ] 1. Node 26 (starter-2, tooling-11): set `.node-version` to 26.13.1, root `engines.node` to `>=26.0.0`, catalog `@types/node` to the latest 26.x that installs under `minimumReleaseAge`. Run `pnpm install`, `pnpm check`, `pnpm test`, `pnpm build`. Record OS, shell, Node and pnpm versions in Verification. — stop for review
- [ ] 2. Convex AI files (tooling-3): before the change, start `pnpm dev` once and record whether its output shows a skills install. Then add `packages/convex/convex.json` (`aiFiles.enabled: false`, `skills.agents: []`), delete the two skill folders and `skills-lock.json`, rewrite `packages/convex/AGENTS.md` (read `convex/_generated/ai/guidelines.md` first; pnpm only) and make `CLAUDE.md` load the same text. Start `pnpm dev` again: no AI-file install, the two files unchanged. — stop for review
- [ ] 3. Boundary rules (tooling-2, tooling-10): add the rule map from Guidance. For each row, add one deliberate violation, run `pnpm check`, record that it fails with the K-message, then remove it. Include one cycle between two packages (e.g. `@app/ui` ↔ a temporary import back). If the cross-package cycle is not reported, stop and report (tooling-2a). Push and record the CI run. — stop for review

## Verification
| What | Environment (OS, shell, date) | Result |
|---|---|---|
| `pnpm install`, `pnpm dev` (chose local), two-tab test | user machine, Node v26, 2026-11-28 (user report) | pass |
| `pnpm check`, `pnpm test`, `pnpm build`, shell check | user machine | not run yet |
| Tasks 1–3 | — | not run yet |

## Review
N/A — no code in this area yet.
