# Research: tooling

## Sources
| Source (URL) | Version / date | Fact | Applies how |
|---|---|---|---|
| https://oxc.rs/docs/guide/usage/linter/rules/import/no-cycle.html | read 2026-11-29 | `import/no-cycle` options: `ignoreTypes` (default `true`), `maxDepth` (default Infinity), `ignoreExternal` | K1.2 (tooling-2, tooling-10) |
| https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-imports.html | read 2026-11-29 | `paths`, `patterns` with `group` (gitignore style) or `regex` (Rust regex, no lookahead), custom `message`; `allowTypeImports` default `false` | K1.1, K1.4, K1.6 |
| https://oxc.rs/docs/guide/usage/linter/multi-file-analysis.html | read 2026-11-29 | Module graph is built in the Oxlint core; `import/*` rules need the `import` plugin; tsconfig `paths` found automatically | K1.2 speed, setup |
| https://zenn.dev/k0chi/articles/b3a5e3816569ee | 2026-10-06 | Vite+ project on TS 7: file-scoped `no-restricted-imports` (package name + relative-bypass regex) and `import/no-cycle` with `ignoreTypes: false` run in `vp check`; a deliberate violation failed `vp check` and CI | pattern for tooling-2 |
| https://github.com/sverweij/dependency-cruiser/blob/main/doc/faq.md, release v18.8.0 | 2026-11-16 | Supports TS 7 only from 7.1 (beta now). With TS 7.0 installed it acts as if no TS compiler exists | dependency-cruiser not chosen now |
| https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | 2026-07-08 | TS 7.0 ships no API; tools that need it use `@typescript/typescript6` via an alias; 7.1 will bring a new API. `--checkers` (default 4) and `--builders` flags | why API-based tools fail; tooling-9 |
| https://nilaykabariya.blog/tested/typescript-7-compatibility-tools-tested | re-run 2026-11-07 | typescript-eslint 8.72 fails on TS 7.0.2 (peer `<6.1.0`) | eslint-plugin-boundaries path needs ESLint + TS 6 |
| https://docs.convex.dev/cli/reference/ai-files | read 2026-11-29 | `ai-files` install/update write guidelines, Convex sections in `AGENTS.md`/`CLAUDE.md`, and skills; `disable` writes `aiFiles.enabled: false` to `convex.json` and keeps files | tooling-3 |
| https://docs.convex.dev/ai/overview | read 2026-11-29 | `aiFiles.skills.agents` default `["claude-code", "codex"]` → one skill copy per agent folder | V-20 (two copies) |
| https://cdn.jsdelivr.net/npm/convex@1.51.0/src/cli/lib/aiFiles/index.ts | convex 1.51.0 | In an interactive terminal, `convex dev` reinstalls the AI files on every start when they were installed before and `aiFiles.enabled` is not `false` | why hand edits return; why `pnpm dev` may run npx |
| https://cdn.jsdelivr.net/npm/convex@1.51.0/src/cli/lib/aiFiles/skills.ts | convex 1.51.0 | Skill install spawns `npx --yes skills@latest add convex/agent-skills --yes --copy`; no option to pick skills; `skills.agents: []` skips the skill step | npx ban, supply chain (V-19, V-20) |
| repo `main` 3773dec (read via GitHub API) | 2026-11-29 | `guidelines.md`: 0 `npx`. `packages/convex/AGENTS.md` and `CLAUDE.md`: only the Convex section, with `npx convex ai-files install`. No `convex.json` in the repo | tooling-3 |
| https://registry.npmjs.org (package `engines`) | 2026-11-29 | vite-plus 1.8.0 `^22.18 \|\| ^24.11 \|\| >=26`; vite-plus-core 8.3.8001 `>=24.11`; react-start 1.170.0 `>=22.12`; convex 1.51.0 `>=22`; knip 6.49.0 and oxlint 1.95 `>=22.12`; typescript 7.0.2 `>=16.20` | starter-2: Node 26 fits |
| https://nodejs.org/dist/index.json | 2026-11-29 | Latest Node 26 = v26.13.1, LTS "Lithium" | `.node-version` |
| https://registry.npmjs.org/@types/node | 2026-11-29 | Latest 26.x = 26.6.11 (published 2026-11-26) | catalog |
| https://code.claude.com/docs/en/memory → AGENTS.md (Exa) | read 2026-11-29 | Claude Code ≥ 2.1.277 reads `AGENTS.md` only when no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` is in the working directory or above. A subdirectory `AGENTS.md` loads on demand only if that folder has no `CLAUDE.md`. A `CLAUDE.md` that imports `@AGENTS.md` works in every session. Setting `claude-md-and-agents-md` is user/managed settings only, not project settings | tooling-4 |
| https://devaireviews.com/blog/agents-md-vs-claude-md/ (Exa) | 2026-09-18, tested on 2.1.277 | With only `AGENTS.md`: `DISABLE_TELEMETRY=1`, `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1` or `disableAllHooks` loaded no project instructions, with no warning. A `CLAUDE.md` with `@AGENTS.md` loaded both in all cases | tooling-4 risk (docs say telemetry case fixed from 2.1.281; hooks case not) |
| https://learn.chatgpt.com/docs/agent-configuration/agents-md; github.com/openai/codex `codex-rs/core/src/agents_md.rs` (Exa) | read 2026-11-29 | Codex reads `AGENTS.override.md` or `AGENTS.md` per folder from the git root down to the cwd and joins them. Budget `project_doc_max_bytes` = 32 KiB, shared across the whole chain (issue openai/codex#36371) | tooling-4: keep root file small |
| https://antigravity.google/docs/rules/, /docs/customization-discovery/ (Exa) | read 2026-11-29 | Antigravity reads `AGENTS.md` / `GEMINI.md` / `.agents/rules/*.md` in the workspace folder and parents up to the repo root, never in subfolders below the workspace. 24 KB per file. Skills in `.agents/skills/<name>/SKILL.md` | tooling-4: package `AGENTS.md` is not loaded when the root is opened; item 4 |
| https://pnpm.io/blog/releases/11.0; https://pnpm.io/settings (Exa) | pnpm 11.0, read 2026-11-29 | `minimumReleaseAge` default 1440 (1 day) since v11, non-strict unless set explicitly. Set explicitly → `minimumReleaseAgeStrict` true. `minimumReleaseAgeExclude` by name, or exact `name@version` (pnpm ≥ 10.19) | tooling-5, V-21 |
| repo `pnpm-workspace.yaml` (f7af9d0) | 2026-11-29 | No `minimumReleaseAge` set (pnpm 12 default 1 day applies). 7 exact-version excludes, all versions from before 2026-11-28 | V-21: excludes can go |
| https://github.com/renovatebot/renovate/blob/main/docs/usage/key-concepts/minimum-release-age.md (Exa) | read 2026-11-29 | Renovate reads pnpm catalogs; with pnpm ≥ 11 it uses the larger of its own and pnpm's `minimumReleaseAge`; honours `minimumReleaseAgeExclude` names | tooling-5 |
| https://github.com/voidzero-dev/vite-plus/releases (v1.8.0) | 2026-11-24 | `vp migrate` offers Renovate preset `group:vitePlus`; Vite+ 1.8.0 bundles tsrs 7.1.0-beta.tsrs4 and lint-staged 17.6.2 | tooling-5, tooling-9, tooling-17 |
| https://github.com/antfu-collective/taze (+ PRs #268, #271); registry.npmjs.org/taze | 21.3.0 (2026-09-30), MIT | taze updates pnpm catalogs, GitHub Actions versions and `.node-version`; reads `minimumReleaseAge` and its excludes from `pnpm-workspace.yaml`; `-r` for monorepos | tooling-5 |
| https://viteplus.dev/guide/run, /guide/cache | read 2026-11-29 | `vp run -r` runs scripts in dependency order; scripts are not cached unless `--cache` or `run.cache.scripts: true`; tasks in `vite.config.ts` are cached; local cache only (no remote cache in docs) | tooling-8 |
| https://blog.pcvera.dev/posts/examination-of-monorepo-task-runner-caching/ | 2026-05-02 | Test of 6 runners: Vite+ failed "replay N-1st build"; Turborepo failed "cache unchanged dependant" | tooling-8 |
| https://github.com/voidzero-dev/vite-plus/discussions/1216 | 2026-04-03 | From Turborepo to Vite+: `vp run test -r` is the intended monorepo pattern | tooling-8 |
| https://viteplus.dev/guide/check, /guide/lint | read 2026-11-29 | With `lint.options.typeAware` and `typeCheck` both true, `vp check` type-checks through `tsrs-lint`. Vite+ recommends both | tooling-9 |
| https://oxc.rs/blog/2026-11-17-faster-type-aware-linting-with-tsrs; https://github.com/oxc-project/tsrs/releases | 2026-11-17; tsrs 7.1.0-beta.tsrs3–5 | tsrs = Rust port of TS 7, targets TS **7.1 beta**. Default mode reports type errors only for files Oxlint selects; fast mode (`TSRS_FAST=1`) matches `tsrs --noEmit` per tsconfig | tooling-9: version skew vs pinned TS 7.0.2 |
| https://codingdunia.com/blog/typescript-7-monorepo-migration/ | 2026-07-20 | `tsc --build` with project references needs `composite: true` and declaration emit in every package | tooling-9 option not chosen |
| https://code.visualstudio.com/docs/typescript/typescript-transpiling; marketplace `TypeScriptTeam.native-preview` | read 2026-11-29 | Key is `js/ts.tsdk.path` (e.g. `./node_modules/typescript`); TS 7 language server via extension and `js/ts.experimental.useTsgo: true` | V-25 |
| https://github.com/storybookjs/storybook/issues/33789, #35332 | 2026-03 / 2026-08 | Storybook supports Vite 8; a Rolldown bug was fixed in rolldown 1.1.4 | item 6 |
| https://rolldown.rs/builtin-plugins/bundle-analyzer; https://devtools.vite.dev/rolldown/; registry.vite.dev | read 2026-11-29 | Rolldown has an experimental built-in bundle analyzer; Vite DevTools shows a Rolldown treemap; `rollup-plugin-visualizer` declares Vite 8 support | item 6 |
| https://www.react.doctor/docs, /docs/reference/cli-reference; github.com/millionco/react-doctor | read 2026-11-29 | Docs run it through `npx react-doctor@latest`; telemetry on by default (`--no-telemetry`); supply-chain check calls Socket.dev (`--no-supply-chain`); `-y` scans all workspace projects; `--project` per package; reads oxlint config; overlaps Oxlint React rules and Knip | item 9, tooling-13.1 |
| https://registry.npmjs.org/react-doctor/latest | 0.9.23, read 2026-11-29 | Depends on `typescript >=5.0.4 <6`, `oxlint >=1.81 <1.82`, `@sentry/node`, `playwright-core`; 9.9 MB; licence field "SEE LICENSE IN LICENSE" (README says MIT; site notes a licence for AI training and large-scale commercial use) | tooling-13.1: isolated `pnpm dlx` run; TS 7 scan Not verified |
| https://vitest.dev/guide/browser/; https://www.epicweb.dev/vitest-browser-mode-vs-playwright | read 2026-11-29 | Vitest Browser Mode tests components in a real browser; app routing + server + backend need Playwright Test | tooling-6 |
| https://docs.github.com/en/billing/reference/actions-runner-pricing; /product-usage-included | read 2026-11-29 | Private repo: GitHub Free has $12 included compute per month. Linux 2-core $0.006/min, Windows 2-core $0.010/min. Public repos free | tooling-7 (repo `deneslee/app-starter` is private) |
| https://github.com/convex/convex-backend/issues/638 | 2026-11-09 | Convex publishes a local backend for Windows x64 (not ARM64) | tooling-7 |
| https://pnpm.io/agent-skills; https://pnpm.io/cli/permissions; pnpm 12.11, 12.18, 12.22 notes | read 2026-11-29 | pnpm ≥ 12.11 links approved skills from direct dependencies into existing agent skill dirs (`.claude/skills`, `.agents/skills`, …); approval in `permissions.<pkg>.skills` (`true` or a list); `skills.dirs` picks dirs; links are gitignored by pnpm; `pnpm approve` fails in CI without names | item 4 (starter-7) |
| https://tanstack.com/intent/latest/docs/overview; Vercel KB guide | read 2026-11-29 | TanStack Intent CLI (alpha) writes an allowlist in `package.json#intent.skills` and a guidance block into `AGENTS.md`/`CLAUDE.md`; optional hooks | item 4: overlaps pnpm native linking |
| https://code.claude.com/docs/en/skills; anthropics/claude-code#16345; skillsboard.sh matrix | read 2026-11-29 | Claude Code loads project skills from `.claude/skills` only; Codex and Antigravity use `.agents/skills` | item 4 |
| https://github.com/mattpocock/skills (README) | read 2026-11-29 | 56 skills. Install as plugin: Claude Code `claude plugin install mattpocock-skills@claude-plugins-official`; Codex `codex plugin marketplace add mattpocock/skills` + `codex plugin add mattpocock-skills@mattpocock`; plugins auto-update; no per-skill choice in a plugin. Antigravity: no documented install. Includes planning skills (`grilling`, `to-spec`, `to-tickets`, `implement`, `wayfinder`); model-invoked: `codebase-design`, `tdd`, `diagnosing-bugs`, `code-review`, `grilling`, `research` | item 4 (V-7) |
| https://github.com/multica-ai/andrej-karpathy-skills (README) | read 2026-11-29 | One `CLAUDE.md` with 4 principles (think before coding, simplicity first, surgical changes, goal-driven execution); Claude Code plugin or copy the file; licence Not verified | item 4 (V-7) |
| aitmpl `search_components` "karpathy guidelines" (skills) | 2026-11-29 | No catalog match | item 4 |
| https://pnpm.io/workspaces; https://pnpm.io/catalogs; https://pnpm.io/settings/cli | read 2026-11-29 (round 4) | `workspace:` protocol refuses non-local resolution; `linkWorkspacePackages` default false; one shared lockfile default. `catalogMode`/`catalog.mode`: `strict` lets `pnpm add` use only catalog versions; `catalogPrune: true` removes unused entries at install; `pnpm add --save-catalog`. `engineStrict` fails install on incompatible `engines.node`; `pmOnFail` default `download` | tooling-16 |
| https://pnpm.io/migration-v11 | read 2026-11-29 | pnpm 12 fails on unrecognized `pnpm-workspace.yaml` settings when the pinned pnpm matches (`ERR_PNPM_UNRECOGNIZED_WORKSPACE_SETTINGS`) | slice tooling/01 tasks |
| https://rohullah.me/blog/pnpm-catalogs-workspaces-monorepo; https://www.zachsimms.com/typescript/runtime-tooling/pnpm-monorepos/; nx.dev/docs/kb/pnpm-workspaces | 2026-10 | Practice: `catalogMode: strict` + `catalogPrune`; only `catalog:` and `workspace:` specifiers; `pnpm dedupe --check` in CI; no relative imports across packages; `--filter "...[origin/main]"` for changed packages | tooling-16 |
| https://viteplus.dev/guide/monorepo | read 2026-11-29 (round 4) | Root `vite.config.ts` holds `lint`/`fmt`; package rules through `lint.overrides`; package-level `lint` blocks not recommended; `vp -C <dir>` targets a package | tooling-2 rule placement (unchanged) |
| https://viteplus.dev/guide/ci | read 2026-11-29 | Recommends `voidzero-dev/setup-vp` (installs global vp, picks Node, installs deps, caches); pin an exact version, not `v1` | tooling-7: not chosen (starter-4) |
| https://viteplus.dev/guide/test | read 2026-11-29 | Test config in `vite.config.ts` `test` block; `vp test` = built-in Vitest; `vp run test` = the script | no change |
| https://viteplus.dev/guide/commit-hooks; /config/staged; /guide/troubleshooting | read 2026-11-29 | `vp staged` runs the `staged` block (bundled lint-staged 17; Node ≥ 24.11, Git ≥ 2.32); `.vite-hooks/pre-commit` committed, `.vite-hooks/_` generated; `vp config` installs the dispatcher; `VP_GIT_HOOKS=0` skips | tooling-17 |
| https://github.com/voidzero-dev/vite-plus/pull/1027; viteplus.dev/guide/migrate | 2026-03-19 | `vp config` never creates agent files; it rewrites only sections inside Vite+ markers in existing agent files; `--no-agent` skips | tooling-4 rule: no markers; `prepare` uses `--no-agent` |

