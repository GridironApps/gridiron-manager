# Gridiron Manager MVP - Solo Player Static Page

## 🏈 Project Overview

This is the **Minimum Viable Product (MVP)** for Gridiron Manager — a football team management simulation game focused on strategic decision-making and roster progression.

**Current Status**: ✅ Placeholder "Coming Soon" page deployed with custom domain working! Core gameplay features in development.

---

## 📁 Project Structure

```
solo-player-static-page-mvp/
├── index.html          ← Main entry point (placeholder "Coming Soon" page)
├── styles/
│   └── main.css        ← Styling for the placeholder page
├── scripts/             ← Game logic will go here later
├── assets/              ← Images, icons, etc.
├── README.md           ← This file
├── TODO.md             ← Task list and important notes
├── ROADMAP.md          ← Detailed development roadmap
└── .gitignore          ← Git ignore rules
```

---

## 🛠️ Tech Stack (Finalized)

- **Frontend**: Vanilla HTML + CSS (Grid/Flexbox) + ES6 JavaScript
- **Hosting**: Cloudflare Pages (free tier, unlimited bandwidth)
- **State Persistence**: localStorage for MVP testing → Backend later

---

## 🎮 Development Philosophy

- **Start small**: Validate core mechanics before adding complexity
- **Iterate fast**: Single-player mode for quick feedback loops
- **Community first**: Easy-to-contribute codebase (vanilla JS, no build tools initially)
- **Free tier friendly**: Stay within Cloudflare Pages free limits until 100 users milestone

---

## 📊 Success Metrics

- **100 users/year** = Huge success for MVP validation
- Newsletter signups indicate interest level
- Social media engagement shows community building progress

---

## 🗓️ Development Roadmap & Monthly Goals

### December 2026 - Static Site Single-Player Mode

#### Week 1 (Dec 7-13): Play Simulator MVP
**Goal**: Build core play simulation with point spec roster system
- [x] Landing page with vintage styling ✅ **DONE**
- [ ] Roster management UI with localStorage persistence
- [ ] Point spec player system (DnD/Warhammer style)
- [ ] Single play simulation vs CPU defense
- [ ] Dice-roll engine with weighted probabilities

#### Week 2 (Dec 14-20): Game Simulator
**Goal**: Full game progression with live playcalling
- [ ] Quarter-by-quarter game flow
- [ ] Live score updates after each play
- [ ] Complete game score sheet at end
- [ ] Auto-save to localStorage between games

#### Week 3 (Dec 21-27): Season Simulator
**Goal**: Full season mode with auto-play calling logic
- [ ] Play-calling logic system for auto-execution
- [ ] Option to step into live playcalling
- [ ] Madden-style game simulation or manual control
- [ ] 16-game season + standings table

#### Week 4 (Dec 28 - Jan 3): Player Pool & Roster Management
**Goal**: Free agency and roster transactions
- [ ] Free agency player pool database
- [ ] Cut/sign mechanics for existing players
- [ ] No trades with CPU yet (Phase II feature)
- [ ] Roster transaction history

---

### January 2027 - Phase I Completion & Polish

#### Week 1 (Jan 4-10): Bug Fixes & Optimization
**Goal**: Stabilize MVP before public launch
- [ ] Fix critical bugs and edge cases
- [ ] Optimize localStorage performance
- [ ] Mobile responsiveness testing
- [ ] Performance profiling and fixes

#### Week 2 (Jan 11-17): Community Feedback Integration
**Goal**: Implement user-requested improvements
- [ ] Review Discord/Bluesky feedback
- [ ] Prioritize top community requests
- [ ] Quick iteration on high-priority features
- [ ] Beta testing with early adopters

#### Week 3 (Jan 18-24): Pre-Launch Preparation
**Goal**: Prepare for public launch
- [ ] Final polish and UI/UX improvements
- [ ] Documentation completion
- [ ] Social media campaign preparation
- [ ] Newsletter signup integration planning

---

### February 2027 - Phase II: Multiplayer & Backend (Subject to Change)

#### Week 1-4 (Feb 1-28): Backend Integration
**Goal**: Add Supabase backend for data persistence
- [ ] User authentication system
- [ ] Cloud-based roster state sync
- [ ] Discord integration + internal messaging
- [ ] Trade mechanics with CPU/other players

---

## 🎯 MVP Validation Criteria (End of December)

Before moving to Phase II, we need:
- [ ] 10+ active users testing MVP features
- [ ] Positive feedback on point spec system
- [ ] Core sim engine feels "fun" and strategic
- [ ] localStorage persistence working reliably
- [ ] No critical bugs or performance issues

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

## 🎯 Getting Started

### Prerequisites
- Git installed on your machine
- Code editor (VSCode recommended)
- Basic HTML/CSS/JavaScript knowledge helpful but not required

### Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/GridironApps/gridiron-manager.git
   cd gridiron-manager
   ```

2. **Checkout the MVP branch** (if you're starting fresh):
   ```bash
   git checkout solo-player-static-page-mvp
   ```

3. **Open in your code editor**:
   - Open `index.html` to test locally
   - No build step required — just edit and push!

4. **Make changes** — Edit any file directly (HTML, CSS, or JS)

5. **Push to deploy**:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin solo-player-static-page-mvp
   ```

6. **View your site** at https://www.gridironmanager.com

---

## 📜 License

This project is licensed under **GPL-3.0** — feel free to contribute!