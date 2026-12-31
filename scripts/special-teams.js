/**
 * Special teams resolution.
 *          dopunt (13441), dopr (24366), dokick (13191), doxp (13701).
 */

/**
 * `dokick()` (lines 13191-13300).
 * `yard_line` is 0..100 from offense's own goal line (e.g. 75 = opponent's 25-yard line).
 *
 * @param {{ yard_line?: number, kicker?: Object, quarter?: number, week?: number, last_time_left?: number, clock_running?: boolean, rng: import('./rng.js').RNG }} params
 * @returns {Object}
 */
export function resolveFieldGoal({
  yard_line = 75,
  kicker = {},
  quarter = 1,
  week = 1,
  last_time_left = 60,
  clock_running = false,
  rng,
}) {
  const yards_from_goal = 100 - yard_line;
  const kick_distance = yards_from_goal + 18;

  // Base accuracy curve from yard line
  let base_pct = 0.999 - 0.4999 * Math.pow(yards_from_goal / (51 - 18), 1.75);
  if (base_pct < 0) base_pct = 0;

  // Kicker accuracy (`LACC`)
  const lacc = 0.001 + (kicker.lacc ?? 75) / 100;
  const acc_pct = Math.pow(base_pct, (0.75 / lacc) * (1 - (lacc - 0.75)));

  // Kicker leg strength (`LEG`) -> effective max range
  const leg = (kicker.leg ?? 75) / 100;
  const max_range = 16 + Math.pow(55 - 16, Math.pow(leg, 0.1));

  let final_pct = acc_pct;
  if (max_range < kick_distance) {
    const leg_factor = (max_range + 10 - kick_distance) / 10;
    const leg_bonus = 0.5 * leg_factor;
    final_pct = leg_factor * acc_pct + leg_bonus * (1 - leg_factor);
    if (final_pct > acc_pct) final_pct = acc_pct;
  }

  // Clutch & discipline roll modifier
  let roll = rng.next();
  let cltc = 0.01 * (kicker.cltc ?? 0);
  if (cltc > 0) cltc = Math.pow(cltc, 3);
  else if (cltc < 0) cltc = -Math.pow(Math.abs(cltc), 0.5);

  let disc = 0.01 * (kicker.disc ?? 0);
  if (disc > 0) disc = Math.pow(disc, 3);
  else if (disc < 0) disc = -Math.pow(Math.abs(disc), 0.5);

  const week_weight = (week * week) / (16 * 16);
  const composure = week_weight * cltc + (1 - week_weight) * disc;
  roll = Math.pow(roll, 1 + composure / 5);

  const qtr_clamp = Math.min(4, quarter);
  roll = Math.pow(roll, 1 - ((qtr_clamp * qtr_clamp) / 16) * (cltc / 3));

  if (last_time_left < 25 && clock_running) {
    roll = Math.pow(roll, 1 + Math.pow((25 - last_time_left) / 100, 0.5));
  }

  // Block chance
  const block_chance = 1 / 500 + (yards_from_goal + 17) / 2000;
  const blocked = rng.next() < block_chance;
  const made = !blocked && roll <= final_pct;

  return {
    type: 'field_goal',
    kick_distance,
    blocked,
    made,
    chance: final_pct,
    time_elapsed: 5,
    description: blocked
      ? `${kick_distance}-yard field goal BLOCKED`
      : made
        ? `${kick_distance}-yard field goal is GOOD`
        : `${kick_distance}-yard field goal is NO GOOD`,
  };
}

/**
 * Resolves an extra point attempt from the 2-yard line (legacy `yardline_ = 98000`).
 * @param {{ kicker?: Object, quarter?: number, week?: number, rng: import('./rng.js').RNG }} params
 * @returns {Object}
 */
export function resolveExtraPoint({ kicker = {}, quarter = 1, week = 1, rng }) {
  return resolveFieldGoal({
    yard_line: 98,
    kicker,
    quarter,
    week,
    last_time_left: 60,
    clock_running: false,
    rng,
  });
}

/**
 * Resolves a kickoff.
 * @param {Object} game_state
 * @param {import('./rng.js').RNG} rng
 * @returns {Object}
 */
export function resolveKickoff(game_state, rng) {
  void game_state;
  void rng;
  // TODO: Port dokickoff + dokr
  return { type: 'kickoff', yards_gained: 0, time_elapsed: 5, description: '[stub] kickoff' };
}

/**
 * Resolves a punt.
 * @param {Object} game_state
 * @param {import('./rng.js').RNG} rng
 * @returns {Object}
 */
export function resolvePunt(game_state, rng) {
  void game_state;
  void rng;
  // TODO: Port dopunt + dopr
  return { type: 'punt', yards_gained: 0, time_elapsed: 6, description: '[stub] punt' };
}
