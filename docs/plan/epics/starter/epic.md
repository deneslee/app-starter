# Epic: starter
Kind: technical
Status: done
Depends on: spike

## Goal and scope
- Goal: the starter installs, runs and proves P-3: one-command dev, live two-tab update, fast checks locally and in CI, minimal shell.
- In scope: structure, reference examples, minimal shell frame (P-3.1).
- Out of scope: full shell (ui), auth and Convex modules (backend), plugin stages 2–4 (extensions), deploy (hosting).
- Done when: the P-3.2 items pass. — met (Verification)

## Inputs
REQUIREMENTS → Core capabilities (P-3.1, P-3.2); C-4; ARCHITECTURE → Structure, Ownership, Composition; CONTRACTS K1–K5; QUALITY Q-1, Q-3; R-1 version-fit spike.

## Questions
| ID | Question | Needs research | Status |
|---|---|---|---|
| starter-3 | Template extras: Storybook, stylelint, Renovate, bundle visualizer | yes | decided in tooling (tooling-5, tooling-13) |
| starter-5 | Typecheck path | yes | decided in tooling (tooling-9) |
| starter-7 | Approve TanStack Intent skills from pnpm 12 (`pnpm approve`)? | yes | decided in tooling (tooling-12.1) |

## Decisions
| ID | Decision | Status |
|---|---|---|
| starter-1 | Package names `@app/web`, `@app/ui`, `@app/convex` | **Accepted** |
| starter-2 | Node 26 LTS (was 24; repo still pins 24.21.0). Details: tooling-11; applied in the tooling checks slice | **Accepted** |
| starter-3 | Template extras: Storybook Deferred → ui; stylelint not chosen now; bundle visualizer Deferred → hosting; Renovate not chosen now (taze by hand) | **Accepted** (tooling-5, tooling-13) |
| starter-4 | Vite+ as project devDependency only (dev, build, test, check); not managing Node or pnpm | **Accepted** |
| starter-5 | Typecheck with `tsc` per package (TS 7 native) + root typecheck; `vp check` = format + lint only | **Accepted** (tooling-9) |
| starter-6 | Color scheme stored by Mantine (localStorage); no Zustand yet | **Accepted** (revisit in data) |
| starter-7 | TanStack Router / Start skills linked by pnpm native approval (`permissions`), not the Intent CLI | **Accepted** (tooling-12.1) |
| starter-8 | Mutations through `useMutation` from `convex/react` (not Query `useMutation`) | **Accepted** |
Updated docs: STACK.md, ARCHITECTURE.md, AGENTS.md.

## Guidance
Reference examples: ARCHITECTURE.md → Reference examples.

## Slices
N/A — built before slices existed (one starter run, 2026-11-28).

## Verification
| What | Environment (OS, shell, versions, date) | Result | Source |
|---|---|---|---|
| Version-fit spike | build session, Linux, 2026-11-28 | pass | STACK.md → Version-fit spike |
| install, check, test, build, `pnpm dev`, live two-tab update, shell at desktop + phone widths, light + dark | build session, Linux, 2026-11-28 | pass | starter run report |
| CI: install → check → test → build | GitHub Actions ubuntu-latest, run 46191693724, 2026-11-28 | pass | review 2026-11-28-foundation-starter |
| install, `pnpm dev` (chose local), two-tab test | user machine, Node v26, 2026-11-28 | pass | user report (V-17) |
| check, test, build, shell check | user machine | not run yet | V-17 |
Review: reviews/2026-11-28-foundation-starter.md.
