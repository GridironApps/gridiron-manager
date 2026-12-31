/**
 * Pass play resolution.
 *          QBCompletion (5523), yacfigure (9871), runcopinterception (17705).
 */

/**
 * @type {Array<[number, number]>}
 */
const BASE_COMPLETION_BY_YARDS = [
  [0, 0.852],
  [3, 0.759],
  [6, 0.718],
  [9, 0.653],
  [12, 0.581],
  [20, 0.529],
  [30, 0.366],
];

/**
 * Attribute-based `QBCompletion(...)` from
 * Uses raw player attributes instead of league-wide rankings.
 *
 * @param {{
 *   qb?: Object,
 *   wr?: Object,
 *   cb?: Object,
 *   receiver?: Object,
 *   defender?: Object,
 *   yards_up?: number,
 *   yard_line?: number,
 *   wr_symbol?: string,
 *   has_defender?: boolean,
 *   coverage?: number,
 *   c2_under_or_roamer?: number,
 *   c3_type?: number,
 *   under_pressure?: number,
 *   last_play_repeat_index?: number,
 *   rng?: import('./rng.js').RNG,
 * }} params
 * @returns {number}
 */
export function qbCompletionPct({
  qb = {},
  wr,
  cb,
  receiver,
  defender,
  yards_up = 8,
  yard_line = 25,
  wr_symbol = '1',
  has_defender = true,
  coverage = 0,
  c2_under_or_roamer = 0,
  c3_type = 0,
  under_pressure = 0,
  last_play_repeat_index = 0,
  rng,
}) {
  const target = wr ?? receiver ?? {};
  const cov_def = cb ?? defender ?? {};

  const qb_position = qb.position ?? 'QB';
  const qb_acc = qb.acc ?? qb.overall ?? 75;
  const qb_arm = qb.arm ?? qb.overall ?? 75;
  const qb_cons = qb.cons ?? qb.overall ?? 75;
  const qb_disc = qb.disc ?? qb.overall ?? 75;
  const qb_read = qb.read ?? qb.overall ?? 75;
  const qb_foot = qb.foot ?? qb.overall ?? 75;
  const qb_int = qb.int ?? qb.overall ?? 75;
  const qb_lead = qb.lead ?? qb.overall ?? 75;
  const qb_exp = qb.exp ?? 4;

  const wr_spd = target.speed ?? target.overall ?? 75;
  const wr_rout = target.rout ?? target.overall ?? 75;
  const wr_foot = target.foot ?? target.overall ?? 75;
  const wr_leap = target.leap ?? target.athl ?? target.overall ?? 75;
  const wr_exp = target.exp ?? 4;

  const cb_spd = cov_def.speed ?? cov_def.overall ?? 75;
  const cb_cskil = cov_def.cskil ?? cov_def.overall ?? 75;
  const cb_foot = cov_def.foot ?? cov_def.overall ?? 75;
  const cb_read = cov_def.read ?? cov_def.overall ?? 75;
  const cb_disc = cov_def.disc ?? cov_def.overall ?? 75;
  const cb_leap = cov_def.leap ?? cov_def.athl ?? cov_def.overall ?? 75;
  const cb_exp = cov_def.exp ?? 4;

  // Base completion % by air yards
  let pct = 0.279;
  for (const [limit, base] of BASE_COMPLETION_BY_YARDS) {
    if (yards_up < limit) {
      pct = base;
      break;
    }
  }

  // QB attributes (attribute-based completion modifiers)
  pct = Math.pow(pct, 1 + ((75 - qb_acc) * 0.01) * 0.2);
  if (qb_acc < 40) pct = 0.05;

  pct *= 1 - ((99 - qb_arm) * 0.01) * (yards_up * 0.02);
  pct = Math.pow(pct, 1 + ((50 - qb_disc) * 0.01) * 0.1);
  pct = Math.pow(pct, 1 + ((50 - qb_read) * 0.01) * 0.2);
  pct = Math.pow(pct, 1 + ((50 - qb_foot) * 0.01) * 0.2);
  pct = Math.pow(pct, 1 + ((50 - qb_int) * 0.01) * 0.1);
  pct = Math.pow(pct, 1 + ((50 - qb_lead) * 0.01) * 0.1);
  pct = Math.pow(pct, 1 + ((7 - qb_exp) * 0.01) * 0.2);

  if (rng && rng.next() < 0.25) {
    pct *= 1 - ((99 - qb_cons) * 0.01) * 0.2;
  }

  // WR vs CB head-to-head attribute matchup
  if (has_defender) {
    pct *= 1 - ((cb_spd - wr_spd) * 0.01) * (yards_up * 0.01);
    pct *= 1 - ((cb_cskil - wr_rout) * 0.01) * (yards_up * 0.01);
    pct *= 1 - ((cb_foot - wr_foot) * 0.01) * (yards_up * 0.01);

    const elite_cb = cb_foot + cb_cskil + cb_read + cb_disc;
    pct *= 1 + ((150 - elite_cb) * 0.01) * 0.15;

    if (yard_line >= 80) {
      pct *= 1 - ((cb_leap - wr_leap) * 0.01) * 0.02;
    }
  }

  // Experience adjustments (attribute curves)
  if (wr_exp < 1) pct -= 0.02;
  else if (wr_exp === 1) pct -= 0.01;
  else if (wr_exp === 2) pct -= 0.005;

  if (has_defender) {
    if (cb_exp < 1) pct += 0.02;
    else if (cb_exp === 1) pct += 0.01;
    else if (cb_exp === 2) pct += 0.005;
  }

  // Coverage adjustments
  const is_outside_wr = wr_symbol === '1' || wr_symbol === '2';
  const is_back = wr_symbol === 'h' || wr_symbol === 'f';

  if (coverage === 1 && c2_under_or_roamer === 2) {
    if (yards_up > 13) pct -= 0.05;
    if (is_outside_wr) pct -= 0.05;
    if (is_back && yards_up > 1 && yards_up < 10) pct += 0.05;
  } else if (coverage === 1 && c2_under_or_roamer === 1) {
    if (yards_up > 13) pct += 0.1;
    if (is_outside_wr) pct += 0.05;
    if (is_back && yards_up > 1 && yards_up < 10) pct -= 0.05;
  } else if (coverage === 1 && c2_under_or_roamer === 4) {
    if (wr_symbol === '2') pct += 0.05;
    if (wr_symbol === '1') pct -= 0.15;
  } else if (coverage === 13) {
    if (c2_under_or_roamer === 1) {
      if (yards_up < 6 || yards_up > 14) pct -= 0.05;
      else pct += 0.1;
    }
    if (c3_type === 2) {
      if (yards_up < 7) pct -= 0.1;
      else if (yards_up > 14) pct -= 0.05;
      else pct += 0.05;
    } else if (c3_type === 1) {
      if (yards_up < 4) pct += 0.05;
      else if (yards_up > 13) pct -= 0.01;
      else pct -= 0.05;
    }
  } else if (coverage === 14) {
    if (yards_up < 4) pct += 0.1;
    else if (yards_up > 13) pct -= 0.15;
    else pct += 0.05;
  }

  // Pressure adjustment
  if (under_pressure > 0 && pct > 0) {
    pct = Math.pow(pct, 1 - (1 - under_pressure) * 0.001 * (0.1 + yards_up * 0.2));
  }

  // Clamp [0.15, 0.85]
  if (pct > 0.85) pct = 0.85;
  if (pct < 0.15) pct = 0.15;

  if (qb_position !== 'QB') {
    pct = 0.02;
  }

  // Play-call repetition penalty (last 4 plays)
  if (last_play_repeat_index === 1) pct -= 0.05;
  else if (last_play_repeat_index === 2) pct -= 0.04;
  else if (last_play_repeat_index === 3) pct -= 0.03;
  else if (last_play_repeat_index === 4) pct -= 0.02;

  return pct;
}

