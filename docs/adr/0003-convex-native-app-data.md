# 0003: App data stays Convex-native
Status: Accepted
Date: 2026-11-28

## Context
Some capabilities must be replaceable. A full backend abstraction would hide Convex live queries, transactions and typed functions, and would cost a lot to build.

## Decision
- App data uses Convex directly. No universal backend layer.
- Replaceable seams only for: storage, search, AI, external data sources/connectors.
- Each seam follows CONTRACTS K3.

## Consequences
- Moving off Convex later means a rewrite of the backend package, not a provider swap.
- Connector and provider seams stay small and testable.
