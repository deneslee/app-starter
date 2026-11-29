# Stack

Versions are pinned once in `pnpm-workspace.yaml` → `catalog`. Researched 2026-11-28.

| Layer | Choice | Status | Version | Decided in | Why (one line) |
|---|---|---|---|---|---|
| Framework + routing | TanStack Start + Router, React, TypeScript | **Accepted** | Start 1.170.0, Router 1.170.46, React 19.3.1, TypeScript 7.0.2 | REQUIREMENTS → Fixed choices | fixed by user |
| UI | Mantine | **Accepted** | 9.8.3 (`@mantine/core`, `@mantine/hooks`) | REQUIREMENTS → Fixed choices | fixed by user |
| Backend + data | Convex, local first | **Accepted** | `convex` 1.51.0; local backend `precompiled-2026-11-21` | REQUIREMENTS → Fixed choices | fixed by user |
| Package manager | pnpm workspaces | **Accepted** | 12.23.0 via Corepack (`packageManager`) | REQUIREMENTS → Fixed choices | fixed by user; never npx |
| Runtime | Node 26 LTS | **Accepted** (starter-2, tooling-11) | 26.13.1 in `.node-version` (CI reads it); `engines.node >=26.0.0`; `@types/node` 26.x — not applied yet (tooling task 1) | starter, tooling | Node 26 "Lithium" is LTS; user runs v26. All engine ranges accept 26 (registry, 2026-11-29) |
| Starter template | `mantinedev/mantine-tanstack-start-template` (commit f2a4a3b, 2026-11-22) | Proposed — spike passed | — | starter | official Mantine template; Yarn → pnpm done. Storybook, stylelint, Renovate, bundle visualizer left out → Deferred → tooling |
| Server state | TanStack Query + `@convex-dev/react-query`, SSR | Proposed — spike passed | Query 5.108.4, adapter 0.1.0, `@tanstack/react-router-ssr-query` 1.167.3 | → data | official integration |
| Client state | Zustand, shell prefs only | Proposed | Not added | → data | not needed yet: color scheme uses Mantine's native store (localStorage) |
| Client DB | TanStack DB | Deferred → data | — | — | evaluate on evidence |
| Auth | shortlist: Convex Auth, Better Auth | Deferred → backend | — | — | needed for remote use; not replaceable |
| Tests | Vitest + Testing Library + jsdom; convex-test (edge-runtime) | Proposed — in use | Vitest 5.1.1 (from Vite+), Testing Library React 16.3.3, jest-dom 8.0.0, user-event 14.6.13, jsdom 31.0.1, convex-test 0.0.75, `@edge-runtime/vm` 5.0.0 | → tooling | fast checks |
| Dev/build/check tool | Vite+ (`vite-plus`) as a project devDependency only | Proposed — in use | 1.8.0 (Vite core `@voidzero-dev/vite-plus-core` 8.3.8001, Oxlint 1.94, Oxfmt 0.79) | starter | from the template. Not used to manage Node or pnpm |
| Lint/format rules | `oxc-config-mantine` | Proposed — in use | 1.0.3 | → tooling | template default |
| Unused code | Knip | Proposed — in use | 6.49.0 | → tooling | template default |
| Boundary checks (K1) | Oxlint built-in rules (`no-restricted-imports`, `import/no-cycle`) in root `vite.config.ts`, run by `vp check` | **Accepted** (tooling-2, tooling-10) | Oxlint from Vite+ 1.8.0 — not applied yet (tooling task 3) | tooling | works with TS 7.0; no new tool. dependency-cruiser needs TS ≥ 7.1 (not chosen now) |
| Tooling (rest) | taze, react-doctor, loader files, slow checks | Deferred → tooling | Not researched | — | — |
| Task runner | `pnpm -r` now; compare `vp run` (Vite+) vs Turborepo | Deferred → tooling (tooling-8) | Not researched | — | user considers Turborepo |
| CI | GitHub Actions: install → check → test → build | Proposed — in use | `actions/checkout@v7`, `actions/setup-node@v7` (template) | → tooling | fast checks on every push |
| Hosting | candidates: Convex Free + Cloudflare Workers / Vercel Hobby | Deferred → hosting | — | — | zero cost |

