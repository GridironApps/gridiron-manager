import { RNG } from './rng.js';
import { createGameState } from './types.js';
import { runPlay } from './runplay.js';
import { resolveFieldGoal, resolveExtraPoint } from './special-teams.js';

/**
 * Flips possession and resets down/distance at the new spot.
 * @param {import('./types.js').GameState} state
 * @param {number} new_yard_line
 */
function flipPossession(state, new_yard_line) {
  state.possession = state.possession === 'home' ? 'away' : 'home';
  state.yard_line = Math.max(1, Math.min(99, Math.round(new_yard_line)));
  state.down = 1;
  state.distance = Math.min(10, 100 - state.yard_line);
}

/**
 * Appends a play snapshot to the game state's play log.
 * @param {import('./types.js').GameState} state
 * @param {Object} play
 */
function recordPlay(state, play) {
  state.play_log.push({
    quarter: state.quarter,
    clock_seconds: Math.max(0, state.clock_seconds),
    possession: state.possession,
    down: state.down,
    distance: state.distance,
    yard_line: state.yard_line,
    score: { ...state.score },
    ...play,
  });
}

/**
 * Full-game simulation loop.
 *
 * @param {{ home_team?: string, away_team?: string, homeTeam?: string, awayTeam?: string, seed?: number, options?: Object }} params
 * @returns {import('./types.js').GameState}
 */
export function simulateGame({ home_team, away_team, homeTeam, awayTeam, seed = 1, options = {} }) {
  const rng = new RNG(seed);
  const state = createGameState({
    home_team: home_team ?? homeTeam,
    away_team: away_team ?? awayTeam,
    seed,
  });
  state.options = options;

  let safety_counter = 0;
  while (state.quarter <= 4 && safety_counter < 250) {
    safety_counter += 1;

    // 4th-down special teams decision
    if (state.down === 4) {
      if (state.yard_line >= 62) {
        const fg = resolveFieldGoal({
          yard_line: state.yard_line,
          quarter: state.quarter,
          clock_running: state.clock_seconds > 0,
          last_time_left: state.clock_seconds,
          rng,
        });
        recordPlay(state, fg);
        state.clock_seconds -= fg.time_elapsed;

        if (fg.made) {
          state.score[state.possession] += 3;
          flipPossession(state, 25);
        } else {
          flipPossession(state, 100 - state.yard_line);
        }
      } else {
        const punt_yards = Math.max(20, Math.round(42 + rng.normal(0, 6)));
        const new_spot = Math.min(100, state.yard_line + punt_yards);
        const return_spot = new_spot >= 100 ? 20 : 100 - new_spot;
        recordPlay(state, {
          type: 'punt',
          yards_gained: punt_yards,
          time_elapsed: 6,
          description: `Punt for ${punt_yards} yards`,
        });
        state.clock_seconds -= 6;
        flipPossession(state, return_spot);
      }
    } else {
      const play = runPlay(state, rng);
      recordPlay(state, play);
      state.clock_seconds -= play.time_elapsed;

      const yards = play.yards_gained ?? 0;
      state.yard_line += yards;

      if (play.turnover) {
        const spot = Math.max(1, Math.min(99, state.yard_line));
        flipPossession(state, 100 - spot);
      } else if (state.yard_line >= 100) {
        // Touchdown
        state.score[state.possession] += 6;
        const xp = resolveExtraPoint({ quarter: state.quarter, rng });
        if (xp.made) {
          state.score[state.possession] += 1;
        }
        recordPlay(state, {
          type: 'touchdown',
          xp_made: xp.made,
          yards_gained: 0,
          time_elapsed: 0,
          description: `TOUCHDOWN! Extra point ${xp.made ? 'GOOD' : 'NO GOOD'}`,
        });
        flipPossession(state, 25);
      } else if (state.yard_line <= 0) {
        // Safety
        const defense = state.possession === 'home' ? 'away' : 'home';
        state.score[defense] += 2;
        flipPossession(state, 25);
      } else if (yards >= state.distance) {
        // First down
        state.down = 1;
        state.distance = Math.min(10, 100 - state.yard_line);
      } else {
        // Next down
        state.distance -= yards;
        state.down += 1;
        if (state.down > 4) {
          flipPossession(state, 100 - state.yard_line);
        }
      }
    }

    // Quarter / clock management
    if (state.clock_seconds <= 0) {
      state.quarter += 1;
      state.clock_seconds = 900;
      state.two_minute_warning_issued = false;
      if (state.quarter === 3) {
        // Second-half kickoff
        flipPossession(state, 25);
      }
    }
  }

  return state;
}
