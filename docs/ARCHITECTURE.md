# Architecture

## Structure
```text
apps/web/          host: routes, composition, app modules, provider selection
packages/ui/       reusable presentation and theme (Mantine)
packages/convex/   one backend package
  convex/          Convex functions: schema, queries, mutations; _generated committed
packages/core/     ONLY when a shared mechanism earns it. Not created now.
```
Status: **Accepted**. Create no empty folders.

Inside the host (starter) — Proposed:
```text
apps/web/src/
  router.tsx       composition point: Convex + Query + router
  routes/          file routes (TanStack Router)
  modules/<name>/  app modules: hooks that bind backend modules to UI
  shell/           host shell content (sidebar links)
```
Package names: `@app/web`, `@app/ui`, `@app/convex` — **Accepted** (starter-1).
Exports: `@app/ui` → `.` and `./test-utils`; `@app/convex` → `./api` only — Proposed.

## Ownership
| Module | Owns | Must not |
|---|---|---|
| Host (`apps/web`) | routing, composition, provider selection, app modules | import package internals |
| UI (`packages/ui`) | reusable components, theme | import host, product or backend internals |
| Convex (`packages/convex`) | schema, queries, mutations, backend modules | contain host/UI code; split into `convex-search` etc. |
| Core (`packages/core`) | proven shared mechanisms | depend on host, UI, product or concrete providers |

Status: **Accepted**.

## Dependency rules
- host → ui, host → convex, host → core (if it exists). — **Accepted**
- Rules: CONTRACTS K1. — **Accepted**
- Enforce meaningful seams mechanically, not every folder. — **Accepted**
- Tool: Oxlint `no-restricted-imports` + `import/no-cycle` in root `vite.config.ts`, run by `vp check` (tooling-2). Rule map: plan/areas/tooling.md → Guidance. — **Accepted**

## Composition
- The host is the composition root. — **Accepted**
- One composition point per runtime (browser, server, backend). No mixed registry. — **Accepted**
- Direct imports and explicit injection. Registry only when runtime discovery needs it. No DI container. — **Accepted**
- Selection is deployment-wide first, per context later. — **Accepted**

## Package extraction
- A new package only for: independent install, deployment, runtime, dependency isolation, reuse or distribution. Else an internal module. — **Accepted**
- Flat packages. Group them later. — **Accepted**
- One `packages/convex`. Inside: ordinary modules → local Convex Components → distributed Components, on evidence. — **Accepted**

## Extensibility
- Plugins: trusted only (CONTRACTS K2). — **Accepted**
- Lifecycle stages: 1 build-time registration → 2 runtime activation of deployed code → 3 managed install (may rebuild/redeploy) → 4 independent loading where the runtime allows. — **Accepted**
- Starter: stage 1 only. Code shaped so stage 2 needs no restructure. Stages 2–4 → Deferred → extensions. — **Accepted**
- Contributions (provider, nav/route, command, UI panel, default replacement): shape → Deferred → extensions.
- Providers:

| Capability | Replaceable when | Status |
|---|---|---|
| storage | deploy time (Proposed) | **Accepted** seam |
| search | deploy time (Proposed) | **Accepted** seam |
| AI | deploy time (Proposed) | **Accepted** seam |
| external data sources / connectors | deploy time (Proposed) | **Accepted** seam |
| app data (backend) | — | not replaceable. Convex-native: live queries, transactions (ADR 0003) — **Accepted** |
| auth | — | not replaceable — **Accepted** (V-9); provider choice Deferred → backend |

## Main flows
1. Read: route loader → `queryClient.query({ ...convexQuery(...), staleTime: 'static' })` → SSR on first load → `useSuspenseQuery` → live subscription. — Proposed, implemented in starter
2. Write: UI → Convex mutation (`useMutation` from `convex/react`) → subscribers update. No manual invalidation. — Proposed, implemented in starter
3. Shell prefs: one Zustand store per request, kept in a cookie. — Proposed, not implemented. Starter: color scheme only, Mantine native (localStorage + `ColorSchemeScript`). Rest → Deferred → data

## Reference examples
Copy these patterns. Change them only when they are broken.

| Layer | File | Shows |
|---|---|---|
| Backend module | `packages/convex/convex/workspace.ts` | one file per module; validated args and returns; private pure helper; clear `ConvexError`; auth hook point (K4.4) |
| Backend test | `packages/convex/convex/workspace.test.ts` | convex-test through public functions; explicit module glob |
| Schema | `packages/convex/convex/schema.ts` | one table per backend module |
| Shared UI component | `packages/ui/src/editable-text/editable-text.tsx` | rendering + local UI state; no backend import; follows outside updates |
| UI test | `packages/ui/src/editable-text/editable-text.test.tsx` | behaviour tests via roles/labels and user-event |
| Shell layout (UI) | `packages/ui/src/shell-frame/shell-frame.tsx` | deep component: small props, hides AppShell, chrome colors, phone menu |
| App module hook | `apps/web/src/modules/workspace/use-workspace.ts` | one query definition for loader + hook; mutation; safe error messages |
| Route | `apps/web/src/routes/index.tsx` | loader for SSR; component composes hook + shared UI |
| Composition point | `apps/web/src/router.tsx` | Convex + Query + router wiring in one place |
| Build-time contribution | `apps/web/src/shell/app-nav.tsx` | typed nav list (plugin stage 1); router-driven Mantine link |

## Open risks
| Risk | Spike | When | Status |
|---|---|---|---|
| Version fit: Start, Mantine template (Yarn → pnpm), `@convex-dev/react-query`, Vite+ | Scaffold, install, run, build | before starter | **Done** — passed 2026-11-28 (STACK → Version-fit spike) |
| Stage 2 runtime activation vs typed route tree, Vite bundle, Convex deploy | Toggle 1 bundled plugin (nav item + command) at runtime | extensions area | **Accepted** |
| Connector seam: where external data runs (Convex action vs Start server) | Fetch 1 external source through the seam; show it in a page | backend area | **Accepted** |
| Zero-cost SSR hosting + Convex + phone access | Deploy hello-world Start + Convex on free tiers; check quota-limit behaviour | hosting area | **Accepted** |
| `@convex-dev/react-query` is 0.x (0.1.0) | Watch releases; adapter API may change | data area | Proposed |
| Node 26 vs tool engine ranges | Pin 26, run install with engine checks, CI | tooling task 1 | Proposed. All engine ranges accept 26 (registry, 2026-11-29). `pnpm install` + `pnpm dev` passed on Node v26 (user machine, 2026-11-28) |

## Terms
| Term | Meaning |
|---|---|
| Module | Small interface + private implementation. Not the same as a package. |
| Package | Workspace unit with declared exports. |
| Seam | Place where behaviour can change without editing callers. |
| Capability | Functionality with its own interface (e.g. search). |
| Provider | Concrete implementation of a capability. |
| Plugin | Trusted contribution to the host. Can add providers, routes, commands, UI. |
| Host | `apps/web`. Owns composition and provider selection. |
| Execution target | Browser, server, backend, external process or pure code. |
| Activation vs installation | Turn on deployed code vs add new code. |