## Version-fit spike (2026-11-28) — passed
| Step | Result |
|---|---|
| Template → pnpm 12 | Works. `resolutions` → `pnpm-workspace.yaml` `overrides`; Yarn catalog → pnpm `catalog`. pnpm 12 blocks build scripts by default: `allowBuilds: esbuild: true` |
| Vite+ in pnpm workspace | `vp dev`, `vp build`, `vp test`, `vp check` work from package scripts. Root `vite.config.ts` holds `fmt` + `lint` for the whole repo |
| Convex + Query adapter | Router setup from Convex docs works with Start 1.170 and Query 5.108. SSR renders data; two tabs update live (measured ~35 ms) |
| `ensureQueryData` | Deprecated in Query 5.108. Use `queryClient.query({ ...options, staleTime: 'static' })` |
| `pnpm dev` | `convex dev --start "<web dev>"` starts the web app after the first push, so `.env.local` exists before Vite reads it |
| Local Convex backend | Fails to start when `TZ` is set ("Convex requires UTC"). Unset `TZ` |
| Local deployment URL | In `packages/convex` (no Vite dependency) Convex writes `CONVEX_URL`, not `VITE_CONVEX_URL`. `apps/web/vite.config.ts` reads it and defines `import.meta.env.VITE_CONVEX_URL` |
| convex-test in a package | Default module discovery fails under pnpm. Pass an explicit `import.meta.glob` (see `workspace.test.ts`) |
| Mantine `NavLink` + `createLink` | `createLink(NavLink)` fails typecheck. Wrap NavLink as an anchor component first (`apps/web/src/shell/app-nav.tsx`) |

## Research sources
| Source | Version / date | Fact | Applies to |
|---|---|---|---|
| npm registry (`pnpm view`) | 2026-11-28 | Latest versions in the table above; peer ranges of adapter (`convex ^1.29.3`, Query ^5) and ssr-query (Router ≥1.170.33, Query ≥5.102) | all versions |
| https://mantine.dev/getting-started/ | 2026-11-28 | Official TanStack Start template = `mantinedev/mantine-tanstack-start-template` (Vitest, oxfmt, Storybook, oxlint) | template |
| github.com/mantinedev/mantine-tanstack-start-template | f2a4a3b, 2026-11-22 | Yarn 4.18.1, Vite+ 1.0.0 via catalog, Node 24.21.0 | template |
| https://docs.convex.dev/quickstart/tanstack-start | 2026-11-28 | `ConvexQueryClient` + `setupRouterSsrQueryIntegration` router setup | `apps/web/src/router.tsx` |
| https://docs.convex.dev/cli/agent-mode, /cli/local-deployments | 2026-11-28 | Anonymous local deployment, no login; state in `.convex/` | `pnpm dev` |
| https://docs.convex.dev/testing/convex-test | 2026-11-28 | edge-runtime environment; custom `import.meta.glob` modules | `packages/convex` tests |
| https://viteplus.dev/guide/monorepo, /guide/check, /guide/env, /guide/global-cli | 2026-11-28 | Root `lint`/`fmt` config for monorepos; project-local package works without the global CLI or managed Node | Vite+ use |
| https://github.com/tanstack/query (migrating-to-v5, QueryClient.query) | current docs | `ensureQueryData` → `query({ staleTime: 'static' })` | route loaders |
| https://github.com/tanstack/router (guide/custom-link) | current docs | `createLink` with a Mantine component | sidebar links |
| https://nodejs.org/blog/release/v24.20.0 | 2026-08-26 | Node 24 is LTS "Krypton", support to 2028-04 | runtime |
| https://nodejs.org/about/releases/ | 2026-11-28 | v26 "Lithium" listed as LTS | runtime (starter-2) |
| https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/ | 2026-07-08 | TS 7.0 ships the native (Go) compiler as `tsc` in the `typescript` package | typecheck (starter-5) |
| https://viteplus.dev/guide/run | 2026-11-28 | `vp run` runs package scripts with caching, dependency order, workspace awareness | task runner (tooling-8) |
| registry.npmjs.org `engines`; nodejs.org/dist/index.json | 2026-11-29 | Vite+ 1.8.0 `>=26`, Start `>=22.12`, Convex `>=22`; latest Node 26 = 26.13.1 | runtime (starter-2) |
| oxc.rs linter rules + dependency-cruiser FAQ (v18.8.0) | 2026-11-29 | Oxlint import rules need no TS API; dependency-cruiser needs TS ≥ 7.1 | boundary checks (tooling-2); details in plan/areas/tooling.md → Research |

## Rejected
| Option | Layer | Why not |
|---|---|---|
| Universal backend abstraction | backend | loses live queries and transactions (ADR 0003) |
| One package per Convex capability | backend | too much overhead (ARCHITECTURE → Package extraction) |
| DI container | architecture | not needed (ARCHITECTURE → Composition) |
| npx | tooling | banned |
| Nx | tooling | not now; revisit only for a real unmet need |
| Vite+ as Node / package-manager manager | tooling | user preference; pnpm and Node stay system tools |
