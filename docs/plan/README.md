# Plan

## Status
Foundation done. Starter done (2026-11-28): version-fit spike passed; starter built and verified (install, check, test, build, `pnpm dev`, live two-tab update, shell at desktop + phone widths, light + dark). Next mode: Area → tooling.

## Areas
Order — **Accepted**: version-fit spike → starter → tooling → ui → backend → data → extensions → hosting.

| ID | Area | Status | Depends on | Doc |
|---|---|---|---|---|
| spike | version fit | done | — | STACK.md → Version-fit spike |
| starter | structure, golden examples, minimal shell | done — waiting for user review | spike | ARCHITECTURE.md → Reference examples |
| tooling | monorepo, Vite+, lint, CI, agent loader files | not started | starter | areas/tooling.md |
| ui | Mantine theme (Supabase-like, blue, dark chrome, light + dark), full shell, design skill | not started | tooling | areas/ui.md |
| backend | Convex modules, auth, connector seam spike | not started | ui | areas/backend.md |
| data | Query, Zustand, TanStack DB, schema | not started | backend | areas/data.md |
| extensions | plugin stages 2–4 (runtime toggle spike), provider seams | not started | data | areas/extensions.md |
| hosting | zero-cost deploy (spike), remote/phone access | not started | extensions | areas/hosting.md |
| features | product | out of starter scope | all | — |

## Starter decisions to confirm (all Proposed)
| ID | Decision | Recommendation |
|---|---|---|
| S-1 | Package names `@app/web`, `@app/ui`, `@app/convex` | keep: neutral when the starter is copied |
| S-2 | Node 24 LTS (`.node-version` 24.21.0) | keep: LTS to 2028-04 |
| S-3 | Template extras left out: Storybook, stylelint, Renovate, bundle visualizer | decide in tooling |
| S-4 | Vite+ as project devDependency only (dev, build, test, check); not managing Node/pnpm | keep |
| S-5 | Typecheck with `tsc` per package; `vp check` = format + lint only | keep: reliable per package |
| S-6 | Color scheme stored by Mantine (localStorage); no Zustand yet | keep until data area |
| S-7 | TanStack Intent skills from pnpm 12 (`pnpm approve`) not approved | decide in tooling |
| S-8 | Mutations through `useMutation` from `convex/react` (not Query `useMutation`) | keep: native, enough for now |

## Risks and spikes
ARCHITECTURE → Open risks.

## Next
1. User: review the starter and the S-1…S-8 table.
2. Run the coding-agent prompt (`docs/plan/starter-agent-prompt.md`) on your machine (Windows): install, run, fix, report.
3. New session, Area mode: tooling.
