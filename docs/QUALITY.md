# Quality bar

## Code structure
- Component: rendering and local UI state only. — **Accepted**
- Hook: reusable stateful logic. Not for single-use trivial logic. — **Accepted**
- Pure function: transforms and calculations. — **Accepted**
- Shared component or wrapper only when it makes the code simpler. — **Accepted**
- Deep modules: small interface, much hidden behaviour. Delete wrappers that only forward calls. — **Accepted**
- Module before package. Native before custom. Concrete before generic. Direct before indirect. Composition before engine. Extract on evidence. — **Accepted**
- KISS, YAGNI, AHA. No empty folders, speculative registries or pass-through layers. — **Accepted**

## UI
- Visual standard: like Supabase. Primary color blue. Light mode: top nav and sidebars dark, content light. — **Accepted**
- Color scheme: light and dark from the start. Default follows the system. Toggle in settings. — **Accepted**
- Responsive targets: desktop primary. Phone works, not polished. — **Accepted**
- Accessibility: Mantine defaults + keyboard access in the shell. — Proposed

## Tests
- Starter test level: fast checks only — typecheck, lint, format, unused code, Vitest + Testing Library, convex-test, build. Locally and on every push. — **Accepted**
- Slow checks (visual, real-backend, end-to-end) → Deferred → tooling.
- Test behaviour through public interfaces. — **Accepted**

## Review checklist
- [ ] Follows the reference example for this layer
- [ ] No file mixes unrelated concerns
- [ ] Uses native library APIs before custom code
- [ ] UI checked in a browser at all target widths
