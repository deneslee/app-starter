# Agent tooling

Surfaces — **Accepted**: coding = Claude Code, Codex, Antigravity. Planning = Claude chat, ChatGPT.

| Name | Type (skill/plugin/MCP) | Tier (global/repo) | Surfaces | Use for | Status | Source |
|---|---|---|---|---|---|---|
| AGENTS.md (+ loader files each agent needs) | instructions | repo | all coding agents | shared rules | **Accepted**. Which loader files each agent reads → Deferred → tooling (Not researched) | — |
| Matt Pocock skills (grilling, research, codebase-design) | skill | Deferred → tooling | Claude Code, Codex | planning, design | **Accepted** as wanted (V-7); install and tier → tooling | github.com/mattpocock/skills |
| Karpathy guidelines (community) | skill | Deferred → tooling | coding agents | simplicity discipline | **Accepted** as wanted (V-7); install and tier → tooling | github.com/multica-ai/andrej-karpathy-skills |
| Convex `guidelines.md` | instructions | repo | coding agents | backend | **Accepted** (tooling-3): keep `packages/convex/convex/_generated/ai/guidelines.md`; AI-file auto-install off (`convex.json` `aiFiles.enabled: false`, `skills.agents: []`); `packages/convex/AGENTS.md`/`CLAUDE.md` own text, pnpm only | docs.convex.dev/cli/reference/ai-files |
| Convex agent skills | skill | — | coding agents | backend | Removed (tooling-3): install runs `npx skills@latest`, no subset option, two copies. Which skills, if any → Deferred → backend | docs.convex.dev/ai |
| TanStack Intent | skill source | repo | coding agents | library guidance | Proposed. Note: pnpm 12 lists `@tanstack/react-router` and `@tanstack/react-start` skills as "awaiting approval" (`pnpm approve`). Not approved in the starter → Deferred → tooling | tanstack.com/intent |
| Design skill/plugin | skill/plugin | → ui | coding agents | UI look | Deferred → ui (research first) | — |
| Scoped AGENTS.md per package | instructions | repo | coding agents | one-module work | Deferred → tooling | — |

## Rejected
| Name | Why not |
|---|---|
| N/A — nothing rejected yet | |
