# Gridiron Manager - Agent Startup Guide

This file is intended for **coding agents** (dev, QA, docs, legal) to get started on the **Gridiron Manager MVP** project.

## 🏈 Project Overview

- **Name**: Gridiron Manager MVP (Single Player Static Page)
- **Goal**: Build a professional landing page and MVP game simulator (play vs CPU defense, roster/spec system, weighted dice engine).
- **Phase**: Phase I — Static Site Single-Player Mode
- **Stack**: Vanilla HTML, CSS (Grid/Flexbox), and ES6+ JavaScript (no frameworks or build tools), hosted on Cloudflare Pages.
- **State**: `localStorage` for Phase I MVP → **Supabase** (PostgreSQL + Auth) in **Phase II / 2.5** once `localStorage` mechanics are validated.
- **License**: GPL-3.0 (see [LICENSE](LICENSE))

For full Design Philosophy and Architecture details, see [README.md](README.md) and [ROADMAP.md](ROADMAP.md).

---

## Current Status

- ✅ Landing page HTML, CSS, social links, footer complete (vintage Tecmo Bowl aesthetic)
- ✅ README.md and ROADMAP.md updated with roadmap structure
- ✅ MVP Playable Single-Game Prototype (`play.html` + `scripts/*.js`) merged — roster builder, CPU archetypes, attribute-based simulation engine, `localStorage` persistence
- ⏳ Polish & integration (match `play.html` to vintage theme in `styles/main.css`, expand individual attributes, CPU defensive play-calling)

---

## Project Structure & Status

### Files & Directories
```
solo-player-static-page-mvp/
├── index.html          ← Landing page (vintage styling, social links, footer) — COMPLETE
├── styles/main.css     ← Vintage Tecmo Bowl aesthetic colors:
│                        │   - #F4EAE6 (cream background)
│                        ├─ #E58D2E (mustard accents)
│                        ├─ #3B5249 (green buttons/headers)
│                        └─ #4A3A28 (brown text/borders) — COMPLETE
├── scripts/            ← Game logic will go here later (currently empty) — TODO
├── assets/             ← Images, icons, etc. (currently empty) — NOT YET NEEDED
├── README.md           ← Human-facing documentation (project overview + contribution guide) — COMPLETE
├── ROADMAP.md          ← Phase-by-phase development roadmap — COMPLETE
├── TODO.md             ← Active Phase I sprint checklist — COMPLETE
├── AGENTS.md           ← Startup guide for AI agents — COMPLETE
├── CHANGELOG.md        ← Release and change history — COMPLETE
├── PRIVACY.md          ← Privacy policy — COMPLETE
├── TERMS.md            ← Terms of use — COMPLETE
├── LICENSE             ← GPL-3.0 license text — COMPLETE
└── .gitignore          ← Git ignore rules — COMPLETE
```

### Key Docs & Links
- [index.html](index.html) — Landing page entry point (static placeholder page)
- [styles/main.css](styles/main.css) — Vintage styling with earthy tones
- [README.md](README.md) — Project overview, tech stack, contribution guide
- [ROADMAP.md](ROADMAP.md) — Phase-by-phase development roadmap
- [TODO.md](TODO.md) — Active Phase I sprint checklist

---

## Branch & Git Workflow

### Branch Policy
- **Active Branch (Phase I)**: `solo-player-static-page-mvp`
- **Do NOT modify `main` during Phase I**: `main` holds legacy API endpoint code; we will return to `main` once Phase I is complete.
- **Remote**: `origin` → `https://github.com/GridironApps/gridiron-manager.git`
- **CRITICAL: AGENTS STAGE ONLY** — All agents must work locally and stage changes with `git add <files>`. Agents do NOT run `git commit` or `git push`. Only the Project Manager reviews, commits, and pushes to remote.

### Commit Workflow for Agents
1. Make your changes in VSCode or your preferred editor
2. Check `git status` and stage only your intended files: `git add <file1> <file2>` (avoid `git add .` if temporary files exist)
3. **DO NOT COMMIT OR PUSH** — Wait for Project Manager to review and push
4. Keep any temporary test/scratch files outside the repo (or delete them before staging)

---

## Code & Verification Conventions

- **Vanilla stack only:** Plain HTML, CSS (Grid/Flexbox), and ES6+ JavaScript. No frameworks or build steps.
- **Semantic HTML & comments:** Use semantic markup and comment non-obvious logic, especially in `scripts/`.
- **`localStorage` keys:** Prefix and version all keys (e.g., `gm_mvp_v1_roster`, `gm_mvp_v1_last_play`) so schema changes stay clean.
- **Verification before staging:** Open `index.html` (or use a local static server for ES modules), confirm zero browser console errors, verify desktop/mobile layout, and test `localStorage` persistence across page reloads.

---

## Immediate Next Steps for Agents

1. **Review Current State**: Read README.md, TODO.md, and ROADMAP.md to understand project context
2. **Stage Changes Only**: Run `git add <files>` when you make changes (never commit/push)
3. **Start Milestone 1.0**: Build Play Simulator (point spec roster, dice-roll engine, single play vs CPU)
4. **Community Outreach**: Open-source contributors can fork this repo and submit PRs under the GPL-3.0 license — no payment required.

---

*Note: This MVP uses plain HTML/CSS/JS with no build step (no Vite/Node). The frontend is served via Cloudflare Pages.*