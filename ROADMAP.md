# 🗓️ Gridiron Manager - December 2026 Roadmap

## 🎯 Vision Statement

Build a strategic football management simulator focused on roster decisions, player development, and tactical gameplay. Start with single-player MVP validation, then evolve toward multiplayer features.

---

## 📅 Phase I: Static Site Single-Player Mode (December 2026)

### Goal
Validate core mechanics before adding complexity. All features run in browser via localStorage.

---

### Milestone 1.0: Play Simulator (Week 1 - Days 1-3)
**Status**: ⏳ In Progress

**Features:**
- User plays as **offense** vs CPU defense
- Pick a play from playbook and execute
- Adjust roster specs (point system) before each game
- Roster saved in localStorage
- Simple dice-roll simulation engine
- Score sheet display after each play

**Scope Control:**
- No full season mode yet
- Single play at a time
- CPU defense only (no trade mechanics)
- Basic playcalling (no auto-play logic)

---

### Milestone 1.1: Game Simulator (Week 2 - Days 4-7)
**Status**: ⏳ Planned

**Features:**
- User plays **entire game** with live playcalling
- Quarter-by-quarter progression
- Live score updates after each play
- Same point spec system as Milestone 1.0
- Full game score sheet at end

**Scope Control:**
- Still single-player, no multiplayer
- CPU defense only (no trade mechanics)
- Auto-save to localStorage between games

---

### Milestone 1.2: Season Simulator (Week 3 - Days 8-14)
**Status**: ⏳ Planned

**Features:**
- User sets **play-calling logic** for auto-execution
- Option to step into live playcalling anytime
- Game can be simmed or played Madden-style
- Full season progression (16 games)
- Standings table and playoff qualification

**Scope Control:**
- Still single-player, no multiplayer
- Auto-save to localStorage between weeks
- Basic injury system (random events only)

---

### Milestone 1.3: Player Pool & Roster Management (Week 4 - Days 15-21)
**Status**: ⏳ Planned

**Features:**
- Add list of available players (free agency pool)
- Cut existing roster players
- Sign new players from free agency pool
- **No trades with CPU yet** (keep scope simple)
- Roster transactions saved to localStorage

**Scope Control:**
- Still single-player, no multiplayer
- No draft system yet (Phase II)
- Basic player attributes via point specs only

---

## 🚀 Phase II: Multiplayer & Backend Integration (Early 2027)

### Goal
Add social features and backend persistence. Subject to change based on MVP validation results.

**Features:**
- Discord integration for team communication
- Internal messaging system for private teams
- Trade mechanics with CPU/other players
- Supabase backend for data persistence
- Authentication (sign up, password reset)
- Cloud-based roster state sync

---

## 📊 Success Metrics

| Metric | Target | Notes |
|--------|--------|-------|
| **Users/year** | 100+ | Huge success milestone |
| **Newsletter signups** | Track interest level | For backend migration planning |
| **Social engagement** | Community building progress | Discord/Bluesky growth |
| **Session duration** | >5 min average | Indicates game stickiness |

---

## 🎯 MVP Validation Criteria (End of December)

Before moving to Phase II, we need:
- [ ] 10+ active users testing MVP features
- [ ] Positive feedback on point spec system
- [ ] Core sim engine feels "fun" and strategic
- [ ] localStorage persistence working reliably
- [ ] No critical bugs or performance issues

---

## 🛠️ Tech Stack (Phase I - Static Site)

```
Frontend: Vanilla HTML + CSS (Grid/Flexbox) + ES6 JavaScript
Hosting: Cloudflare Pages (free tier, unlimited bandwidth)
State: localStorage for MVP testing → Supabase DB in Phase II
License: GPL-3.0
Domain: www.gridironmanager.com (Porkbun registration, Cloudflare DNS)
```

---

## 📝 Development Principles

1. **Start small**: Validate core mechanics before adding complexity
2. **Iterate fast**: Single-player mode for quick feedback loops
3. **Community first**: Easy-to-contribute codebase (vanilla JS, no build tools)
4. **Free tier friendly**: Stay within Cloudflare Pages free limits until 100 users

---

## 🎨 Design Decisions Finalized

| Element | Decision |
|---------|----------|
| **Player System** | Point spec system (DnD/Warhammer style) |
| **Simulation** | Dice-roll with weighted probabilities using point specs |
| **Playcalling** | Manual selection first, auto-logic later |
| **Roster State** | localStorage → Supabase backend in Phase II |
| **Multiplayer** | Phase II only (subject to change based on MVP results) |

---

## 📈 Evolution Path

```
Phase I (December 2026): Static Site Single-Player Mode
├── Milestone 1.0: Play Simulator
├── Milestone 1.1: Game Simulator  
├── Milestone 1.2: Season Simulator
└── Milestone 1.3: Player Pool & Roster Management

Phase II (Early 2027): Multiplayer & Backend Integration
├── Supabase backend for data persistence
├── Discord integration + internal messaging
├── Trade mechanics with CPU/other players
└── Authentication system
```

---

## 🎯 Next Steps

1. **Week 1**: Build Play Simulator (Milestone 1.0)
2. **Week 2-4**: Progress through remaining Milestones 1.1-1.3
3. **End of December**: Evaluate MVP validation criteria
4. **Early 2027**: Begin Phase II development if metrics are met

---

## 📜 License

This project is licensed under **GPL-3.0** — feel free to contribute!