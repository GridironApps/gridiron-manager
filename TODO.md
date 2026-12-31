# TODO: Milestone 1.0 — Play Simulator

Active Phase I sprint checklist. For the full multi-phase plan, see [ROADMAP.md](ROADMAP.md). For agent workflow and coding conventions, see [AGENTS.md](AGENTS.md).

---

## 📋 Milestone 1.0: Play Simulator — Task Breakdown

### Phase 1: Core Data Structures (Priority)
- [x] **1. Player Point Spec System** — 22 starting slots (`QB, RB, WR1-3, TE, LT, LG, C, RG, RT` + `LE, DT1, DT2, RE, OLB, MLB, NB, CB1, CB2, FS, SS`) with a `1650` pt team budget (75 avg) and `40`–`99` bounds (`scripts/roster.js`).
- [x] **2. Playbook Definitions** — Offense (`Run Inside`, `Run Outside`, `Short Pass`, `Medium Pass`, `Deep Pass`, `FG`, `Punt`) and Defense (`Cov 0 Man`, `Cov 1 Man`, `Cov 2 Man`, `Cov 2 Zone`, `Cov 3 Zone`).
- [x] **3. Dice-Roll Engine** — Deterministic, seedable PRNG + attribute-based `line.js`, `run.js`, `pass.js`, `special-teams.js`.
- [x] **4. CPU Offense/Defense AI** — Archetype-based CPU roster (`Physical`, `Finesse`, `Balanced`) summing to exact `1650` pts with down-and-distance offensive play calling. *(CPU defensive tendencies still random.)*

### Phase 2: UI Components (Priority)
- [x] **5. Roster Management Screen** — Interactive sliders for all 22 starters with live budget bar, Balanced (75), and Randomize (`play.html`).
- [x] **6. Play Selection Interface** — Offensive & defensive play-call buttons plus live 2-column lineup display (`play.html`).
- [x] **7. Score Sheet Display** — Live scoreboard, horizontal field indicator, and play-by-play log.

### Phase 3: Integration & Polish
- [x] **8. `localStorage` Persistence** — Auto-saves roster, CPU archetype, and game state under `gm_mvp_v1_save`.
- [x] **9. Game Flow Controller** — Full 4-quarter game loop (downs, first downs, TDs, XP, FGs, punts, safeties, turnovers).
- [ ] **10. Styling & UX Polish** — Match `play.html` to the vintage Tecmo Bowl aesthetic (`styles/main.css`), link from `index.html`, and verify desktop/mobile responsiveness with zero console errors.

---

## 📜 License

Licensed under **GPL-3.0** (see [LICENSE](LICENSE)) — contributions welcome!
