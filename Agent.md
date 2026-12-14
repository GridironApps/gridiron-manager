# Gridiron Manager - Agent Startup Guide

This file is intended for different agents (devs, QA, docs, legal) to get started on the **Gridiron Manager MVP** project.

## Project Overview
- **Name**: Gridiron Manager MVP (Single Player Static Page)
- **Goal**: Build a professional landing page and MVP game simulator (play vs CPU defense, roster/spec system, weighted dice engine).
- **Phase**: Phase I — Static Site Single-Player Mode (Dec 2026)

## Technical Stack
- **Frontend**: Vanilla HTML/CSS/JS (ES6, Grid/Flexbox, no Bootstrap/jQuery)
- **Hosting**: Cloudflare Pages (free tier, www.gridironmanager.com)
- **Backend (Phase II)**: Supabase (PostgreSQL + Auth) — deferred until after MVP validation
- **State Persistence**: localStorage for MVP (no auth yet)
- **License**: GPL-3.0

## Current Status
- ✅ Landing page HTML, CSS, social links, footer complete (vintage Techmo Bowl aesthetic)
- ✅ README.md and ROADMAP.md updated with December roadmap
- ✅ Privacy Policy, Terms of Service, and Changelog updated (empty changelog, versioning schema)
- ✅ Domain configured via Cloudflare Pages
- ⏳ MVP Feature Development (Week 1) — Play Simulator not yet coded
- 🔄 Pending: PUSH commit `3290f6e` (solo-player-static-page-mvp branch)

## Key Docs & Links
- [index.html](index.html) — Landing page entry point
- [styles/main.css](styles/main.css) — Styling
- [ROADMAP.md](ROADMAP.md) — Week-by-week December 2026 roadmap
- [CHANGELOG.md](CHANGELOG.md) — Empty for now; add entries after game components ship
- [PRIVACY.md](PRIVACY.md) — LocalStorage-only data storage
- [TERMS.md](TERMS.md) — TOS/contract

## Immediate Next Steps
1. **Deploy**: Cloudflare Pages auto-deploys on push (1-2 min)
2. **Validate**: Test https://www.gridironmanager.com
3. **Start Milestone 1.0**: Build Play Simulator (point spec roster, dice-roll engine, single play vs CPU)

## Environment Variables (Phase II)
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

## Branch & Git
- Branch: `solo-player-static-page-mvp`
- Remote: `origin` → `https://github.com/GridironApps/gridiron-manager.git`
- 0 commits behind/over, working tree clean.

---
*Last updated: 2026-12-14*