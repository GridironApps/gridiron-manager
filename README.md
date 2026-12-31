# Gridiron Manager MVP — Solo Player Static Page

A browser-based, tabletop-inspired American football management and playcalling simulator. Built with zero build tools so it stays fast, lightweight, and easy for contributors to jump into.

🌐 **Live Site:** [www.gridironmanager.com](https://www.gridironmanager.com)  
📜 **License:** GPL-3.0  
💬 **Community:** [Discord](https://discord.com/invite/KyXMFfnUn6)

---

## 🧭 Design Philosophy

1. **Start small:** Validate core playcalling and simulation mechanics before adding season-level complexity.
2. **Iterate fast:** Focus on a single-player loop first to gather quick gameplay feedback.
3. **Community first:** Keep the codebase approachable using vanilla web technologies—no heavy frameworks or build steps.
4. **Free-tier friendly:** Run statically on Cloudflare Pages until player scale justifies backend infrastructure.

---

## 🏗️ Architecture & Design Decisions

| Layer | Approach |
| :--- | :--- |
| **Frontend** | Vanilla HTML, CSS (Grid/Flexbox), and ES6 JavaScript |
| **Hosting & DNS** | Cloudflare Pages (Porkbun domain registration, Cloudflare DNS) |
| **Player System** | Point-allocation spec system (inspired by D&D and Warhammer) |
| **Sim Engine** | Weighted dice-roll probabilities driven by player point specs |
| **Playcalling** | Manual selection in Phase I; automated AI/auto-logic in later phases |
| **Data & Auth** | Browser `localStorage` for MVP → Supabase (DB + Auth) in Phase II / 2.5 (once `localStorage` MVP is validated) |

---

## 🗺️ Roadmap Overview

| Phase | Focus | Status |
| :--- | :--- | :--- |
| **Phase I** | Static Site Single-Player Mode (Play & Game Simulators) | 🚧 In Progress |
| **Phase II** | Season-Long Roster Management, Simulation & Supabase Backend (Phase II / 2.5) | ⏳ Planned |
| **Phase III** | Cloud Sync, Multiplayer & Social Features | 🔮 Future |

---

## 📁 Project Structure

```text
solo-player-static-page-mvp/
├── index.html          ← Main entry point (placeholder "Coming Soon" page)
├── styles/
│   └── main.css        ← Styling for the placeholder page
├── scripts/            ← Game logic (planned, currently empty)
├── assets/             ← Images, icons, and media (currently empty)
├── README.md           ← Project documentation
├── ROADMAP.md          ← Detailed development roadmap
├── TODO.md             ← Active sprint checklist
├── AGENTS.md           ← Startup guide for AI agents
├── CHANGELOG.md        ← Release and change history
├── PRIVACY.md          ← Privacy policy
├── TERMS.md            ← Terms of use
├── LICENSE             ← GPL-3.0 license text
└── .gitignore          ← Git ignore rules
```

### Key Documentation
- [ROADMAP.md](ROADMAP.md) — Phase-by-phase development roadmap
- [AGENTS.md](AGENTS.md) — Startup guide and rules for AI coding agents
- [TODO.md](TODO.md) — Active Phase I sprint checklist
- [CHANGELOG.md](CHANGELOG.md) — Change history
- [PRIVACY.md](PRIVACY.md) & [TERMS.md](TERMS.md) — Legal and policy docs
- [LICENSE](LICENSE) — GNU GPL-3.0 license

---

## 🎯 How to Contribute

### Quick Start

1. **Fork the repository** on GitHub (`https://github.com/YOUR_USERNAME/gridiron-manager`).
2. **Clone your fork and switch to the MVP branch:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/gridiron-manager.git
   cd gridiron-manager
   git checkout solo-player-static-page-mvp
   ```
3. **Make and test your changes:** Edit files in your editor and open `index.html` directly in a browser—no build step required. (Note: once `scripts/` uses ES modules via `<script type="module">`, use a local static server such as `python -m http.server` or VS Code Live Server to avoid `file://` CORS restrictions.)
4. **Commit and push to your fork:**
   ```bash
   git add .
   git commit -m "Description of your changes"
   git push origin solo-player-static-page-mvp
   ```
5. **Open a Pull Request** against `solo-player-static-page-mvp` with a clear summary of your changes.

### Code Style Guidelines

- **Vanilla stack only:** Stick to plain HTML, CSS, and ES6+ JavaScript. NO frameworks.
- **Modern layout & markup:** Use semantic HTML and CSS Grid or Flexbox rather than floats.
- **Readable comments:** Document non-obvious logic, especially inside `scripts/`.

### Where Help Is Needed

- Bug fixes (typos, broken links, layout/styling issues)
- Features aligned with the roadmap
- Performance and accessibility improvements
- Documentation updates

### Important Notes

- ⚠️ **Target the `solo-player-static-page-mvp` branch:** Do not modify `main`, which holds legacy API endpoint code.
- 📜 **GPL-3.0 contributions:** Code submitted to this repository is released under the **GPL-3.0** license, keeping improvements open-source and preventing closed commercial clones.

---

## 📜 License

Licensed under **GPL-3.0**. Contributions from the open-source football simulation community are welcome.


## Running Locally (`start-server.bat`)

Because `play.html` uses native ES modules (`<script type="module">`), opening it directly via `file://` will be blocked by browser security rules.

On Windows, double-click **`start-server.bat`** to start Python's built-in HTTP server (`python -m http.server 8000`, falling back to `py`) and open `http://localhost:8000/play.html` in your default browser.
