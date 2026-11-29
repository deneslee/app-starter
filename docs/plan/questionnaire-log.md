# Questionnaire log
Foundation rounds. Epic rounds: decisions-log.md of each epic. Review rounds: the review file → Decisions log.

## Foundation — round 0 — 2026-11-28
### K1–K5 Confirm the rules seeded from earlier answers (CONTRACTS K1.1–K1.7, K2.1–K2.7, K3.1–K3.8, K5.1; ARCHITECTURE Structure, Ownership, Dependency rules, Composition, Package extraction, lifecycle stages; QUALITY simplicity rules)
Options: A accept all · B accept all except listed · C review one by one
Recommendation: A — they repeat earlier explicit answers
Answer: Accept all
Status: Accepted

## Foundation — round 1 — 2026-11-28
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
Recommendation: A — full shell belongs to the ui epic
Answer: A: minimal frame (top bar, sidebar, placeholder pages); rest in ui area
Status: Accepted

### Q-2.1 What sets the UI quality bar now?
Options: A Mantine defaults, design skill in ui epic · B design skill now · reference app
Recommendation: A — skill choice needs research
Answer: "supabase, but for example primary color should be blue, on light mode top nav, sidebars are dark"
Status: Accepted. Design skill: Deferred → ui

## Foundation — round 2 — 2026-11-28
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

## Foundation — round 3 — 2026-11-28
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
Status: Accepted. Other spikes run in their epics.

### W-1 Epic order after the starter?
Options: A intent order · B backend first · C hosting earlier · other
Recommendation: A
Answer: A: tooling → ui → backend → data → extensions → hosting
Status: Accepted

### W-0 Where to save the docs? (asked in round 2)
Answer: save it to the base (current) project files
Status: Done. Replaced by V-13 (repo `docs/` is the record).

## Foundation — starter handover — 2026-11-28
### — Starter run instructions
Answer: "Use /project-foundation in Starter mode … Run the version-fit spike first … move the template to pnpm (never npx), add Convex + Query, Then build the starter … Do not change Accepted decisions."
Status: Done. Starter decisions starter-1…starter-8 (first named S-1…S-8): epic.md (starter).

## Foundation — round 4 (migration) — 2026-11-29
### W-0 Where do the planning docs live while planning (working store)?
Options: repo, keep V-13 · claude.ai Project docs · Google Drive folder
Recommendation: repo, keep V-13 — no copy step; coding agent sees changes at once
Answer: "Repo, keep V-13 (Recommended)"
Status: Accepted

### X-1, X-2, starter prompt: Node 26 over Node 24; Turborepo open under tooling-8, Nx Not chosen; delete starter-agent-prompt.md?
Options: accept all three · accept X-1, X-2, keep prompt · not yet
Recommendation: accept all three — the log answers rank higher; the prompt's job is done
Answer: "Accept all three (Recommended)"
Status: Accepted

### P-1, C-2 Accept the wording: Purpose "Reusable starter for modular web apps. Excellent code structure and UI. Not a framework."; budget details "GitHub Student Pack available. Azure only at no cost."?
Options: accept both as written · accept P-1, drop C-2 details · accept C-2, shorten P-1
Recommendation: accept both as written
Answer: "Accept both as written (Recommended)"
Status: Accepted

### Q-2.3, Q-4 Accessibility and performance expectations?
Options: Mantine defaults + keyboard access in the shell, Q-4 → hosting · same, Q-4 → ui · WCAG 2.2 AA, Q-4 → hosting
Recommendation: Mantine defaults + keyboard access in the shell, Q-4 → hosting
Answer: "Mantine + keyboard; Q-4 → hosting (Recommended)"
Status: Accepted (Q-2.3); Q-4 Deferred → hosting

### K-6, G-1, A-1, slice tooling/01 extras — tick each one to accept (multi)
Options: K-6 review only for rules without a lint check · G-1 CONTEXT.md glossary · A-1 host folders, exports, AGENTS.md as shared rules · slice tooling/01 extras (stop on age guard, CI on Node 26)
Recommendation: K-6 review only
Answer: "K-6 review-only (Recommended)" (only this one ticked)
Status: Accepted: K-6. Open: G-1, A-1 host internals and exports (stay Proposed). Slice tooling/01 extras: not added.
