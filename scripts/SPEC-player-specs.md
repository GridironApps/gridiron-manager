# SPEC: `scripts/player-specs.js` — Player Attribute System (Milestone 1.0)

**Status:** Draft for PM approval → hand to coding agent
**Scope:** Phase I only. Data model includes ALL attributes (Phase II ready); UI displays only the 3 position-relevant skills (defined in a later UI spec).

---

## 1. Purpose

Define the player data model, position definitions, default attribute values, and player generation rules for the single-player MVP. This is the foundation every other Milestone 1.0 file (`playbook.js`, `dice-engine.js`, `cpu-defense.js`) builds on.

**Design principles (locked by PM):**
- Physical attributes = testable combine/SPARQ-style measurements.
- Skills = 0–99 scale, things a player *does* on a play (rolled for outcomes).
- Traits = 0–99 scale, things that *modify how the game treats a player* (hidden in Phase I).
- Position-switching must NOT make a player immediately effective → enforced by per-position **weight profiles** (weighted sum of skills), not by attribute lists.
- Internal scale is always 0–99. Display scaling (1–10 per level: HS / College / Pro) is a view-layer concern, not stored.
- Coverage is split into **man coverage** and **zone coverage** — distinct skills, same pattern as run blocking / pass blocking.
- All data fields use **snake_case**. Function names use camelCase per JS convention (pending PM confirmation).

---

## 2. Data Model

### 2.1 Player object shape

```js
{
  id: string,               // unique, e.g. 'p_' + random suffix
  name: string,             // generated placeholder name (Phase I)
  position: Position,        // one of POSITION_DEFS keys
  profile: {
    age: number,
    years_played: number,        // integer; 0 = HS freshman (see §2.4)
    handedness: 'R' | 'L',
    injury_history: number,      // 0–99, higher = more history
    genetic_ceilings: { ... }    // hidden per-attribute ceilings (see §5)
  },
  physical: {
    // Size
    height,        // inches (e.g. 72 = 6'0")
    weight,        // lbs
    hand_size,     // inches
    arm_length,    // inches
    // Speed & quickness
    forty_yard,        // seconds (e.g. 4.55)
    ten_yard_split,    // seconds
    three_cone,        // seconds
    shuttle,           // seconds (20-yard shuttle)
    // Explosiveness & strength
    vertical,      // inches
    broad,         // inches
    bench          // reps @ 225 lbs
  },
  skills: {
    // Passing
    throw_accuracy, throw_power,
    // Ball handling
    catching, ball_security,
    // Backfield & contact
    route_running, elusiveness, hit_power,
    // Blocking
    pass_blocking, run_blocking, block_shedding,
    // Coverage & open-field defense
    man_coverage, zone_coverage, tackling,
    // Mental & conditioning
    awareness, stamina, consistency
  },   // all integers 0–99 (16 skills)
  traits: {
    toughness, leadership, risk_taking, work_ethic, coachability
  }   // all integers 0–99; HIDDEN in Phase I UI, stored at default value
}
```

### 2.2 Position definitions (22 slots)

**Offense (11 personnel):** `QB`, `HB`, `WR` (×3), `TE`, `OT` (×2), `OG` (×2), `C`
**Defense:** `DE` (×2), `DT` (×2), `OLB`, `MLB`, `CB` (×3), `S` (×2)

Note: TODO.md task 1 still describes a "point spec / 200-pt cap" system — **point-buy is deferred** per PM decision; players load from position defaults instead. TODO.md will be updated by the PM.

### 2.3 Position weight profiles (the position-switching mechanism)

Each position has weights over the 16 skills. Effectiveness = weighted sum. A player switched to a new position is evaluated with the new position's weights → mismatched skills drag effectiveness down immediately. Weights are a simple lookup table, exported for tuning.

Proposed starting weights (sum = 1.0 per position; exact values tuned by playtesting):

| Position | Top weighted skills |
|----------|--------------------|
| QB | throw_accuracy, throw_power, awareness |
| HB | elusiveness, ball_security, catching |
| WR | catching, route_running, awareness |
| TE | catching, run_blocking/pass_blocking*, route_running |
| OT/OG/C | pass_blocking, run_blocking, strength-derived |
| DE/DT | block_shedding, tackling, awareness |
| OLB/MLB | tackling, block_shedding, awareness |
| CB | man_coverage, zone_coverage, awareness |
| S | zone_coverage, man_coverage, tackling |