Not verified (each needs a recorded run, named slice in epic.md): `import/no-cycle` follows `@app/*` workspace links across packages; `vp check` (Vite+ 1.8.0) passes lint `overrides` through to Oxlint; `pnpm dev` runs `npx skills@latest` today; pnpm skill links work on Windows and are read by Antigravity; root `AGENTS.md` + `@AGENTS.md` loads in Claude Code, Codex and Antigravity on this repo; `./node_modules/typescript` works as `js/ts.tsdk.path` on Windows; Pocock plugin install in Antigravity; the `vp staged` hook on Windows; react-doctor 0.9.23 on TS 7 code.

## Options
### tooling-2 Boundary check
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| Oxlint built-in rules in root `vite.config.ts` | yes: runs in `vp check`, works with TS 7.0, no new dependency | cross-package cycle detection Not verified | low |
| dependency-cruiser | yes after TS 7.1 GA; now only with a TS 6 alias | two TS installs; extra config | medium |
| eslint-plugin-boundaries | needs ESLint + typescript-eslint | does not install with TS 7.0 | high |
| Knip | no: finds unused files, exports and dependencies, not boundaries | — | — |
Recommendation was: Oxlint built-in rules — no new tool, already in the check path.

### tooling-3 Convex AI files
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| Guidelines only, auto-install off | yes: no npx, one source | no Convex skills until the backend epic picks some | low |
| Small skill set in one folder, auto-install off | yes | hand updates; skill choice not researched | medium |
| Keep all, auto-install on | no: npx at dev start, two copies, npx text returns | supply chain (`skills@latest`) | none |
Recommendation was: guidelines only.

