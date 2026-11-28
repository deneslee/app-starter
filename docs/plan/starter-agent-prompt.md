# Coding-agent prompt: run the starter

Copy this prompt into Claude Code, Codex or Antigravity at the repo root.

---

Read `AGENTS.md`, `docs/ARCHITECTURE.md` and `docs/QUALITY.md` first.

Task: make the starter install, run and pass all checks on this machine. Then report.

1. Check the tools: `node -v` (24.x), `corepack enable`, `pnpm -v` (must print 12.23.0). Never use npx. Check that `TZ` is not set (the local Convex backend refuses to start with it). Report the OS and shell.
2. `pnpm install`. If pnpm asks about build scripts or "skills awaiting approval", do not approve anything new. Report it.
3. `pnpm check`, then `pnpm test`, then `pnpm build`. Fix errors.
4. `pnpm dev`. First run in an interactive terminal: Convex asks to log in or to develop locally. Choose local. In a non-interactive shell (agent), Convex creates a local deployment without a prompt (docs.convex.dev/cli/agent-mode). Wait for "Convex functions ready" and the web app on http://localhost:3000.
5. Open http://localhost:3000 in two browser tabs. Rename the workspace in tab 1. Tab 2 and its top bar must update without refresh. Open Settings and switch Light / Dark / System. Make the window narrow (phone width): the menu button must open and close the sidebar.
6. If `pnpm dev` changed files in `packages/convex/convex/_generated`, keep the changes (they are committed).

Rules:
- Do not restructure folders or packages. Do not add libraries.
- Keep the reference examples unchanged unless they are broken. If you must change one, explain why.
- Do not change decisions marked Accepted in `docs/`. Put proposals in your report.
- Fix the cause, not the symptom. No `// @ts-ignore`, no disabled lint rules without a reason.

Report:
- Tool versions (node, pnpm).
- Result of each command (pass / fail) and what you fixed, with file paths.
- Result of the two-tab test and the shell check (desktop and phone width, light and dark).
- Open problems and proposals.
