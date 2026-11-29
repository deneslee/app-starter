# Plan

## Status
Foundation done. Starter done (2026-11-28): version-fit spike passed. Verified in the build session (Linux): install, check, test, build, `pnpm dev`, live two-tab update, shell at desktop + phone widths, light + dark. CI verified on GitHub Actions ubuntu-latest (run 46191693724, 2026-11-28). User machine (Node v26, 2026-11-28, user report): install, `pnpm dev`, two-tab test passed; check/test/build not run yet.
Review done 2026-11-28 (docs + code at `2c7d2d1`): `docs/plan/review-2026-11-28.md`. Accepted doc fixes applied.
Tooling round 2 (2026-11-29): tooling-2, tooling-3, tooling-10, tooling-11 Accepted; tasks 1–3 ready for the coding agent; not run yet.
Next mode: Area → tooling.

## Record
| Item | Value |
|---|---|
| Docs of record | repo `docs/` + root `AGENTS.md` — **Accepted** (V-13, 2026-11-28). claude.ai Project files hold only a pointer. |
| Code | `deneslee/app-starter`, branch `main` |
| Starter commit | `2c7d2d1` (2026-11-28, "feat: init") |

## Areas
Order — **Accepted**: version-fit spike → starter → tooling → ui → backend → data → extensions → hosting.

| ID | Area | Status | Depends on | Doc |
|---|---|---|---|---|
| spike | version fit | done | — | STACK.md → Version-fit spike |
| starter | structure, golden examples, minimal shell | done — reviewed 2026-11-28 | spike | ARCHITECTURE.md → Reference examples |
| tooling | K1 checks, agent loader files, Convex AI files, skills, dependency updates, Windows parity | research — scope Accepted; tooling-2, -3, -10, -11 decided; tasks 1–3 ready | starter | areas/tooling.md |
| ui | Mantine theme (Supabase-like, blue, dark chrome, light + dark), full shell, design skill | not started | tooling | areas/ui.md |
| backend | Convex modules, auth, connector seam spike | not started | ui | areas/backend.md |
| data | Query, Zustand, TanStack DB, schema | not started | backend | areas/data.md |
| extensions | plugin stages 2–4 (runtime toggle spike), provider seams | not started | data | areas/extensions.md |
| hosting | zero-cost deploy (spike), remote/phone access | not started | extensions | areas/hosting.md |
| features | product | out of starter scope | all | — |

## Starter decisions
| ID | Decision | Status |
|---|---|---|
| starter-1 | Package names `@app/web`, `@app/ui`, `@app/convex` | **Accepted** |
| starter-2 | Node 26 LTS (was 24; repo still pins 24.21.0) | **Accepted** — details tooling-11 (26.13.1, engines `>=26.0.0`, `@types/node` 26); apply in tooling task 1 |
| starter-3 | Template extras left out: Storybook, stylelint, Renovate, bundle visualizer | Deferred → tooling |
| starter-4 | Vite+ as project devDependency only (dev, build, test, check); not managing Node/pnpm | **Accepted** |
| starter-5 | Typecheck with `tsc` per package (TS 7 native); `vp check` = format + lint only | Proposed — Deferred → tooling (tooling-9) |
| starter-6 | Color scheme stored by Mantine (localStorage); no Zustand yet | **Accepted** (revisit in data) |
| starter-7 | TanStack Intent skills from pnpm 12 (`pnpm approve`) not approved | Deferred → tooling |
| starter-8 | Mutations through `useMutation` from `convex/react` (not Query `useMutation`) | **Accepted** |

## Open review items
| ID | Item | Status |
|---|---|---|
| V-7, V-9, V-10 | skills wanted; auth not replaceable; K4.1–K4.4 | **Accepted** 2026-11-28 |
| V-12 | Coverage table not saved | open |
| V-17 | Starter on the user's machine | partly: `pnpm install`, `pnpm dev` (chose local), two-tab test passed (user report, Node v26, 2026-11-28). `pnpm check`, `test`, `build`, shell check: not run yet |
| V-19…V-30 | Code findings | assigned to areas (review file → Part 2) |

## Risks and spikes
ARCHITECTURE → Open risks.

## Next
1. Done 2026-11-28: starter decisions and V-7, V-9, V-10 answered.
2. Done 2026-11-28: claude.ai Project files hold only a pointer to repo `docs/`.
3. User: on your machine run `pnpm check`, `pnpm test`, `pnpm build` and the shell check (prompt steps 3 and 5).
4. Done 2026-11-29: tooling-2, tooling-3, starter-2 details decided (`docs/plan/areas/tooling.md`).
5. Coding agent: tooling tasks 1–3 (`docs/plan/areas/tooling.md` → Tasks), stop for review after each; record results in → Verification.
6. Planning chat, Area mode: tooling round 3 → research tooling-4 (loader files, V-29), tooling-9 (typecheck), tooling-8 (task runner); then tooling-5…tooling-7.
