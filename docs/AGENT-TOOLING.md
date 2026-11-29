# Agent tooling
Surfaces: planning = Claude chat, ChatGPT; coding = Claude Code, Codex, Antigravity — **Accepted** (T-1)

| Name | Type (skill / plugin / MCP / hook / agent) | Tier (global / repo) | Surfaces | Use for | Status | Source |
|---|---|---|---|---|---|---|
| `AGENTS.md` + `CLAUDE.md` (`@AGENTS.md`) next to it | instructions | repo | all coding agents | shared rules | **Accepted** (tooling-4). `AGENTS.md` is the only source. Root and `packages/convex` each get a one-line `CLAUDE.md`. Root `AGENTS.md` points to package files (Antigravity does not load files below the opened folder). All `AGENTS.md` together < 32 KiB (Codex). Not applied yet (agent files slice) | code.claude.com/docs/en/memory; learn.chatgpt.com/docs/agent-configuration/agents-md; antigravity.google/docs/rules |
| Scoped `AGENTS.md` per package | instructions | repo | coding agents | one-module work | Proposed (tooling-4.1): only when a package has its own rules; today `packages/convex` | — |
| Working rules (Karpathy-style, own words) | instructions | repo, in root `AGENTS.md` | all coding agents | simplicity, surgical changes | **Accepted** (tooling-12.3, V-7) | github.com/multica-ai/andrej-karpathy-skills (idea only, no copied text) |
| Matt Pocock skills | plugin | global | Claude Code, Codex | design, TDD, debugging discipline | **Accepted** (tooling-12.2, V-7). User installs per agent: Claude Code `claude plugin install mattpocock-skills@claude-plugins-official`; Codex `codex plugin marketplace add mattpocock/skills` then `codex plugin add mattpocock-skills@mattpocock`. Plugins auto-update (no pin). Antigravity: Not verified. Planning skills in the plugin (`grilling`, `to-spec`, `to-tickets`, `wayfinder`) are not used by coding agents (AGENTS.md → Work on a slice) | github.com/mattpocock/skills |
| Convex `guidelines.md` | instructions | repo | coding agents | backend | **Accepted** (tooling-3): keep `packages/convex/convex/_generated/ai/guidelines.md`; AI-file auto-install off; `packages/convex/AGENTS.md`/`CLAUDE.md` own text, pnpm only. Not applied yet (agent files slice) | docs.convex.dev/cli/reference/ai-files |
| TanStack Router / Start skills | skill (from npm package) | repo | Claude Code (`.claude/skills`), Codex + Antigravity (`.agents/skills`) | library guidance | **Accepted** (tooling-12.1, starter-7): pnpm native `permissions` + `skills.dirs: [.claude/skills, .agents/skills]`; links gitignored by pnpm. Not applied yet (agent files slice). Windows links: Not verified | pnpm.io/agent-skills |
| react-doctor | CLI | — | coding agent (one run) | React health scan | **Accepted** as one manual run (tooling-13): `pnpm dlx react-doctor@<pinned> --no-telemetry`; no skill install, no CI | react.doctor/docs |
| Design skill/plugin | skill/plugin | Deferred → ui | coding agents | UI look | Deferred → ui (research first) | — |

## Not chosen
| Name | Why not chosen |
|---|---|
| Convex agent skills (all 34, auto-installed) | install runs `npx skills@latest`, no subset option, two copies (tooling-3). Which skills, if any → Deferred → backend (tooling-3.2) |
| TanStack Intent CLI | pnpm links package skills natively; Intent is alpha and writes its own guidance block (tooling-12.1) |
| Karpathy plugin / copied `CLAUDE.md` | Claude Code only; own lines in `AGENTS.md` reach all agents (tooling-12.3) |
| Generated loader files per agent | all three agents read `AGENTS.md` (tooling-4) |
