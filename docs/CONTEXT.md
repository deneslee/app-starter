# Context
Reusable starter for modular web apps: TanStack Start, React, TypeScript, Mantine, Convex, pnpm.

All terms below: Proposed (src: ARCHITECTURE → Terms; epic, slice, Agent record from the chat-planning layout).

## Language
**Module**: small interface + private implementation. _Avoid_: package (a package is a different thing).
**Package**: workspace unit with declared exports.
**Seam**: place where behaviour can change without editing callers.
**Capability**: functionality with its own interface (e.g. search).
**Provider**: concrete implementation of a capability.
**Plugin**: trusted contribution to the host. Can add providers, routes, commands, UI.
**Host**: `apps/web`. Owns composition and provider selection.
**Execution target**: browser, server, backend, external process or pure code.
**Activation**: turn on code that is already deployed. _Avoid_: install (for this).
**Installation**: add new code. _Avoid_: activate (for this).
**Epic**: one planned unit of work, technical or product (tooling, ui, a feature). _Avoid_: area, workstream.
**Slice**: one unit of work for the coding agent, inside an epic. _Avoid_: task (a task is one step inside a slice).
**Agent record**: the section of a slice that only the coding agent writes.

## Relationships
- An epic has many slices.
- A capability has one or many providers (K3.6).
- A plugin contributes providers, routes, commands or UI to the host.

## Flagged ambiguities
- "area" (old plan) → epic.
- "task" (old tooling area: "tasks 1–3") → slice. Inside a slice, "task" means one step.
