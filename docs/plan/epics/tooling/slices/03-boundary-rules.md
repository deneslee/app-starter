# Slice tooling/03: Boundary rules
Status: not started
Blocked by: tooling/02
Decisions: tooling-2, tooling-10

## Read first
- AGENTS.md → Work on a slice
- CONTRACTS.md → K1, Enforcement
- epic.md (tooling) → Guidance (rule map)

## Goal
`pnpm check` fails locally and in CI when code breaks K1.1, K1.2, K1.4 or K1.6.

## Current state
Root `vite.config.ts` holds `fmt` + `lint` with `oxc-config-mantine`. No boundary rules. K1 rules are checked by review only.

## Desired behaviour
- Each row of the rule map is active in root `vite.config.ts` → `lint`.
- A violation fails `pnpm check` with a message that names the K-rule.
- Type-only imports count (`allowTypeImports: false`, `ignoreTypes: false`).
- Current code passes.

## Key interfaces
- Root `vite.config.ts` → `lint`: `import` plugin, `no-restricted-imports` with per-folder `overrides`, `import/no-cycle`. No new config file.

## Tasks
- [ ] 1. Add the rule map from epic.md (tooling) → Guidance.
- [ ] 2. For each row, add one deliberate violation, run `pnpm check`, record that it fails with the K-message, then remove it.
- [ ] 3. Add one cycle between two packages (e.g. `@app/ui` ↔ a temporary import back). If `pnpm check` does not report it, stop and report (tooling-2.1).
- [ ] 4. Run `pnpm check`, `pnpm test`, `pnpm build`. Push and record the CI run. — stop for review

## Acceptance criteria
- [ ] Every rule-map row: its deliberate violation fails `pnpm check` with the K-message
- [ ] The cross-package cycle fails `pnpm check`, or the slice stops and reports
- [ ] Clean code passes `pnpm check`, `pnpm test`, `pnpm build`
- [ ] CI passes on the pushed commit

## Verify
- `import/no-cycle` follows `@app/*` workspace links across packages (Not verified) → task 3.
- `vp check` (Vite+ 1.8.0) passes lint `overrides` through to Oxlint (Not verified) → task 2.

## Out of scope
- dependency-cruiser (tooling-2.1)
- Checks for other K-rules (CONTRACTS → Enforcement)
- Typecheck path (tooling-9)

## Agent record
(Coding agent only.)
- Environment:
- Commands run:
- Tasks:
- Acceptance criteria:
- Files changed:
- Open problems:
- Proposals (not applied):
