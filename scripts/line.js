/**
 * Offensive/defensive line & lane resolution.
 *          olinenumbers (5290), olinenumbersMike (5223),
 *          dlinenumbers (1178), dlinenumbersMike (1104), OlineStability (1549).
 */

/**
 * Compute motor/consistency random multiplier used by both OL and DL trench math.
 * @param {number} base_factor
 * @param {import('./rng.js').RNG} rng
 * @returns {number}
 */
function rollEffort(base_factor, rng) {
  const r1 = Math.max(1e-9, rng.next());
  const r2 = rng.next();
  return base_factor + (1 - base_factor) * Math.pow(r1, r2);
}

/**
 * `olinenumbersMike` (lines 5223-5289).
 * `wt_str_value` is the result of `wtstr(wt, str)` (0..100).
 *
 * @param {{ player: Object, wt_str_value?: number, pcter?: number, thru_hole?: number, rng: import('./rng.js').RNG }} params
 * @returns {number}
 */
export function olineScore({
  player,
  wt_str_value = 70,
  pcter = 1,
  thru_hole = 7,
  rng,
}) {
  const motor_base = (400 + (player.motor ?? 70)) / 500;
  let pcter_tmp = pcter * rollEffort(motor_base, rng);

  const hole_dist = Math.abs(7 - thru_hole);
  let hole_weight = 5 * Math.pow(hole_dist / 1.5, 2.25);
  const hole_cap = 80 + 2 * hole_dist;
  if (hole_weight > hole_cap) hole_weight = hole_cap;

  let t2 = wt_str_value * 0.01;
  let t3 = (player.athl ?? 70) * 0.01;

  const foot = player.foot ?? 70;
  const clamped_dist = Math.min(2, hole_dist);
  const foot_exp = 1 - foot / (1000 - 10 * Math.pow(clamped_dist, 5));
  t3 = Math.pow(Math.max(0, t3), foot_exp);
  t2 = Math.pow(Math.max(0, t2), foot_exp);

  const fstp = player.fstp ?? 70;
  t3 = Math.pow(Math.max(0, t3), 1 - fstp / 1000);

  const w_str = (100 - hole_weight) * t2;
  const w_athl = hole_weight * t3;
  const combo = w_str + w_athl;

  let block_power = combo * 1.5 * (player.rblk ?? 70) * 0.01;
  block_power += combo * (50 + (50 * w_str) / Math.max(1e-9, 100 - hole_weight)) * 0.01;

  const read_roll = (((player.read ?? 70) + 400) / 500) * rng.next();
  if (read_roll > 0.5) {
    pcter_tmp += (pcter_tmp * (read_roll - 0.5)) / 10;
  }

  const cons_base = ((player.cons ?? 70) + (player.disc ?? 70) + 800) / 1000;
  const r1 = Math.max(1e-9, rng.next());
  const cons_factor = cons_base + (1 - cons_base) * Math.pow(r1, Math.pow(rng.next(), 0.75));

  // Scale rushing trench power down by 4 to keep run yardage balanced
  return Math.floor(pcter_tmp * block_power * cons_factor) / 4;
}

/**
 * `dlinenumbersMike` (lines 1104-1177).
 *
 * @param {{ player: Object, wt_str_value?: number, pcter?: number, thru_hole?: number, liner_no?: string, play_type?: string, rng: import('./rng.js').RNG }} params
 * @returns {number}
 */
