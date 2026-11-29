# Decisions log: tooling
tooling-8 and tooling-9 were first asked in review round 2 (review file → Decisions log).

## tooling — round 1 — 2026-11-28
### tooling-1 Is the draft tooling scope right (9 items in areas/tooling.md)?
Options: keep the 9 items · cut to the core 4 · add or cut items
Recommendation: keep the 9 items
Answer: keep the 9 items
Status: Accepted

## tooling — round 2 — 2026-11-29
### tooling-2 Which tool checks K1 boundaries?
Options: Oxlint rules (no-restricted-imports + import/no-cycle in vp check) · dependency-cruiser later (after TS 7.1 GA) · dependency-cruiser now (TS 6 alias)
Recommendation: Oxlint rules
Answer: Oxlint rules
Status: Accepted

### tooling-10 Should the cycle check count type-only imports?
Options: count them (ignoreTypes: false) · ignore them (Oxlint default)
Recommendation: count them
Answer: count them
Status: Accepted

### tooling-3 What to do with the Convex AI files?
Options: guidelines only (aiFiles.enabled false, remove skills, pnpm text) · small skill set in one folder · keep all, auto-install on
Recommendation: guidelines only
Answer: guidelines only
Status: Accepted

### tooling-11 Node 26 details: engines and @types/node?
Options: engines >=26 and @types/node 26 · keep engines >=24.11 and @types/node 24
Recommendation: engines >=26 and @types/node 26
Answer: engines >=26 and @types/node 26
Status: Accepted
