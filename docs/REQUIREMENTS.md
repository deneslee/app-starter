# Requirements

## Purpose
Reusable starter for modular web apps. Excellent code structure and UI. Not a framework. — Proposed (src: REQUIREMENTS, no log entry)

## Users and access
One user. — **Accepted** (C-4). Remote access needs auth → Deferred → backend.

## Core capabilities (first version)
1. `pnpm dev` starts the host and local Convex. — **Accepted** (P-3.2)
2. A shared UI component edits a Convex value. A second tab updates live, without refresh. — **Accepted** (P-3.2)
3. Minimal shell frame: top bar, sidebar, placeholder pages. Full shell → Deferred → ui. — **Accepted** (P-3.1)
4. Fast checks run locally and in CI. — **Accepted** (P-3.2)

## Non-goals
- Product features, domain model, chatbot, real search, real page content — **Accepted** (C-4)
- Untrusted plugins, sandbox — **Accepted** (CONTRACTS K2.1)
- Plugin engine, runtime loader or registry in the starter — **Accepted** (A-4: plugin stage 1 only)
- Universal backend abstraction. App data stays Convex-native. — **Accepted** (A-5, ADR 0003)
- Native mobile app. Paid hosting. — **Accepted** (C-4)

## Reuse model
Copy the starter per app. Extract shared packages only on a real need. — **Accepted** (P-5)

## Constraints
- Platforms: browser. Desktop first. Phone usable, not polished. — **Accepted** (C-4)
- Budget and hosting: zero recurring cost. No paid fallback. — **Accepted** (C-4). GitHub Student Pack available. Azure only at no cost. — Proposed (src: REQUIREMENTS, no log entry)
- People and agents: solo. Coding: Claude Code, Codex, Antigravity. Planning: Claude chat, ChatGPT. — **Accepted** (T-1)
- Fixed choices and bans: AGENTS.md → Constraints
