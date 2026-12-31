/**
 * Run play resolution.
 */

/**
 * Each entry is [threshold, base_yards]; above the last threshold is 25 + rand * 40.
 * @type {Array<[number, number]>}
 */
const RB_YARDS_CDF = [
  [3.23, -3],
  [5.6, -2],
  [9.24, -1],
  [17.35, 0],
  [28.29, 1],
  [41.1, 2],
  [53.47, 3],
  [64.26, 4],
  [72.08, 5],
  [77.51, 6],
  [81.97, 7],
  [85.12, 8],
  [88.11, 9],
  [89.37, 10],
  [91.18, 11],
  [92.39, 12],
  [93.5, 13],
  [94.43, 14],
  [95.09, 15],
  [95.71, 16],
  [96.1, 17],
  [96.46, 18],
  [96.84, 19],
  [97.21, 20],
  [97.5, 21],
  [97.69, 22],
  [97.88, 23],
  [98.07, 24],
];

/**
 * Attribute-based `RBMassage` (no league-wide `rb_ranking`).
 * Pure, deterministic calculation given an RNG instance.
 *
 * @param {{
 *   rb?: Object,
 *   rb_position?: string,
 *   rb_speed?: number,
 *   o_line_level_1?: number,
 *   d_line_level_1?: number,
 *   rng: import('./rng.js').RNG,
 * }} params
 * @returns {number}
 */
export function rbMassage({
  rb = {},
  rb_position,
  rb_speed,
  o_line_level_1 = 0,
  d_line_level_1 = 0,
  rng,
}) {
  const pos = rb_position ?? rb.position ?? 'RB';
  const spd = rb_speed ?? rb.speed ?? rb.overall ?? 75;
  const str = rb.str ?? rb.overall ?? 75;
  const fstp = rb.fstp ?? rb.overall ?? 75;
  const foot = rb.foot ?? rb.overall ?? 75;
  const athl = rb.athl ?? rb.overall ?? 75;
  const read = rb.read ?? rb.overall ?? 75;
  const cons = rb.cons ?? rb.overall ?? 75;

  // Attribute quality average centered at 75 (replaces league-wide rb_ranking)
  const rb_quality = (spd + str + fstp + foot + athl + read + cons) / 7;

  let rand_num = rng.next() * 100;
  rand_num += o_line_level_1 * 0.02;
  rand_num -= d_line_level_1 * 0.02;

  if (pos === 'RB') {
    rand_num += (rb_quality - 75) * 0.2;
  } else if (pos === 'FB' || pos === 'TE' || pos === 'QB') {
    rand_num += (rb_quality - 75) * 0.15 - 2;
  } else {
    rand_num -= 6;
  }

  if (rand_num > spd + 50) {
    rand_num = spd;
  }

  if (pos === 'QB' && rand_num > 50) {
    rand_num = 50;
  }

  for (const [threshold, base_yards] of RB_YARDS_CDF) {
    if (rand_num < threshold) {
      return base_yards + rng.next();
    }
  }

  return 25 + rng.next() * 40;
}

/**
 * `fumblecheck` recovery bias (line 14588):
 * longer plays shift recovery slightly toward the defense.
 *
 * @param {{ yards_gained?: number, fumble_chance?: number, rng: import('./rng.js').RNG }} params
 * @returns {{ fumbled: boolean, lost: boolean }}
 */
export function fumbleCheck({ yards_gained = 0, fumble_chance = 0.012, rng }) {
  if (rng.next() >= fumble_chance) {
    return { fumbled: false, lost: false };
  }
  const off_recovery_chance = Math.max(0.15, 0.5 - Math.pow(Math.abs(yards_gained), 0.8) / 100);
  const offense_recovers = rng.next() < off_recovery_chance;
  return { fumbled: true, lost: !offense_recovers };
}

/**
 * Resolves a single run play.
 * @param {Object} game_state
 * @param {Object} play_call
 * @param {Object} line_result
 * @param {import('./rng.js').RNG} rng
 * @returns {Object}
 */
export function resolveRunPlay(game_state, play_call, line_result, rng) {
  void game_state;
  const runner = play_call.runner ?? {};
  const raw_yards = rbMassage({
    rb: runner,
    rb_position: runner.position ?? 'RB',
    rb_speed: runner.speed ?? runner.overall ?? 75,
    o_line_level_1: line_result.o_line_level_1 ?? 0,
    d_line_level_1: line_result.d_line_level_1 ?? 0,
    rng,
  });

  const yards_gained = Math.round(raw_yards);
  const fum = fumbleCheck({ yards_gained, rng });

  let description = `Run for ${yards_gained} yard${yards_gained === 1 ? '' : 's'}`;
  if (fum.fumbled) {
    description += fum.lost ? ' — FUMBLE! Recovered by defense' : ' — Fumble (recovered by offense)';
  }

  return {
    type: 'run',
    fumbled: fum.fumbled,
    turnover: fum.lost,
    yards_gained,
    raw_yards,
    time_elapsed: fum.lost ? 8 : 35,
    description,
  };
}
