# Interview log

## Round 0 — seeded rules — 2026-11-28
### K1–K5 Confirm the rules seeded from earlier answers (CONTRACTS K1.1–K1.7, K2.1–K2.7, K3.1–K3.8, K5.1; ARCHITECTURE Structure, Ownership, Dependency rules, Composition, Package extraction, lifecycle stages; QUALITY simplicity rules)
Options: A accept all · B accept all except listed · C review one by one
Recommendation: A — they repeat earlier explicit answers
Answer: Accept all
Status: Accepted

## Round 1 — scope and quality — 2026-11-28
### A-4 Which plugin stage should the starter support?
Options: A build-time only, shaped for stage 2 · B runtime on/off of bundled plugins · C install without rebuild · custom / defer
Recommendation: A — no engine before a real plugin needs it
Answer: A: stage 1 only, code shaped for stage 2
Status: Accepted

### A-5 Which capabilities get a small replaceable seam?
Options: auth · storage · search · AI · backend/data · other (multi)
Recommendation: auth, storage, search, AI — keep backend/data native
Answer: storage, search, AI, backend/data
Status: Accepted. Backend/data seam scope: resolved in round 2 (ADR 0003)

### P-5 How do new apps reuse the starter?
Options: A copy per app, extract later · B shared versioned packages · custom / defer
Recommendation: A — fits "starter, not a framework"
Answer: A: copy starter per app; extract packages on real need
Status: Accepted

### P-3.1 How much app shell goes into the starter?
Options: A minimal frame · B full shell · C no shell
Recommendation: A — full shell belongs to the ui area
Answer: A: minimal frame (top bar, sidebar, placeholder pages); rest in ui area
Status: Accepted

### Q-2.1 What sets the UI quality bar now?
Options: A Mantine defaults, design skill in ui area · B design skill now · reference app
Recommendation: A — skill choice needs research
Answer: "supabase, but for example primary color should be blue, on light mode top nav, sidebars are dark"
Status: Accepted. Design skill: Deferred → ui

## Round 2 — scope details — 2026-11-28
### A-5 How far should the backend/data seam go?
Options: A data sources/connectors only, app data Convex-native · B per module, case by case · C whole backend · custom / defer
Recommendation: A — keeps live queries and transactions
Answer: A: seam for external data sources/connectors only; app data stays Convex-native
Status: Accepted (ADR 0003)

### T-1 Which agents and surfaces will work on this repo?
Options: Claude Code · Codex · Antigravity · Claude chat · ChatGPT · other (multi)
Recommendation: —
Answer: Claude Code, Codex, Antigravity, Claude chat (planning), ChatGPT (planning)
Status: Accepted

### K-5 Naming conventions?
Options: A short set now · B template's rules, decide in tooling · other
Recommendation: A — stack-free, 5 rules
Answer: A: short set now (kebab-case files, PascalCase components, useX hooks, camelCase functions, Convex files per module)
Status: Accepted

### Q-2.2 Dark mode?
Options: A light + dark now · B light only first · other
Recommendation: A — cheap with Mantine, hard to add later
Answer: A: light + dark from the start (system default, toggle in settings)
Status: Accepted

### C-4 Confirm basics (stack, never npx, one user, desktop first, zero cost, non-goals)?
Asked: round 2, again in round 3 (same answer).
Options: accept all · accept except listed
Recommendation: accept all
Answer: yes (clicked; the form did not register it; confirmed in chat 2026-11-28)
Status: Accepted

## Round 3 — remaining Must items — 2026-11-28
### P-3.2 What must the starter prove, besides the minimal shell?
Options: one-command dev · live two-tab update · checks + CI · other (multi)
Recommendation: all three
Answer: pnpm dev starts host + local Convex, live edit in one tab updates another tab, fast checks locally and in CI
Status: Accepted

### Q-1 Keep the component / hook / pure function / wrapper rules?
Options: accept all · change
Recommendation: accept all
Answer: yes (clicked; the form did not register it; confirmed in chat 2026-11-28)
Status: Accepted

### Q-3 Test level for the starter?
Options: A fast checks · B + 1 browser smoke test · C typecheck + build only
Recommendation: A
Answer: A: fast checks only (typecheck, lint, format, unused code, Vitest + Testing Library, convex-test, build)
Status: Accepted

