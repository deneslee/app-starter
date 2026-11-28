# Agent tooling

Surfaces — **Accepted**: coding = Claude Code, Codex, Antigravity. Planning = Claude chat, ChatGPT.

| Name | Type (skill/plugin/MCP) | Tier (global/repo) | Surfaces | Use for | Status | Source |
|---|---|---|---|---|---|---|
| AGENTS.md (+ loader files each agent needs) | instructions | repo | all coding agents | shared rules | **Accepted**. Which loader files each agent reads → Deferred → tooling (Not researched) | — |
| Matt Pocock skills (grilling, research, codebase-design) | skill | Deferred → tooling | Claude Code, Codex | planning, design | **Accepted** as wanted (V-7); install and tier → tooling | github.com/mattpocock/skills |
| Karpathy guidelines (community) | skill | Deferred → tooling | coding agents | simplicity discipline | **Accepted** as wanted (V-7); install and tier → tooling | github.com/multica-ai/andrej-karpathy-skills |
| Convex agent skills | skill | repo | coding agents | backend | Proposed, Not researched. Installed in the starter: 34 skills in `packages/convex/.agents/skills` and `.claude/skills`; 16 tell agents to use npx (V-19, V-20) → decide in tooling | docs.convex.dev/ai |
| TanStack Intent | skill source | repo | coding agents | library guidance | Proposed. Note: pnpm 12 lists `@tanstack/react-router` and `@tanstack/react-start` skills as "awaiting approval" (`pnpm approve`). Not approved in the starter → Deferred → tooling | tanstack.com/intent |
| Design skill/plugin | skill/plugin | → ui | coding agents | UI look | Deferred → ui (research first) | — |
| Scoped AGENTS.md per package | instructions | repo | coding agents | one-module work | Deferred → tooling | — |

## Rejected
| Name | Why not |
|---|---|
| N/A — nothing rejected yet | |
