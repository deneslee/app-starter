# Slice tooling/01: Checks and config
Status: not started
Blocked by: none
Decisions: starter-2, tooling-11, tooling-2, tooling-10, tooling-9, tooling-5, tooling-16, tooling-7, tooling-17, tooling-13 (editor part)

## Read first
- AGENTS.md → Work on a slice, Constraints, Working rules
- docs/STACK.md → Runtime, Supply chain, Typecheck, Boundary checks, Dependency updates, CI, Commit hooks
- docs/CONTRACTS.md → K1.1, K1.2, K1.4, K1.6, Enforcement
- docs/plan/epics/tooling/epic.md → Decisions, Guidance (rule map)

## Goal
The repo runs on Node 26.13.1, pnpm enforces catalog, Node and release-age rules, `pnpm check` stops K1 breaks and type errors in the root config, a pre-commit hook runs `vp check --fix` on staged files, and CI runs on Linux (every push and PR) and on Windows (push to `main` and by hand).

## Current state
- `.node-version` = 24.21.0. Root `engines.node` = `>=24.11.0`. Catalog `@types/node` = 24.19.4.
- `pnpm-workspace.yaml`: no `minimumReleaseAge` (pnpm default 1 day, not strict); 7 exact-version `minimumReleaseAgeExclude` entries; no `catalogMode`, `catalogPrune`, `engineStrict`.
- Root `vite.config.ts` → `lint`: `oxc-config-mantine` only; `options: { typeAware: true, typeCheck: false }`. No boundary rules.
- Root `check` = `vp check && pnpm run typecheck && knip`; `typecheck` = `pnpm -r --parallel run typecheck` (root config not checked, V-24).
- `.github/workflows/ci.yml`: one `ubuntu-latest` job (corepack → setup-node with `.node-version` → install → check → test → build).
- `.vscode/settings.json`: `"js/ts.tsdk.path": "node_modules\\typescript"` (Windows-only path, V-25).
- No git hooks.

## Desired behaviour
- Node: `.node-version` = 26.13.1; root `engines.node` = `>=26.0.0`; catalog `@types/node` = latest 26.x that installs under `minimumReleaseAge`.
- `pnpm-workspace.yaml`: `minimumReleaseAge: 1440`; no `minimumReleaseAgeExclude` entries; catalog mode strict (`catalogMode: strict`, or `catalog.mode` if you move entries under `catalog.entries`); `catalogPrune: true`; `engineStrict: true`.
- taze 21.3.0 (or the latest that passes `minimumReleaseAge`) in the catalog and in root `devDependencies`. No script; the user runs `pnpm exec taze -r`.
- Boundary rules in root `vite.config.ts` → `lint` as in epic.md → Guidance. Type-only imports count.
- Root typecheck: `pnpm typecheck` also checks the root `tsconfig.json` (with root `vite.config.ts`). Per-package `tsc --noEmit` stays. `lint.options.typeCheck` stays `false`.
- Commit hook: root `vite.config.ts` → `staged: { '*': 'vp check --fix' }`; `.vite-hooks/pre-commit` runs `vp staged`; root `prepare` script = `vp config --no-agent`; `.vite-hooks/_` gitignored (Vite+ does this).
- CI: Linux job as now plus a `pnpm dedupe --check` step after install. New Windows job (`windows-latest`, same steps) that runs only on push to `main` and on `workflow_dispatch`.
- Editor: `.vscode/settings.json` → `"js/ts.tsdk.path": "./node_modules/typescript"`, `"js/ts.experimental.useTsgo": true`. `.vscode/extensions.json` recommends `TypeScriptTeam.native-preview`.

## Key interfaces
- `.node-version`, root `package.json` (`engines`, `scripts.typecheck`, `scripts.prepare`, `devDependencies`), `pnpm-workspace.yaml`
- root `vite.config.ts` (`lint.plugins`, `lint.rules`, `lint.overrides`, `staged`), root `tsconfig.json`
- `.vite-hooks/pre-commit`, `.github/workflows/ci.yml`, `.vscode/settings.json`, `.vscode/extensions.json`

## Tasks
- [ ] 1. Node 26: set the three values. Add `engineStrict: true`.
- [ ] 2. pnpm rules: `minimumReleaseAge: 1440`, remove all `minimumReleaseAgeExclude` entries, catalog strict, `catalogPrune: true`. Add taze to the catalog and root `devDependencies`. Run `pnpm install` (pnpm 12 fails on unknown settings: fix any reported). Run `pnpm dedupe --check`. If an install fails on release age, record the package and do not add an exclude without a proposal. — stop for review
- [ ] 3. Boundary rules: add the rules from the rule map. Prove each rule: add one deliberate violation per rule in a temporary file, run `vp check`, record the error text, then remove the file. Include one cross-package cycle (`@app/ui` → `@app/convex` → back) to test `import/no-cycle` across workspace links.
- [ ] 4. Root typecheck: make `pnpm typecheck` check the root config too. Prove it with a deliberate type error in root `vite.config.ts`, then remove it.
- [ ] 5. Commit hook: add the `staged` block, `.vite-hooks/pre-commit` and the `prepare` script. Run `pnpm install` (runs `prepare`), then `vp hooks status`. Stage a badly formatted file and commit: the hook must fix or fail it. If `vp` is not found inside the hook, use `pnpm exec vp staged` and record why. — stop for review
- [ ] 6. CI: add the dedupe step and the Windows job. Push and record the Linux run. Start the Windows job by hand (`workflow_dispatch`) and record the result.
- [ ] 7. Editor: update `.vscode/settings.json`, add `.vscode/extensions.json`.
- [ ] 8. Run `pnpm install`, `pnpm check`, `pnpm test`, `pnpm build`. Record OS, shell, Node, pnpm and Git versions. — stop for review

## Acceptance criteria
- [ ] `.node-version` is 26.13.1; `engines.node` is `>=26.0.0`; `@types/node` is 26.x; `pnpm install` shows no engine warnings
- [ ] `pnpm-workspace.yaml` has `minimumReleaseAge: 1440`, no exact excludes, strict catalog, `catalogPrune: true`, `engineStrict: true`; `pnpm dedupe --check` passes
- [ ] Each K1 rule fails `vp check` on a deliberate violation (error text recorded); the cross-package cycle result recorded (pass or fail)
- [ ] A type error in root `vite.config.ts` fails `pnpm check`
- [ ] A commit with a badly formatted staged file is fixed or blocked by the hook
- [ ] Linux CI passes on push; the Windows job passes when started by hand
- [ ] `pnpm check`, `pnpm test`, `pnpm build` pass locally

## Verify
- "`import/no-cycle` follows `@app/*` workspace links" (Not verified) → task 3 record. If it does not, write it under Open problems (tooling-2.1).
- "`vp check` passes lint `overrides` to Oxlint" (Not verified) → task 3 record.
- "`./node_modules/typescript` works as `js/ts.tsdk.path` on Windows" (Not verified) → user check after the slice.
- "The pre-commit hook runs on Windows (Git for Windows `sh`)" (Not verified) → user check after the slice.

## Out of scope
- Agent files, Convex AI files, skills, react-doctor (slice tooling/02)
- `voidzero-dev/setup-vp` in CI (not chosen: starter-4)
- Renovate, `vp run`, Turborepo, `typeCheck: true` in `vp check`
- Other dependency bumps
- Editing planning docs (AGENTS.md, docs/*): write proposals in the Agent record

## Agent record
(Coding agent only.)
- Environment:
- Commands run:
- Tasks:
- Acceptance criteria:
- Files changed:
- Open problems:
- Proposals (not applied):