/**
 * Scales with receiver speed/agility vs defender tackling and allows occasional breakaways.
 *
 * @param {{ receiver?: Object, defender?: Object, rng: import('./rng.js').RNG }} params
 * @returns {number}
 */
export function calculateYac({ receiver = {}, defender = {}, rng }) {
  const off_speed = receiver.speed ?? 75;
  const def_speed = defender.speed ?? 75;
  const speed_edge = (off_speed - def_speed) * 0.08;

  const roll = rng.next();
  if (roll < 0.04) {
    // Breakaway YAC
    return Math.max(8, Math.round(12 + rng.next() * 25 + speed_edge * 3));
  }
  return Math.max(0, Math.round(2.5 + rng.normal(0, 3) + speed_edge));
}

/**
 * Resolves a single pass play.
 * @param {Object} game_state
 * @param {Object} play_call
 * @param {Object} line_result
 * @param {import('./rng.js').RNG} rng
 * @returns {Object}
 */
export function resolvePassPlay(game_state, play_call, line_result, rng) {
  void game_state;
  const pressure = line_result.pressure ?? 0;
  const sack_chance = pressure > 0 ? Math.min(0.25, pressure * 0.002) : 0.06;

  if (rng.next() < sack_chance) {
    const sack_yards = -rng.int(4, 10);
    return {
      type: 'pass',
      completion_pct: 0,
      completed: false,
      sacked: true,
      intercepted: false,
      turnover: false,
      yards_gained: sack_yards,
      time_elapsed: 35,
      description: `SACKED for ${sack_yards} yards`,
    };
  }

  const yards_up = play_call.yards_up ?? Math.max(1, Math.round(4 + rng.next() * 14));
  const matchup = play_call.matchup ?? {};
  const completion_pct = qbCompletionPct({
    ...matchup,
    yards_up,
    yard_line: game_state?.yard_line ?? 25,
    under_pressure: pressure,
    rng,
  });

  const completed = rng.next() < completion_pct;
  if (completed) {
    const yac = calculateYac({
      receiver: matchup.receiver,
      defender: matchup.defender,
      rng,
    });
    const yards_gained = yards_up + yac;
    return {
      type: 'pass',
      completion_pct,
      completed: true,
      sacked: false,
      intercepted: false,
      turnover: false,
      air_yards: yards_up,
      yac,
      yards_gained,
      time_elapsed: 35,
      description: `Pass complete for ${yards_gained} yards (${yards_up} air + ${yac} YAC)`,
    };
  }

  // Interception check on incomplete passes (~2.5-3% overall INT rate)
  const int_chance = yards_up > 15 ? 0.1 : 0.055;
  const intercepted = rng.next() < int_chance;
  if (intercepted) {
    return {
      type: 'pass',
      completion_pct,
      completed: false,
      sacked: false,
      intercepted: true,
      turnover: true,
      yards_gained: yards_up, // spot of the interception
      time_elapsed: 8,
      description: `INTERCEPTED ${yards_up} yards downfield!`,
    };
  }

  return {
    type: 'pass',
    completion_pct,
    completed: false,
    sacked: false,
    intercepted: false,
    turnover: false,
    yards_gained: 0,
    time_elapsed: 6,
    description: 'Pass incomplete',
  };
}
