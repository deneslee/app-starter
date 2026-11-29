# AGENTS.md

## Project
Reusable starter for modular web apps. Trusted plugins. One user. Desktop first, usable on a phone.

## Planning docs
PLAN-MAP.md lists every planning doc and its repo path.

## Read first
- docs/CONTEXT.md: project words; use them in code and messages
- docs/ARCHITECTURE.md: structure, ownership, reference examples
- docs/QUALITY.md: code and UI rules
- docs/CONTRACTS.md: rules that code must follow

## Packages
Before you work in a package, read its `AGENTS.md` if it has one. Today: `packages/convex/AGENTS.md` (Convex rules and `convex/_generated/ai/guidelines.md`).

## Constraints
- Package manager: pnpm 12 via Corepack (`packageManager`), pnpm workspaces. — **Accepted** (C-4)
- Never npx. Use `pnpm dlx` / `pnpm exec`. — **Accepted** (C-4)
- Fixed stack: TanStack Start, React, TypeScript, Mantine, Convex. — **Accepted** (C-4)
- Runtime: Node 26 LTS. — **Accepted** (starter-2, tooling-11). The repo pins 24.21.0 until slice tooling/01 is done.
- Vite+ is a project devDependency only (dev, build, test, check). It does not manage Node or pnpm. — **Accepted** (starter-4)
- Versions: outside packages only through the catalog (`catalog:`, add with `pnpm add --save-catalog`); our packages through `workspace:*`. — **Accepted** (tooling-16)
- New package versions install only after 1 day (`minimumReleaseAge`). Do not add excludes to get around it. — **Accepted** (tooling-5)
- Never add Vite+ markers to an `AGENTS.md` file. — **Accepted** (tooling-4)
- Keep `packages/convex/convex/_generated` committed after a schema or function change (`pnpm dev` regenerates it).

## Working rules
- Think first. Say your assumptions. If something is unclear, stop and ask. Do not guess. — **Accepted** (tooling-12.3)
- Keep it simple. Write the least code that does the task. No extra features, options or abstractions. — **Accepted** (tooling-12.3)
- Change only what the task needs. Do not reformat or refactor nearby code. Remove only what your change made unused. — **Accepted** (tooling-12.3)
- Work to checks. Turn the task into criteria you can test, then loop until they pass. — **Accepted** (tooling-12.3)

## Commands
Verified in the build session (Linux) and CI (GitHub Actions ubuntu-latest), 2026-11-28.

| Command | Use |
|---|---|
| `pnpm install` | install (pnpm 12 via Corepack) |
| `pnpm dev` | local Convex + web app on http://localhost:3000 |
| `pnpm check` | format + lint (`vp check`), typecheck, unused code (Knip) |
| `pnpm check:fix` | auto-fix format and lint |
| `pnpm test` | Vitest (UI) + convex-test (backend) |
| `pnpm build` | production build of `apps/web` |

The local Convex backend does not start when `TZ` is set. Unset `TZ` before `pnpm dev`.
After slice tooling/01: a pre-commit hook runs `vp check --fix` on staged files (`VP_GIT_HOOKS=0` skips it), and `pnpm exec taze -r` lists dependency updates (run it only when the user asks).

## Rules
- Copy the patterns of the reference examples (docs/ARCHITECTURE.md → Reference examples).
- Do not change Accepted decisions. Write proposals in the slice's Agent record.
- Native API first. No new abstraction without a real need (docs/QUALITY.md).
- Import packages only through their exports (CONTRACTS K1.1). Current exports — Proposed (ARCHITECTURE): `@app/ui`, `@app/ui/test-utils`, `@app/convex/api`.
- Run `pnpm check && pnpm test && pnpm build` before you report work as done.

## Work on a slice
- Work only from the slice file you were given.
- Do its tasks in order. Stop at each "stop for review" mark.
- Write results only into the slice's Agent record: commands run, environment, PASS / CONCERNS / FAIL per task, files changed, open problems, proposals.
- Do not edit other planning docs. Do not plan, interview or research beyond what the slice asks. Do not use planning skills (for example `grilling`, `to-spec`, `to-tickets`, `wayfinder`).
