/**
 * Penalty enforcement.
 *          afterpenalty (19540), acceptdecline (19439).
 *
 * Disabled by default so initial simulations can run penalty-free.
 * Set `game_state.options?.penalties_enabled = true` when ready to enable.
 */

/**
 * Checks for a pre-snap penalty.
 * @param {Object} game_state
 * @param {import('./rng.js').RNG} rng
 * @returns {Object|null}
 */
export function checkPreSnapPenalty(game_state, rng) {
  if (!game_state?.options?.penalties_enabled) return null;
  // TODO: Port presnappenalty
  void rng;
  return null;
}

/**
 * Checks for a penalty occurring during a play.
 * @param {Object} game_state
 * @param {Object} play_result
 * @param {import('./rng.js').RNG} rng
 * @returns {Object|null}
 */
export function checkDuringPenalty(game_state, play_result, rng) {
  if (!game_state?.options?.penalties_enabled) return null;
  // TODO: Port duringpenalty
  void play_result;
  void rng;
  return null;
}
