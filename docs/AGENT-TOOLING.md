# Agent tooling

Surfaces — **Accepted**: coding = Claude Code, Codex, Antigravity. Planning = Claude chat, ChatGPT.

| Name | Type (skill/plugin/MCP) | Tier (global/repo) | Surfaces | Use for | Status | Source |
|---|---|---|---|---|---|---|
| AGENTS.md (+ loader files each agent needs) | instructions | repo | all coding agents | shared rules | **Accepted**. Which loader files each agent reads → Deferred → tooling (Not researched) | — |
| Matt Pocock skills (grilling, research, codebase-design) | skill | → tooling | Claude Code, Codex | planning, design | **Accepted** | github.com/mattpocock/skills |
| Karpathy guidelines (community) | skill | → tooling | coding agents | simplicity discipline | **Accepted** | github.com/multica-ai/andrej-karpathy-skills |
| Convex agent skills | skill | repo | coding agents | backend | Proposed, Not researched. Note: `convex dev` prints "Convex AI files are not installed" (`convex ai-files install`) | docs.convex.dev/ai |
| TanStack Intent | skill source | repo | coding agents | library guidance | Proposed. Note: pnpm 12 lists `@tanstack/react-router` and `@tanstack/react-start` skills as "awaiting approval" (`pnpm approve`). Not approved in the starter → decide in tooling | tanstack.com/intent |
| Design skill/plugin | skill/plugin | → ui | coding agents | UI look | Deferred → ui (research first) | — |
| Scoped AGENTS.md per package | instructions | repo | coding agents | one-module work | Deferred → tooling | — |

## Rejected
| Name | Why not |
|---|---|
| — | — |