export function dlineScore({
  player,
  wt_str_value = 70,
  pcter = 1,
  thru_hole = 7,
  liner_no = 'LINE',
  play_type = 'R',
  rng,
}) {
  const motor_base = (400 + (player.motor ?? 70)) / 500;
  let pcter_tmp = pcter * rollEffort(motor_base, rng);

  const hole_dist = Math.abs(7 - thru_hole);
  let hole_weight = 5 * Math.pow(hole_dist / 1.5, 2.25);
  const hole_cap = 80 + 2 * hole_dist;
  if (hole_weight > hole_cap) hole_weight = hole_cap;

  let t2 = wt_str_value * 0.01;
  let t3 = (player.athl ?? 70) * 0.01;

  const foot_exp = 1 - (player.foot ?? 70) / 500;
  t2 = Math.pow(Math.max(0, t2), foot_exp);
  t3 = Math.pow(Math.max(0, t3), foot_exp);

  const fstp_exp = 1 - (player.fstp ?? 70) / 500;
  t2 = Math.pow(Math.max(0, t2), fstp_exp);
  t3 = Math.pow(Math.max(0, t3), fstp_exp);

  const w_str = ((100 - hole_weight) * t2) / 2;
  const w_athl = ((100 - hole_weight) * t3) / 2;
  const combo = w_str + w_athl;

  let shed_power = combo * (player.shed ?? 70) * 0.01;
  shed_power += combo * (player.tck ?? 70) * 0.01;

  const read_roll = ((1.5 * (player.read ?? 70) + 0.5 * (player.int ?? 70)) / 200) * rng.next();
  if (read_roll > 0.5) {
    pcter_tmp += (pcter_tmp * (read_roll - 0.5)) / 10;
  }

  const cons_base = (800 + 1.5 * (player.cons ?? 70) + 0.5 * (player.disc ?? 70)) / 1000;
  const r1 = Math.max(1e-9, rng.next());
  const cons_factor = cons_base + (1 - cons_base) * Math.pow(r1, Math.pow(rng.next(), 0.75));

  if (liner_no === 'LINE' && play_type === 'R') {
    const wt = player.wt ?? 275;
    shed_power = Math.pow(Math.max(0, shed_power), 1 - (275 - wt) * 0.01 * 0.2);
  }

  return Math.floor(pcter_tmp * shed_power * cons_factor);
}

/**
 * Resolves defensive lane alignments.
 * @param {Object} context
 * @param {import('./rng.js').RNG} rng
 * @returns {Object}
 */
export function resolveDefensiveLanes(context, rng) {
  void rng;
  const { play_call } = context;
  const d_linemen = play_call?.d_linemen ?? [];
  const d_linebackers = play_call?.d_linebackers ?? [];
  const pressure_bonus = play_call?.pressure_bonus ?? 0;

  // 6-man rush (Cov 0 Man) brings 2 LBs; 5-man rush (Cov 1 Man) brings 1 LB
  const blitz_count = pressure_bonus >= 60 ? 2 : pressure_bonus >= 30 ? 1 : 0;
  const rushers = [...d_linemen, ...d_linebackers.slice(0, blitz_count)];
  const box_count = rushers.length + Math.max(0, d_linebackers.length - blitz_count);
  const run_box_bonus = blitz_count * 25;

  return {
    rushers,
    box_count,
    run_box_bonus,
    lane: play_call?.thru_hole ?? 7,
  };
}

/**
 * Sums OL and DL/blitzer trench scores to produce pressure and hole score.
 * @param {{ game_state: Object, play_call: Object, lanes?: Object }} context
 * @param {import('./rng.js').RNG} rng
 * @returns {{ o_line_level_1: number, d_line_level_1: number, pressure: number, hole_score: number, game_state: Object }}
 */
export function resolveLineMatchup(context, rng) {
  const { game_state, play_call, lanes } = context;
  const o_linemen = play_call?.o_linemen ?? [];
  const d_rushers = lanes?.rushers?.length ? lanes.rushers : (play_call?.d_linemen ?? []);
  const thru_hole = play_call?.thru_hole ?? 7;
  const play_type = play_call?.type === 'pass' ? 'P' : 'R';

  const o_line_level_1 = o_linemen.reduce(
    (sum, p) => sum + olineScore({ player: p, thru_hole, rng }),
    0,
  );
  const base_d_line = d_rushers.reduce(
    (sum, p) => sum + dlineScore({ player: p, thru_hole, play_type, rng }),
    0,
  );
  const d_line_level_1 = base_d_line + (play_type === 'R' ? (lanes?.run_box_bonus ?? 0) : 0);

  const pressure_bonus = play_call?.pressure_bonus ?? 0;

  return {
    o_line_level_1,
    d_line_level_1,
    pressure: Math.max(0, d_line_level_1 - o_line_level_1) + pressure_bonus,
    hole_score: o_line_level_1 - d_line_level_1,
    game_state,
  };
}
