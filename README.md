# App starter

Reusable starter for modular web apps: TanStack Start, React, TypeScript, Mantine, Convex, pnpm.
Plans and rules are in `docs/`. Agents start with `AGENTS.md`.

## Requirements

- Node 24 LTS (`.node-version`)
- pnpm 12 through Corepack: `corepack enable` (version comes from `package.json`)

## Commands

| Command | What it does |
|---|---|
| `pnpm install` | Install all workspace packages |
| `pnpm dev` | Start local Convex, then the web app on http://localhost:3000 |
| `pnpm check` | Format + lint (`vp check`), typecheck (tsc per package), unused code (Knip) |
| `pnpm check:fix` | Fix format and lint problems that can be fixed automatically |
| `pnpm test` | Vitest: UI tests (jsdom) and Convex tests (convex-test) |
| `pnpm build` | Production build of the web app |

## First run

`pnpm dev` runs `convex dev` in `packages/convex`. On the first run in an interactive terminal it
asks you to log in or to develop locally without an account. Choose local. In a non-interactive
shell (a coding agent) it creates a local deployment without a prompt. Convex writes `packages/convex/.env.local`; the
web app reads the deployment URL from there.

## Layout

```text
apps/web/          host: routes, composition, app modules
packages/ui/       shared components and theme (Mantine)
packages/convex/   Convex backend: schema, queries, mutations (_generated is committed)
```

## Troubleshooting

- `Local backend did not start on port 3210`: the local Convex backend refuses to start when the
  `TZ` environment variable is set. Unset it for `pnpm dev`.
- `VITE_CONVEX_URL is missing`: start with `pnpm dev` from the repo root, not inside `apps/web`.
