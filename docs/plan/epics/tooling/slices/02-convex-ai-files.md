# Slice tooling/02: Convex AI files
Status: not started
Blocked by: tooling/01
Decisions: tooling-3

## Read first
- AGENTS.md → Work on a slice, Constraints (never npx)
- epic.md (tooling) → Decisions → tooling-3, tooling-3.1
- `packages/convex/convex/_generated/ai/guidelines.md`

## Goal
Convex AI files never reinstall themselves, no repo file tells an agent to run npx, and the Convex guidelines stay.

## Current state
- `packages/convex/.agents/skills` and `packages/convex/.claude/skills`: 34 Convex skills each, committed (V-20).
- `packages/convex/skills-lock.json` exists.
- `packages/convex/AGENTS.md` and `CLAUDE.md` hold only the Convex section, with `npx convex ai-files install` (V-19).
- No `packages/convex/convex.json`.
- `convex/_generated/ai/guidelines.md` has no `npx`.

## Desired behaviour
- `pnpm dev` does not install or update AI files.
- `packages/convex/AGENTS.md` is our own text: Convex rules from `guidelines.md`, pnpm only, no Convex markers.
- `packages/convex/CLAUDE.md` loads the same text (one source).

## Key interfaces
- `packages/convex/convex.json`: `aiFiles.enabled: false`, `aiFiles.skills.agents: []`

## Tasks
- [ ] 1. Before any change, start `pnpm dev` once. Record whether its output shows an AI-file or skills install (and any `npx` run).
- [ ] 2. Add `packages/convex/convex.json`. Delete `packages/convex/.agents/skills`, `packages/convex/.claude/skills`, `packages/convex/skills-lock.json`.
- [ ] 3. Read `guidelines.md`. Rewrite `packages/convex/AGENTS.md` (pnpm only). Make `CLAUDE.md` load the same text.
- [ ] 4. Start `pnpm dev` again. Check: no AI-file install; `AGENTS.md` and `CLAUDE.md` unchanged. Run `pnpm check`, `pnpm test`, `pnpm build`. — stop for review

## Acceptance criteria
- [ ] `convex.json` has the two keys above
- [ ] The two skill folders and `skills-lock.json` are gone
- [ ] No `npx` in `packages/convex/AGENTS.md`, `CLAUDE.md` or any file an agent reads
- [ ] A second `pnpm dev` leaves both files unchanged
- [ ] `pnpm check`, `pnpm test`, `pnpm build` pass

## Verify
"`pnpm dev` runs `npx skills@latest` today" (Not verified) → task 1 records it.

## Out of scope
- Choosing Convex skills (tooling-3.2 → backend)
- The guidelines refresh process (tooling-3.1, Proposed)
- Root loader files (tooling-4)

## Agent record
(Coding agent only.)
- Environment:
- Commands run:
- Tasks:
- Acceptance criteria:
- Files changed:
- Open problems:
- Proposals (not applied):
