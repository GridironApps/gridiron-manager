# TODO: Milestone 1.0 — Play Simulator

Active Phase I sprint checklist. For the full multi-phase plan, see [ROADMAP.md](ROADMAP.md). For agent workflow and coding conventions, see [AGENTS.md](AGENTS.md).

---

## 📋 Milestone 1.0: Play Simulator — Task Breakdown

### Phase 1: Core Data Structures (Priority)
- [ ] **1. Player Point Spec System** — Define position point specs (e.g., QB, RB, WR, OL, DL, LB, DB) with a fixed team point cap (e.g., 200 pts) and per-player min/max bounds.
- [ ] **2. Playbook Definitions** — Create minimal offensive/defensive play data structures (2–3 core plays: Run, Short Pass, Deep Pass) with base success probabilities to validate the math.
- [ ] **3. Dice-Roll Engine** — Implement weighted probability calculations driven by offensive vs. defensive player point specs.
- [ ] **4. CPU Defense AI** — Basic AI to select a defensive play and return it for the post-play breakdown.

### Phase 2: UI Components (Priority)
- [ ] **5. Roster Management Screen** — Add/remove players and adjust point specs while enforcing the team point cap and player min/max limits.
- [ ] **6. Play Selection Interface** — Display the available offensive plays (Run, Short Pass, Deep Pass) and trigger a single-play simulation.
- [ ] **7. Score Sheet Display** — Show play results, yards gained/lost, CPU defensive play chosen, and dice-roll breakdown.

### Phase 3: Integration & Polish
- [ ] **8. `localStorage` Persistence** — Save and restore roster state between sessions using versioned keys (e.g., `gm_mvp_v1_roster`, `gm_mvp_v1_last_play`).
- [ ] **9. Game Flow Controller** — Wire up roster, play selection, simulation engine, and score sheet into a clean single-play loop.
- [ ] **10. Styling & UX Polish** — Match the vintage Tecmo Bowl aesthetic (`styles/main.css`) and verify desktop/mobile responsiveness with zero console errors.

---

## 📜 License

Licensed under **GPL-3.0** (see [LICENSE](LICENSE)) — contributions welcome!
