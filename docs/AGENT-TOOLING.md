# Agent tooling
Surfaces: planning = Claude chat, ChatGPT; coding = Claude Code, Codex, Antigravity — **Accepted** (T-1)

| Name | Type (skill / plugin / MCP / hook / agent) | Tier (global / repo) | Surfaces | Use for | Status | Source |
|---|---|---|---|---|---|---|
| AGENTS.md (+ loader files each agent needs) | instructions | repo | all coding agents | shared rules | Proposed (src: AGENT-TOOLING, no log entry). Which loader files each agent reads → Deferred → tooling (tooling-4) | — |
| Matt Pocock skills (grilling, research, codebase-design) | skill | Deferred → tooling | Claude Code, Codex | planning, design | **Accepted** as wanted (V-7); install and tier → Deferred → tooling | github.com/mattpocock/skills |
| Karpathy guidelines (community) | skill | Deferred → tooling | coding agents | simplicity discipline | **Accepted** as wanted (V-7); install and tier → Deferred → tooling | github.com/multica-ai/andrej-karpathy-skills |
| Convex `guidelines.md` | instructions | repo | coding agents | backend | **Accepted** (tooling-3): keep `packages/convex/convex/_generated/ai/guidelines.md`; AI-file auto-install off; `packages/convex/AGENTS.md`/`CLAUDE.md` own text, pnpm only. Not applied yet (slice tooling/02) | docs.convex.dev/cli/reference/ai-files |
| TanStack Intent | skill source | repo | coding agents | library guidance | Proposed (src: starter build). pnpm 12 lists `@tanstack/react-router` and `@tanstack/react-start` skills as "awaiting approval" (`pnpm approve`). Not approved → Deferred → tooling (starter-7) | tanstack.com/intent |
| Design skill/plugin | skill/plugin | Deferred → ui | coding agents | UI look | Deferred → ui (research first) | — |
| Scoped AGENTS.md per package | instructions | repo | coding agents | one-module work | Deferred → tooling | — |

## Not chosen
| Name | Why not chosen |
|---|---|
| Convex agent skills (all 34, auto-installed) | install runs `npx skills@latest`, no subset option, two copies (tooling-3). Which skills, if any → Deferred → backend (tooling-3.2) |
