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

## tooling — round 3 — 2026-11-29
### tooling-4 Agent loader files: how do Claude Code, Codex and Antigravity get the repo rules?
Options: AGENTS.md + thin CLAUDE.md (@AGENTS.md) next to each · AGENTS.md only · generated per agent
Recommendation: AGENTS.md + thin CLAUDE.md — works in every Claude Code session; Codex and Antigravity read AGENTS.md natively
Answer: "AGENTS.md + thin CLAUDE.md (Recommended)"
Status: Accepted

### tooling-9 Typecheck: which tool type-checks the repo?
Options: tsc per package + root typecheck · typeCheck in vp check (tsrs) · root tsc --build
Recommendation: tsc per package + root — GA compiler matches the pinned TS 7.0.2; tsrs targets TS 7.1 beta
Answer: "tsc per package + root (Recommended)"
Status: Accepted

### tooling-8 Task runner for recursive scripts?
Options: keep pnpm -r · vp run -r · Turborepo
Recommendation: keep pnpm -r — 3 packages, little to cache
Answer: "Keep pnpm -r (Recommended)"
Status: Accepted

### tooling-5 Dependency updates: how do catalog versions get updated?
Options: taze by hand · Renovate PRs · both
Recommendation: taze by hand, minimumReleaseAge 1440 explicit, remove the 7 exact excludes (V-21)
Answer: "taze by hand (Recommended)"
Status: Accepted

### tooling-6 Slow checks: when do we add them?
Options: Deferred → ui · 1 smoke test, local · smoke test in CI
Recommendation: Deferred → ui — the full shell is built there
Answer: "Deferred to ui (Recommended)"
Status: Deferred → ui

### tooling-7 Windows in CI?
Options: Windows job on push to main + manual · Windows local only · every push and PR
Recommendation: main push + manual — private repo, about $0.05 per Windows run from the $12 included
Answer: "main push + manual (Recommended)"
Status: Accepted

### tooling-12 Skills: TanStack skills via pnpm native approve (both skill dirs); Pocock as global plugin (Claude Code, Codex); Karpathy rules as 4 own lines in root AGENTS.md?
Options: accept the set · accept, no Pocock · change parts
Recommendation: accept the set
Answer: "Accept the set (Recommended)"
Status: Accepted (tooling-12.1, tooling-12.2, tooling-12.3)

### tooling-13 Extras: Storybook Deferred → ui; stylelint Not chosen now; bundle visualizer Deferred → hosting; react-doctor Not chosen; editor setting fix (V-25)?
Options: accept all · add react-doctor (one manual run with pnpm dlx, telemetry off) · change parts
Recommendation: accept all
Answer: "Add react-doctor"
Status: Accepted with react-doctor: one manual run, pnpm dlx, telemetry off

### tooling-14 How do we group all tooling work into slices?
Options: two slices (checks and config; agent files) · one slice · three slices
Recommendation: two slices
Answer: "Two slices (Recommended)"
Status: Accepted

### tooling-15 Accept the tooling "Done when" list?
Options: accept · change
Recommendation: accept
Answer: "Accept (Recommended)"
Status: Accepted

## tooling — round 4 — 2026-11-29
After extra research (pnpm monorepo practice, Vite+ guides, react-doctor). User note: "did you even do research for: pnpm monorepo best practices, vite plus guides, best practices, react doctor".

### tooling-16 pnpm workspace settings: add catalogMode strict, catalogPrune true, engineStrict true, and `pnpm dedupe --check` in CI?
Options: add all four · only catalog rules · none
Recommendation: add all four
Answer: "Add all four (Recommended)"
Status: Accepted

### tooling-17 Commit hook: run `vp staged` (vp check --fix on staged files) before each commit via .vite-hooks/pre-commit?
Options: yes, vp staged · no, CI is enough
Recommendation: yes, vp staged
Answer: "Yes, vp staged (Recommended)"
Status: Accepted

### tooling-13.1 react-doctor one manual run: which flags?
Options: no telemetry, no supply-chain · no telemetry only
Recommendation: no telemetry, no supply-chain
Answer: "No telemetry, no supply-chain (Recommended)"
Status: Accepted
