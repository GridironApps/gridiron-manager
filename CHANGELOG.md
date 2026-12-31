# 📝 Gridiron Manager Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## Versioning Schema

This project follows [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`

| Part | Bump when |
|------|-----------|
| **MAJOR** | Breaking changes — save-file format, major gameplay overhaul |
| **MINOR** | New features (e.g., new play types, roster management) — backward-compatible |
| **PATCH** | Bug fixes and small improvements |

Each release is tagged with a version number, and notable changes are grouped under that release with `Added`, `Changed`, `Fixed` categories per [Keep a Changelog](https://keepachangelog.com/).

## [0.1.0] - 2026-12-30

### Added
- Playable single-game simulator prototype at `play.html` (Home user vs CPU Away).
- Headless, deterministic ES6+ simulation engine in `scripts/`:
  - `rng.js` — seedable Mulberry32 PRNG and Box-Muller normal distribution
  - `types.js` — `GameState` factory
  - `roster.js` — 11 offense + 11 defense starting slots, `1650` pt team budget (75 avg), CPU archetypes (`Physical`, `Finesse`, `Balanced`), and down-and-distance CPU offensive play caller
  - `line.js` — OL/DL trench matchup scoring
  - `run.js` — attribute-based rushing resolution and fumble/recovery checks
  - `pass.js` — attribute-based completion %, YAC, sacks, and interceptions
  - `special-teams.js` — field goal and extra point resolution
  - `penalties.js` — penalty hooks (disabled by default for MVP)
  - `runplay.js` & `game.js` — single-play orchestrator and full-game loop
- Live two-column lineups showing `HOME` vs `AWAY` with archetype and point total.
- `localStorage` save/restore using `gm_mvp_v1_save`.