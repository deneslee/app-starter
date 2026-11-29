# 0002: Trusted plugins with a staged lifecycle
Status: Accepted
Date: 2026-11-28

## Context
The goal is runtime plugins. Typed route trees, bundling and Convex deployment limit what can load at runtime. Untrusted code would need a sandbox and permissions.

## Decision
- Only trusted first-party or reviewed third-party plugins. No sandbox claim.
- Stages: build-time registration → runtime activation → managed install → independent loading where possible.
- The starter implements stage 1 only, shaped so stage 2 needs no restructure.
- Install, activate and replace-default are separate, explicit steps. Uninstall keeps data.

## Consequences
- No plugin engine, loader or registry in the starter.
- Stage 2+ needs a spike in the extensions epic.
- Opening to untrusted plugins would need a new ADR.
