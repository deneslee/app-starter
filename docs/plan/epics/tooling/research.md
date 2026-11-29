# Research: tooling

## Sources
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

Not verified: `import/no-cycle` follows `@app/*` workspace links across packages; `vp check` (Vite+ 1.8.0) passes lint `overrides` through to Oxlint; `pnpm dev` runs `npx skills@latest` today. Slices tooling/02 and tooling/03 check them.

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
Recommendation was: guidelines only — removes the npx runs and the 2 × 34 skills now; skills are chosen on evidence in backend.
