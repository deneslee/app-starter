# Slice tooling/02: Agent files
Status: not started
Blocked by: tooling/01
Decisions: tooling-3, tooling-3.1 (Proposed), tooling-4, tooling-12.1, tooling-13, tooling-13.1

## Read first
- AGENTS.md → Work on a slice, Constraints, Packages
- docs/AGENT-TOOLING.md
- docs/plan/epics/tooling/epic.md → Decisions (tooling-3, tooling-4, tooling-12.1, tooling-13), Guidance

## Goal
Every coding agent loads the same root rules, Convex agent files run no npx and hold our own text, the TanStack Router and Start skills are linked for all three agents, and one react-doctor scan is recorded.

## Current state
- No root `CLAUDE.md`. `packages/convex/AGENTS.md` and `CLAUDE.md` hold only the Convex section with `npx convex ai-files install`.
- `packages/convex/.agents/skills` and `.claude/skills`: 34 Convex skills each; `packages/convex/skills-lock.json`. No `packages/convex/convex.json`.
- `convex dev` reinstalls AI files at start in an interactive terminal (spawns `npx skills@latest`).
- pnpm lists `@tanstack/react-router` and `@tanstack/react-start` skills as awaiting approval. No `permissions` in `pnpm-workspace.yaml`.

## Desired behaviour
- `packages/convex/convex.json`: `{ "aiFiles": { "enabled": false, "skills": { "agents": [] } } }` (exact shape per Convex docs).
- Keep `packages/convex/convex/_generated/ai/guidelines.md`. Remove `packages/convex/.agents/skills`, `packages/convex/.claude/skills`, `packages/convex/skills-lock.json`.
- `packages/convex/AGENTS.md`: our own short text, pnpm only, no Convex markers. It tells agents to read `convex/_generated/ai/guidelines.md` before Convex work, and how to refresh it (tooling-3.1).
- `CLAUDE.md` with the single line `@AGENTS.md` at the repo root and in `packages/convex`.
- All `AGENTS.md` files together under 32 KiB.
- `pnpm-workspace.yaml`: `permissions` with `skills: true` for `@tanstack/react-router` and `@tanstack/react-start`; `skills.dirs: [.claude/skills, .agents/skills]`. pnpm links the skills and writes its `.gitignore` block.
- One react-doctor scan recorded; no code changes from it.

## Key interfaces
- `CLAUDE.md`, `packages/convex/AGENTS.md`, `packages/convex/CLAUDE.md`, `packages/convex/convex.json`
- `pnpm-workspace.yaml` → `permissions`, `skills.dirs`; `.claude/skills/`, `.agents/skills/`

## Tasks
- [ ] 1. Convex AI files: add `convex.json`, remove the skill folders and lock file, rewrite `packages/convex/AGENTS.md`, set `packages/convex/CLAUDE.md` to `@AGENTS.md`. Run `pnpm dev` in an interactive terminal; record that no npx process starts and the AI files are not rewritten (check `git status`).
- [ ] 2. Loader: add root `CLAUDE.md` (`@AGENTS.md`). Measure the size of all `AGENTS.md` files; record it. — stop for review
- [ ] 3. TanStack skills: write `permissions` and `skills.dirs` by hand (`pnpm approve` needs a terminal), run `pnpm install`, then `pnpm permissions`. Record the linked skill names and the `.gitignore` blocks.
- [ ] 4. react-doctor: run `pnpm dlx react-doctor@0.9.23 -y --no-telemetry --no-supply-chain` at the repo root. Record the score, the categories and the top findings. Do not fix code; write fixes as Proposals.
- [ ] 5. Load check: in your own agent, start a session at the repo root and in `packages/convex`, and record which instruction files and skills loaded. Write a short check prompt for the user to run in the other two agents (Claude Code, Codex, Antigravity).
- [ ] 6. No npx: search the repo for `npx` (exclude `node_modules`, generated files agents do not read); record the result. Run `pnpm check`, `pnpm test`, `pnpm build`. Record OS, shell, Node and pnpm versions. — stop for review

## Acceptance criteria
- [ ] `pnpm dev` starts no npx process; Convex AI files stay unchanged after `pnpm dev`
- [ ] Root and `packages/convex` each have `AGENTS.md` + `CLAUDE.md` (`@AGENTS.md`); all `AGENTS.md` < 32 KiB together
- [ ] TanStack skills linked in `.claude/skills` and `.agents/skills`; links gitignored
- [ ] react-doctor result recorded
- [ ] Load check recorded for your agent; prompt ready for the other two
- [ ] No `npx` in repo files that agents read; `pnpm check`, `pnpm test`, `pnpm build` pass

## Verify
- "`pnpm dev` runs `npx skills@latest` today" (Not verified) → task 1, before and after the change.
- "pnpm skill links work on Windows and Antigravity reads them" (Not verified) → user check after the slice.
- "Root rules load in Claude Code, Codex and Antigravity" (Not verified) → task 5 + user check.
- "react-doctor 0.9.23 (TypeScript `<6` inside) scans TS 7 code" (Not verified) → task 4.

## Out of scope
- Convex agent skills (Deferred → backend, tooling-3.2)
- Pocock plugin (global, user installs)
- Fixes from react-doctor findings
- Editing root `AGENTS.md` or other planning docs: write proposals in the Agent record

## Agent record
(Coding agent only.)
- Environment:
- Commands run:
- Tasks:
- Acceptance criteria:
- Files changed:
- Open problems:
- Proposals (not applied):