### tooling-4 Loader files
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| `AGENTS.md` is the source; next to each one a one-line `CLAUDE.md` with `@AGENTS.md`; root `AGENTS.md` points to package files | yes: all three agents; works in every Claude Code session | one extra file per folder | low |
| `AGENTS.md` only, no `CLAUDE.md` | yes on Claude Code ≥ 2.1.277 | silent empty context when hooks are disabled (and telemetry off before 2.1.281); `packages/convex/CLAUDE.md` must go | low |
| Generated per agent (rule generator) | yes | new tool, generated files to keep in sync | medium |
Recommendation was: `AGENTS.md` + thin `CLAUDE.md` import.

### tooling-5 Dependency updates
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| taze by hand (pinned devDependency) | yes: catalog, Actions and `.node-version`; reads pnpm age gate | updates only when the user runs it | low |
| Renovate (GitHub App, PRs) | yes: catalog, age gate, `group:vitePlus` | PR noise; CI minutes on a private repo | medium |
| both | yes | two tools for one job | medium |
Recommendation was: taze by hand; `minimumReleaseAge: 1440` explicit; remove the 7 exact-version excludes.

### tooling-6 Slow checks
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| none now, Deferred → ui | yes (Q-3 fast checks only) | no browser check until ui | none |
| 1 Playwright smoke test, run locally | yes | browser download; needs local Convex running | medium |
| smoke test in CI | yes | Convex local backend in CI Not verified; more minutes | high |
Recommendation was: Deferred → ui.

