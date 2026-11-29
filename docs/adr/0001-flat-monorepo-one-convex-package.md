# 0001: Flat monorepo with one Convex package
Status: Accepted
Date: 2026-11-28

## Context
The starter must stay simple and still grow into modules. Splitting the backend into many packages (`convex-search`, `convex-storage`) adds overhead and fights Convex codegen and deployment.

## Decision
- One monorepo: `apps/web`, `packages/ui`, `packages/convex`. `packages/core` only when earned.
- Flat packages. Internal modules before new packages.
- One `packages/convex`. Ordinary modules → local Convex Components → distributed Components, on evidence.

## Consequences
- Fewer packages, one backend deployment per environment.
- Boundaries inside packages need lint rules, not folder names.
- A later split needs a real reason from ARCHITECTURE → Package extraction.
