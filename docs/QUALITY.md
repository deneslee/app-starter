# Quality bar

## Code structure
- Component: rendering and local UI state only. — **Accepted** (Q-1)
- Hook: reusable stateful logic. Not for single-use trivial logic. — **Accepted** (Q-1)
- Pure function: transforms and calculations. — **Accepted** (Q-1)
- Shared component or wrapper only when it makes the code simpler. — **Accepted** (Q-1)
- Deep modules: small interface, much hidden behaviour. Delete wrappers that only forward calls. — **Accepted**
- Module before package. Native before custom. Concrete before generic. Direct before indirect. Composition before engine. Extract on evidence. — **Accepted**
- KISS, YAGNI, AHA. No empty folders, speculative registries or pass-through layers. — **Accepted**

## UI
- Visual standard: like Supabase. Primary color blue. Light mode: top nav and sidebars dark, content light. — **Accepted** (Q-2.1). Design skill → Deferred → ui
- Color scheme: light and dark from the start. Default follows the system. Toggle in settings. — **Accepted** (Q-2.2)
- Responsive targets: desktop primary. Phone works, not polished. — **Accepted** (C-4)
- Accessibility: Mantine defaults + keyboard access in the shell. — Proposed (src: QUALITY, no log entry)

## Tests
- Starter test level: fast checks only — typecheck, lint, format, unused code, Vitest + Testing Library, convex-test, build. Locally and on every push. — **Accepted** (Q-3)
- Slow checks (visual, real-backend, end-to-end) → Deferred → tooling (tooling-6).
- Test behaviour through public interfaces. — **Accepted**
- Performance expectations (Q-4): Proposed — Deferred → hosting (src: migration draft, no source)

## Review checklist
- [ ] Follows the reference example for this layer
- [ ] No file mixes unrelated concerns
- [ ] Uses native library APIs before custom code
- [ ] UI checked in a browser at all target widths
- [ ] Follows the CONTRACTS rules that have no automatic check (CONTRACTS → Enforcement) (src: migration draft, K-6)