### tooling-7 Windows in CI
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| Windows local only | yes (user runs Windows) | breaks from Linux-only agents seen late | none |
| Windows job on push to `main` + manual run | yes | ~$0.05 per run from the $12 included | low |
| Windows on every push and PR | yes | doubles CI cost | low |
Recommendation was: Windows job on push to `main` + `workflow_dispatch`. `setup-vp` not chosen (starter-4).

### tooling-8 Task runner
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| keep `pnpm -r` | yes: 3 packages, fast already | no cache | none |
| `vp run -r` (Vite+) | yes: already installed, local cache | cache replay gap in one test | low |
| Turborepo | yes | new tool, `turbo.json`; overlaps Vite+ | medium |
Recommendation was: keep `pnpm -r`.

### tooling-9 Typecheck
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| `tsc --noEmit` per package (TS 7.0.2) + root typecheck (V-24) | yes: GA compiler, same as pinned version | one more step after `vp check` | low |
| `typeCheck: true` in `vp check` (tsrs) | yes: one command | tsrs targets TS 7.1 beta, project pins 7.0.2 | low |
| root `tsc --build` with references | yes | `composite` + declaration emit everywhere | medium |
Recommendation was: tsc per package + root typecheck.

### Scope item 4 Skills (tooling-12)
| Need | Options | Recommendation was |
|---|---|---|
| TanStack skills | pnpm native `permissions` + `skills.dirs` · TanStack Intent CLI · none | pnpm native |
| Pocock skills | global plugin per agent · copy 3 skills into the repo · not now | global plugin (Claude Code, Codex) |
| Karpathy rules | own 4 lines in root `AGENTS.md` · plugin · copy file | own lines in `AGENTS.md` |

