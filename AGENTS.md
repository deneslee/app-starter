# AGENTS.md

## Project
Reusable starter for modular web apps. Trusted plugins. One user. Desktop first, usable on a phone.

## Read first
- docs/ARCHITECTURE.md: structure, ownership, reference examples
- docs/QUALITY.md: code and UI rules
- docs/CONTRACTS.md: rules that code must follow
- docs/plan/README.md: current area and next step

## Commands
| Command | Use |
|---|---|
| `pnpm install` | install (pnpm 12 via Corepack) |
| `pnpm dev` | local Convex + web app on http://localhost:3000 |
| `pnpm check` | format + lint (`vp check`), typecheck, unused code (Knip) |
| `pnpm check:fix` | auto-fix format and lint |
| `pnpm test` | Vitest (UI) + convex-test (backend) |
| `pnpm build` | production build of `apps/web` |

Run `pnpm check && pnpm test && pnpm build` before you report work as done.
The local Convex backend does not start when `TZ` is set. Unset `TZ` before `pnpm dev`.
Tool choices beyond these commands → Deferred → tooling.

## Rules
- Copy the patterns of the reference examples (docs/ARCHITECTURE.md → Reference examples).
- Do not change Accepted decisions. Propose changes in the area doc.
- pnpm only. Never npx. Use `pnpm dlx` / `pnpm exec`.
- Native API first. No new abstraction without a real need (docs/QUALITY.md).
- Import packages only through their exports (CONTRACTS K1.1). Current exports — Proposed (ARCHITECTURE): `@app/ui`, `@app/ui/test-utils`, `@app/convex/api`.
- After a schema or function change, keep `packages/convex/convex/_generated` committed (`pnpm dev` regenerates it).
