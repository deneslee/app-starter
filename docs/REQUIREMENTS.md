# Requirements

## Purpose
Reusable starter for modular web apps. Excellent code structure and UI. Not a framework. — **Accepted**

## Users and access
One user. Remote access needs auth → Deferred → backend. — **Accepted**

## Core capabilities (first version)
1. `pnpm dev` starts the host and local Convex. — **Accepted**
2. A shared UI component edits a Convex value. A second tab updates live, without refresh. — **Accepted**
3. Minimal shell frame: top bar, sidebar, placeholder pages. Full shell → Deferred → ui. — **Accepted**
4. Fast checks run locally and in CI. — **Accepted**

## Non-goals
- Product features, domain model, chatbot, real search, real page content — **Accepted**
- Untrusted plugins, sandbox — **Accepted** (CONTRACTS K2.1)
- Plugin engine, runtime loader or registry in the starter — **Accepted** (plugin stage 1 only)
- Universal backend abstraction. App data stays Convex-native. — **Accepted** (ADR 0003)
- Native mobile app. Paid hosting. — **Accepted**

## Reuse model
Copy the starter per app. Extract shared packages only on a real need. — **Accepted**

## Constraints
- Platforms: browser. Desktop first. Phone usable, not polished. — **Accepted**
- Budget / hosting: zero recurring cost. No paid fallback. GitHub Student Pack available. Azure only at no cost. — **Accepted**
- People and agents: solo. Coding: Claude Code, Codex, Antigravity. Planning: Claude chat, ChatGPT. — **Accepted**
- Fixed choices / bans: TanStack Start, React, TypeScript, Mantine, Convex, pnpm. Ban: npx. — **Accepted**