### Scope items 6 and 9 (tooling-13)
| Item | Recommendation was |
|---|---|
| Storybook | Deferred → ui |
| stylelint | Not chosen now |
| bundle visualizer | Deferred → hosting (Q-4) |
| react-doctor | Not chosen (user chose one manual run) |
| editor settings (V-25) | `./node_modules/typescript`, `useTsgo: true`, recommend the TS 7 extension |

### tooling-16 pnpm workspace settings
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| catalog strict + prune + `engineStrict` + `pnpm dedupe --check` in CI | yes: one version path, one version, right Node | `pnpm add` needs `--save-catalog` for new deps | low |
| catalog rules only | yes | wrong Node only warns | low |
| none | yes | versions can drift outside the catalog | none |
Recommendation was: all four.

### tooling-17 Commit hook
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| `vp staged` with `vp check --fix` (`.vite-hooks/pre-commit`) | yes: built into Vite+, no Husky | hook on Windows Not verified | low |
| none, CI only | yes | format/lint errors found only in CI | none |
Recommendation was: `vp staged`.

### tooling-13.1 react-doctor flags
| Option | Fits requirements | Risk | Effort |
|---|---|---|---|
| `--no-telemetry --no-supply-chain` | yes: no data leaves except the package download | no Socket.dev check | none |
| `--no-telemetry` only | yes | dependency list sent to Socket.dev | none |
Recommendation was: both flags.
