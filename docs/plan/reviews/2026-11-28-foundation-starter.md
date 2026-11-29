# Review — 2026-11-28 — foundation and starter

Part 1: the 13 planning docs (then in claude.ai Project files). Part 2: code in `deneslee/app-starter`, branch `main`, commit `2c7d2d1`. No decisions changed by the review.
Finding IDs use `V-<n>`. Doc names are as they were at review time (old layout); see PLAN.md → Record → Old → new IDs.

## Outcome
| IDs | Result |
|---|---|
| V-13 | Accepted: repo `docs/` is the record |
| V-1…V-6, V-8, V-11, V-14, V-15, V-16 | Accepted and applied |
| V-7, V-9, V-10 | Accepted (review round 2) |
| V-12 | closed by PLAN.md → Coverage (migration, 2026-11-29) |
| V-17 | partly done: install, `pnpm dev`, two-tab test passed on the user machine (Node v26). check, test, build, shell check: not run yet (PLAN.md → Next) |
| V-18…V-30 | assigned to epics (column Epic) |

# Part 1 — docs

## Rule breaks (skill rules)
| ID | Doc | Finding | Fix |
|---|---|---|---|
| V-1 | plan/README.md | Starter decisions use IDs `S-1…S-8`. `S` is a questionnaire prefix. | Rename to `starter-1…starter-8`, in README and interview-log. |
| V-2 | plan/interview-log.md | C-4 has two entries (round 2 and round 3). | Merge into one entry; note both rounds. |
| V-3 | plan/interview-log.md | Q-2 and P-3 each label two different questions. | Give each question its own ID. |
| V-4 | AGENT-TOOLING.md | `Rejected` table has only `— / —`. | Write `N/A — nothing rejected yet`. |
| V-5 | AGENT-TOOLING.md | Tier column shows `→ tooling`. | Write `Deferred → tooling`. |
| V-6 | plan/README.md | S-3, S-7 say "decide in tooling". | Write `Deferred → tooling`. |

## Proposed or unrecorded items treated as Accepted
| ID | Doc | Finding |
|---|---|---|
| V-7 | AGENT-TOOLING.md | Matt Pocock skills and Karpathy guidelines were **Accepted**, but interview-log has no answer for them and no research record. |
| V-8 | AGENTS.md → Rules | The import rule named the exports as a hard rule. Names and exports are Proposed (ARCHITECTURE, starter-1). |
| V-9 | ARCHITECTURE → Providers | Auth "not replaceable". The A-5 answer only left auth out of the seam list; it did not state "not replaceable". |

## Gaps
| ID | Doc | Finding |
|---|---|---|
| V-10 | CONTRACTS K4.1–K4.4 | Still Proposed after Foundation. They are stack-independent (Deferral rule: decide in Foundation). No interview entry. K4.4 is already used in a reference example. |
| V-11 | plan/README.md | No repo, branch or commit for the starter code. |
| V-12 | plan/ | No saved coverage table. Cannot check that every Must topic is Answered / Deferred / N/A. |
| V-13 | — | Two copies of the docs (Project files and repo `docs/`). No doc said which copy is the record. See V-28. |

## Contradictions
| ID | Docs | Finding |
|---|---|---|
| V-14 | STACK (Convex agent mode) vs starter-agent-prompt step 4 and repo README → First run | Interactive or not? Fix: interactive terminal asks; non-interactive shell creates a local deployment without a prompt (docs.convex.dev/cli/agent-mode). |
| V-15 | plan/README Status vs Next | Status claimed "verified" while the Windows run was pending. |

## Risks without a plan
| ID | Risk | Place |
|---|---|---|
| V-16 | Local Convex fails when `TZ` is set. Only repo README → Troubleshooting had it. | starter-agent-prompt step 1; AGENTS.md → Commands |
| V-17 | Starter not yet run on the target OS (Windows). | PLAN.md → Next |
| V-18 | CONTRACTS K1.x are Accepted but have no mechanical check. | tooling, first item |

# Part 2 — code (commit 2c7d2d1)

Verified: CI workflow `ci` passed on GitHub Actions ubuntu-latest, run 46191693724, 2026-11-28 (install, check, test, build). Commands not run in the review session.

## Matches the docs
- All 10 files in ARCHITECTURE → Reference examples exist and show what the table says.
- Package exports match ARCHITECTURE (`@app/ui` → `.`, `./test-utils`; `@app/convex` → `./api`). Host imports only through them (K1.1).
- File names kebab-case (K5.2). Convex: one file per module (K5.6). Errors use `ConvexError` with safe messages (K5.1).
- No `@ts-ignore` or disabled lint rules in source (the only disable is in generated `routeTree.gen.ts`).

