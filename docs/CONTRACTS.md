# Contracts
One rule per line: ID `K<section>.<n>`, rule, status.

## Module public APIs
- K1.1 Import a package only through its declared exports. No deep or relative-bypass imports. — **Accepted**
- K1.2 No dependency cycles between packages. — **Accepted**
- K1.3 A module has a small interface and private internals. Do not export every helper. — **Accepted**
- K1.4 UI does not import host, product or backend internals. — **Accepted**
- K1.5 Core (if it exists) does not import host, UI, product or concrete providers. — **Accepted**
- K1.6 Each entry point has one execution target: browser, server, backend, external, pure. Shared code imports only what is safe on all its targets. — **Accepted**
- K1.7 No secrets in browser code. — **Accepted**

## Plugin contract
- K2.1 Trusted first-party or reviewed third-party plugins only. Trusted ≠ sandboxed. — **Accepted**
- K2.2 A plugin declares an id, an owner, its contributions and an execution target per entry point. Registration is explicit. — **Accepted**
- K2.3 Each capability defines and validates its own contribution type. Core does not know all types. — **Accepted**
- K2.4 Install, activate and replace-default are three separate, explicit steps. — **Accepted**
- K2.5 Required provider missing or incompatible → clear error. Optional plugin fails → disable only that plugin. No silent fallback. — **Accepted**
- K2.6 Deactivate or uninstall never deletes persistent data. — **Accepted**
- K2.7 Metadata: one source per field. Native package metadata and typed registration first. Manifest file only for discovery without running code. — **Accepted**
- Manifest format, loader, version ranges, permissions → Deferred → extensions.

## Provider interfaces
- K3.1 The capability owns its interface. No central contracts package. — **Accepted**
- K3.2 Default and alternatives implement the same interface. — **Accepted**
- K3.3 Interface = small common behaviour + explicit optional features. Provider-specific features stay outside. — **Accepted**
- K3.4 The host selects providers, at one composition point per runtime. — **Accepted**
- K3.5 Replacement is explicit and validated before use. — **Accepted**
- K3.6 One provider or many: set per capability. — **Accepted**
- K3.7 The interface includes behaviour (errors, ordering, guarantees), not only types. All providers pass the same behaviour tests. — **Accepted**
- K3.8 Add a seam only for a capability listed in ARCHITECTURE → Extensibility. Elsewhere use direct imports. — **Accepted**
- Interface shape per capability → Deferred → the epic of that capability.

## Data
- K4.1 One authority per data category. App data: backend. External records: their source system. Caches and indexes are derived. — **Accepted** (V-10)
- K4.2 One optimistic-update owner per operation. No optimistic updates by default. — **Accepted** (V-10)
- K4.3 Do not copy backend data into a client store. — **Accepted** (V-10)
- K4.4 Authorize on the server in every public backend function. Route guards are not authorization. — **Accepted** (V-10)
- Schema → Deferred → data.

## Errors and naming
- K5.1 Errors fail clearly. Error messages never show secrets. — **Accepted**
- K5.2 File and folder names: kebab-case. — **Accepted** (K-5)
- K5.3 React components: PascalCase. — **Accepted** (K-5)
- K5.4 Hooks: `useX`, camelCase. — **Accepted** (K-5)
- K5.5 Functions and variables: camelCase. — **Accepted** (K-5)
- K5.6 Convex: one file per backend module (e.g. `convex/notes.ts`). — **Accepted** (K-5)

## Enforcement
| Rule IDs | Check (tool or review) | Status |
|---|---|---|
| K1.1, K1.2, K1.4, K1.6 | Oxlint `no-restricted-imports` + `import/no-cycle` in `vp check`, locally and in CI | **Accepted** (tooling-2, tooling-10). Not applied yet (slice tooling/03) |
| K1.3, K1.5, K1.7, K2, K3, K4, K5 | review (QUALITY.md → Review checklist) until the tooling epic decides more | Proposed (src: migration draft, K-6) |