### R-1 Which spikes run before the starter?
Options: version fit · plugin runtime toggle · zero-cost hosting · connector seam · none (multi)
Recommendation: version fit only
Answer: version fit (template, pnpm, Convex Query adapter, Vite+)
Status: Accepted. Other spikes run in their areas.

### W-1 Area order after the starter?
Options: A intent order · B backend first · C hosting earlier · other
Recommendation: A
Answer: A: tooling → ui → backend → data → extensions → hosting
Status: Accepted

### — (asked in round 2) Where to save the docs?
Answer: save it to the base (current) project files
Status: Done

## Starter session — 2026-11-28
### — Starter run instructions
Answer: "Use /project-foundation in Starter mode … Run the version-fit spike first … move the template to pnpm (never npx), add Convex + Query, Then build the starter … Do not change Accepted decisions."
Status: Done. Starter decisions starter-1…starter-8 (first named S-1…S-8) recorded as Proposed in plan/README.md.

## Review round — 2026-11-28
### V-13 Which copy of the docs is the record?
Options: A repo `docs/` · B Project files · C both, sync by hand
Recommendation: A
Answer: A: repo docs/
Status: Accepted

### V-fix Accept the mechanical doc fixes V-1, V-2, V-3, V-4, V-5, V-6, V-8, V-11, V-14, V-15, V-16?
Options: accept all listed · accept with exceptions · one by one
Recommendation: accept all listed
Answer: accept all listed
Status: Accepted (applied)

### V-7, V-9, V-10 Confirm as Accepted: K4.1–K4.4; auth not replaceable; Pocock + Karpathy skills? (multi)
Answer: "after cleanup i will check the more in detail"
Status: open. Items stay Proposed until the user checks them.

### starter-1, -2, -4, -5, -6, -8 Accept the six starter decisions?
Options: accept all six · accept with exceptions · keep all Proposed
Recommendation: accept all six
Answer: "same anwer as prev" (check after cleanup)
Status: open. Items stay Proposed.

### V-deliver How to deliver the doc fixes?
Options: push branch, user merges · push straight to main · patch file only
Recommendation: push branch
Answer: push straight to main
Status: Done

### V-copies What to do with the old doc copies in claude.ai Project files?
Options: replace with one pointer · keep, add pointer · keep as they are
Recommendation: replace with one pointer
Answer: replace with one pointer
Status: Done

## Area: tooling — round 1 — 2026-11-28
### tooling-1 Is the draft tooling scope right (9 items in areas/tooling.md)?
Options: keep the 9 items · cut to the core 4 · add or cut items
Recommendation: keep the 9 items
Answer: keep the 9 items
Status: Accepted

## Review round 2 — 2026-11-28
### starter-1, -4, -5, -6, -8 + V-7, V-9, V-10 Accept as recommended?
Options: accept all · accept with exceptions · not yet
Recommendation: accept all
Answer: "Accept, but TSC instead tsr maybe" → accepted all except starter-5 (follow-up below)
Status: Accepted: starter-1, starter-4, starter-6, starter-8, V-7 (skills wanted), V-9 (auth not replaceable), V-10 (K4.1–K4.4)

### starter-5 Typecheck: keep tsc per package, typecheck inside vp check, or research?
Options: keep tsc per package · typecheck inside vp check · research in tooling
Recommendation: keep tsc per package
Answer: research in tooling
Status: open → tooling-9

### starter-2 Which Node line does the starter pin?
Options: Node 26 LTS · keep Node 24 LTS · pin 26, CI also on 24
Recommendation: Node 26 LTS
Answer: Node 26 LTS (first ask returned empty; asked again)
Status: Accepted

### tooling-8 Turborepo vs the Vite+ task runner?
Options: research in tooling · add Turborepo now · keep rejected
Recommendation: research in tooling
Answer: research in tooling (first ask returned empty; asked again). User note: "I might consider using turborepo"
Status: open → tooling-8

### V-17 Which steps passed on your machine?
Answer: pnpm install; pnpm dev + two-tab test. User notes: pnpm dev worked after choosing local; Node is v26.
Status: recorded (partial run)

## Area: tooling — round 2 — 2026-11-29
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