## Findings
| ID | Severity | Where | Finding | Epic |
|---|---|---|---|---|
| V-19 | important | `packages/convex/AGENTS.md`, `CLAUDE.md`; 16 of 34 Convex skills | Text tells agents to run `npx convex …`. Conflicts with the npx ban (C-4). | tooling (slice tooling/02) |
| V-20 | important | `packages/convex/.agents/skills`, `.claude/skills` | 34 Convex skills installed and committed, two copies (412 KB each). Many are off-scope (billing, domains, launch-readiness). Whether each agent loads skills from a nested package folder: Not verified. | tooling (slice tooling/02) |
| V-21 | medium | `pnpm-workspace.yaml` → `minimumReleaseAgeExclude` | 7 pinned versions bypass pnpm's release-age guard. No rule says when to remove them. | tooling (tooling-5) |
| V-22 | medium | `apps/web/src/routes/__root.tsx` | No `errorComponent` and no pending UI. If Convex is not reachable, the user sees the default error (K5.1 "fail clearly"). | ui |
| V-23 | medium | `apps/web/vite.config.ts` | Build passes with an empty `VITE_CONVEX_URL`; the app throws only at runtime. CI build does not prove a deployable bundle. | hosting |
| V-24 | low | root `vite.config.ts`, `tsconfig.json` | Root config is not typechecked: `pnpm -r` skips the workspace root. | tooling |
| V-25 | low | `.vscode/settings.json` | Key `js/ts.tsdk.path` with a Windows-only path. Not in docs. Editor support for TS 7: Not verified. | tooling |
| V-26 | low | `shell-frame.tsx` + `app-nav.tsx` | Possible nested `nav` landmark. Not verified: check the DOM in a browser. | ui |
| V-27 | low | `editable-text.tsx` | Button aligned with `mt={25}` (depends on label height). Breaks when the theme changes input sizes. | ui |
| V-28 | low | repo `docs/` vs Project files | Copies differed: repo `docs/plan/README.md` older; no review file in the repo. | done (V-13) |
| V-29 | low | repo root | No root `CLAUDE.md` loader; only `packages/convex/CLAUDE.md`. Whether Claude Code reads root `AGENTS.md` natively: Not verified. | tooling (tooling-4) |
| V-30 | nit | `__root.tsx` and `routes/index.tsx` | Both loaders load `workspaceQuery`. Harmless (one cache key). Keep; add one comment line. | ui |

# Decisions log

## review 2026-11-28-foundation-starter — round 1 — 2026-11-28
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
Status: Open → answered in round 2

### starter-1, -2, -4, -5, -6, -8 Accept the six starter decisions?
Options: accept all six · accept with exceptions · keep all Proposed
Recommendation: accept all six
Answer: "same anwer as prev" (check after cleanup)
Status: Open → answered in round 2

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

## review 2026-11-28-foundation-starter — round 2 — 2026-11-28
### starter-1, -4, -5, -6, -8 + V-7, V-9, V-10 Accept as recommended?
Options: accept all · accept with exceptions · not yet
Recommendation: accept all
Answer: "Accept, but TSC instead tsr maybe" → accepted all except starter-5 (follow-up below)
Status: Accepted: starter-1, starter-4, starter-6, starter-8, V-7 (skills wanted), V-9 (auth not replaceable), V-10 (K4.1–K4.4)

### starter-5 Typecheck: keep tsc per package, typecheck inside vp check, or research?
Options: keep tsc per package · typecheck inside vp check · research in tooling
Recommendation: keep tsc per package
Answer: research in tooling
Status: Open → tooling-9

### starter-2 Which Node line does the starter pin?
Options: Node 26 LTS · keep Node 24 LTS · pin 26, CI also on 24
Recommendation: Node 26 LTS
Answer: Node 26 LTS (first ask returned empty; asked again)
Status: Accepted

### tooling-8 Turborepo vs the Vite+ task runner?
Options: research in tooling · add Turborepo now · keep rejected
Recommendation: research in tooling
Answer: research in tooling (first ask returned empty; asked again). User note: "I might consider using turborepo"
Status: Open → tooling-8

### V-17 Which steps passed on your machine?
Answer: pnpm install; pnpm dev + two-tab test. User notes: pnpm dev worked after choosing local; Node is v26.
Status: recorded (partial run)