\* TE blocking uses run/pass blocking weights — finalize in implementation; this table is guidance, not gospel.

### 2.4 Experience (`years_played`)

Experience is stored as a single integer: `years_played` (0 = HS freshman year). This is the easiest model and naturally captures redshirts and early draft entry — a redshirt just means fewer years played than age would suggest; an early draft pick skips college years entirely.

The display tier ('HS' | 'COLLEGE' | 'PRO') used by the relative-scale toggle is **derived** from `years_played`, not stored separately:

- HS: `years_played` 0–3
- College: 4–7
- Pro: 8+

(Thresholds are tunable constants; Phase I generates everyone at 0.)

---

## 3. Default Values

- **Skills baseline:** all 16 skills default to **50** (the "average pro" anchor).
- **Position templates:** each position template applies modest deltas (±10–15) to 3–5 position-relevant skills so positions feel distinct without being extreme. Example: QB gets throw_accuracy +15, tackling −20; CB gets man_coverage/zone_coverage +15, elusiveness −10. Exact table defined in code as `POSITION_TEMPLATES`.
- **Traits:** all default to **50**, hidden.
- **Physical:** generated within position-typical ranges (e.g., OL: heavier/stronger; CB/WR: faster). Ranges defined per position group in `PHYSICAL_RANGES`.
- **Experience:** all MVP players start at `years_played: 0` (HS freshman baseline, per PM).

---

## 4. Public API (what the coding agent must export)

```js
export const POSITIONS = {...}            // position metadata + weight profiles
export const POSITION_TEMPLATES = {...}  // skill deltas per position
export const PHYSICAL_RANGES = {...}     // per-position-group physical ranges

export function createPlayer(position, opts = {})   // → player object
export function createOffensiveLineup()             // → 11 players (11 personnel)
export function createDefensiveLineup()             // → 11 players
export function createDefaultTeams()                // → { offense: [...], defense: [...] }

export function positionFit(player, position)       // → 0–100 effectiveness score
export function scaleForDisplay(value, tier)        // 0–99 → 1–10 (view-layer helper)
export function adjustSkill(player, skill, delta)   // clamped 0–99, validates skill key
```

All functions documented with JSDoc. No DOM access in this file — pure data/logic only (UI is a separate concern).

---

## 5. Generation Rules

1. `createPlayer(position)` builds a player from `POSITION_TEMPLATES` + `PHYSICAL_RANGES`.
2. **Genetic ceilings:** each physical attribute gets a hidden ceiling (best-case value this player can ever reach, Phase II development uses it). Phase I: generate ceilings within plausible elite ranges; store but never display.
3. **Names:** Phase I uses simple generated placeholder names (e.g., first/last name pools). Keep pools small and in-file.
4. **Determinism:** provide an optional seeded RNG param (`opts.seed`) so tests are reproducible; default to `Math.random`.
5. All skill/trait values clamped 0–99; no NaN/undefined may ever be produced.

---

## 6. Test Cases ("done" criteria)

1. **Shape:** `createPlayer('QB')` returns an object with all physical (11), skills (16), traits (5), and profile fields present; no `undefined`/`NaN`.
2. **Ranges:** every skill/trait is an integer in [0, 99] across 1,000 generated players of every position.
3. **Position templates applied:** QB template throw_accuracy > OG template throw_accuracy; CB template man_coverage > TE template man_coverage (using fixed seed).
4. **Position-fit penalty:** an HB player evaluated with CB weights scores lower than a CB player evaluated with CB weights (`positionFit`).
5. **Display scaling:** `scaleForDisplay(99, 'HS')` and `scaleForDisplay(0, 'PRO')` return sane 1–10 values; scaling is monotonic.
6. **Determinism:** two `createDefaultTeams()` calls with the same seed produce identical rosters; different seeds produce different rosters.
7. **Adjustment:** `adjustSkill(player, 'throw_accuracy', +500)` clamps to 99; invalid skill key throws or returns unchanged (document chosen behavior).
8. **No side effects:** module import touches no DOM, no localStorage.

---

## 7. Out of Scope (explicitly)

- UI display of 3 attrs per position (later UI spec)
- localStorage persistence (TODO task 8)
- Point-buy system (deferred to Phase II design)
- Kicking attributes (no kicker in 11-personnel MVP roster)
- Position-specific footwork/technique ratings (Phase II hidden generation params)