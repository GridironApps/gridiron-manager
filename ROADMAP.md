# 🏈 Gridiron Manager — Roadmap

A browser-based, tabletop-inspired American football management and playcalling simulator.

For project overview, design philosophy, architecture, and contribution guidelines, see [README.md](README.md). For the active Phase I sprint checklist, see [TODO.md](TODO.md).

---

## 🗺️ Roadmap Overview

| Phase | Focus | Status |
| :--- | :--- | :--- |
| **Phase I** | Static Site Single-Player Mode (Play & Game Simulators) | 🚧 In Progress |
| **Phase II** | Season-Long Roster Management, Simulation & Supabase Backend (Phase II / 2.5) | ⏳ Planned |
| **Phase III** | Multiplayer, Leagues & Social Features | 🔮 Future |

---

## 🎮 Phase I: Single-Player Simulator (Current Focus)
**Goal:** Validate that the core point-spec and dice-roll engine feels strategic and fun. Everything runs client-side via `localStorage`.

### Milestone 1.0: Play Simulator `🚧 In Progress`
Execute single offensive plays against a CPU defense to test core math and UI feedback.
* **Gameplay:** Customize roster point specs (add/remove players), pick a play from the playbook, and run a single-play dice simulation against a CPU team/play.
* **Output:** Post-play score sheet breakdown showing the CPU play chosen and automatic `localStorage` roster persistence.
* **Scope:** Single plays only; manual offensive playcalling against CPU defense. (See [TODO.md](TODO.md) for the active sprint checklist.)

### Milestone 1.1: Offensive Drive Simulator `⏳ Planned`
String plays together into a complete, live offensive possession.
* **Gameplay:** Call plays live down-by-down against a CPU defense with quarter progression and live score updates.
* **Win Condition:** Score a touchdown to complete the drive and view the full drive summary sheet.
* **Scope:** Single-player vs. CPU; auto-saves to `localStorage` between drives.

### Milestone 1.2: Defensive Drive Simulator `⏳ Planned`
Flip the script and test defensive playcalling and stop probabilities.
* **Gameplay:** Call live defensive plays against a CPU offense with quarter progression and live score updates.
* **Win Condition:** Force a turnover, record a sack-driven stop, or force a punt on 3rd/4th down.
* **Scope:** Single-player vs. CPU; auto-saves to `localStorage` between drives.

### Milestone 1.3: Full Game Simulator `⏳ Planned`
Combine offense, defense, and clock management into a complete four-quarter matchup.
* **Gameplay:** Full two-way live playcalling across all four quarters against a CPU opponent.
* **Win Condition:** Outscore the CPU over a full game (with basic multi-game standings tracking).
* **Scope:** Single-player vs. CPU; auto-saves to `localStorage` between quarters.

### 🎯 Phase I Exit Criteria (MVP Validation)
Before moving to Phase II, the MVP must hit the following benchmarks:
- [ ] **10+ active testers** playing through Phase I milestones
- [ ] **Validated mechanics:** Positive player feedback on the point-spec system and dice-roll balance
- [ ] **Fun factor:** Core playcalling loop feels strategic rather than purely random
- [ ] **Stability:** Reliable `localStorage` state persistence with zero critical bugs

---

## 🏟️ Phase II: Season, Roster Management & Backend (Phase II / 2.5) `⏳ Planned`
**Goal:** Expand the single-player game loop into a multi-week franchise experience, and introduce cloud persistence once `localStorage` mechanics are proven.
* **17-Game Seasons:** Full regular-season schedule simulation and automated league standings.
* **Roster Operations:** Sign free agents, cut players, draft rookies, and execute trades with CPU teams.
* **Progression:** Dynamic player stat and point-spec development across a full season.
* **Backend & Accounts (Phase II / 2.5):** Migrate persistence from `localStorage` to **Supabase** (PostgreSQL + Auth: sign-up, password reset, cloud roster syncing).

---

## 🌐 Phase III: Multiplayer & Social `🔮 Future`
**Goal:** Transition into a connected community platform with head-to-head play.
* **Player-to-Player Multiplayer:** Head-to-head leagues and live player-to-player trade mechanics.
* **Community & Comms:** Discord integration and built-in league/team messaging.