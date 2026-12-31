/**
 * Starting roster definitions, overall calculation, point budget,
 * and play-call presets for the playable single-game sandbox.
 */

export const OFFENSE_SLOTS = [
  { id: 'QB', label: 'QB', attrs: ['arm', 'acc', 'read', 'speed'] },
  { id: 'RB', label: 'RB', attrs: ['speed', 'athl', 'str', 'cons'] },
  { id: 'WR1', label: 'WR1', attrs: ['speed', 'athl', 'cons', 'read'] },
  { id: 'WR2', label: 'WR2', attrs: ['speed', 'athl', 'cons', 'read'] },
  { id: 'WR3', label: 'WR3', attrs: ['speed', 'athl', 'cons', 'read'] },
  { id: 'TE', label: 'TE', attrs: ['rblk', 'speed', 'str', 'cons'] },
  { id: 'LT', label: 'LT', attrs: ['rblk', 'str', 'foot', 'fstp'] },
  { id: 'LG', label: 'LG', attrs: ['rblk', 'str', 'foot', 'fstp'] },
  { id: 'C', label: 'C', attrs: ['rblk', 'str', 'read', 'cons'] },
  { id: 'RG', label: 'RG', attrs: ['rblk', 'str', 'foot', 'fstp'] },
  { id: 'RT', label: 'RT', attrs: ['rblk', 'str', 'foot', 'fstp'] },
];

export const DEFENSE_SLOTS = [
  { id: 'LE', label: 'LE', attrs: ['shed', 'tck', 'str', 'fstp'] },
  { id: 'DT1', label: 'DT1', attrs: ['shed', 'tck', 'str', 'motor'] },
  { id: 'DT2', label: 'DT2', attrs: ['shed', 'tck', 'str', 'motor'] },
  { id: 'RE', label: 'RE', attrs: ['shed', 'tck', 'str', 'fstp'] },
  { id: 'OLB', label: 'OLB', attrs: ['tck', 'shed', 'speed', 'read'] },
  { id: 'MLB', label: 'MLB', attrs: ['tck', 'shed', 'read', 'cons'] },
  { id: 'NB', label: 'NB', attrs: ['speed', 'tck', 'read', 'cons'] },
  { id: 'CB1', label: 'CB1', attrs: ['speed', 'athl', 'read', 'cons'] },
  { id: 'CB2', label: 'CB2', attrs: ['speed', 'athl', 'read', 'cons'] },
  { id: 'FS', label: 'FS', attrs: ['speed', 'read', 'tck', 'cons'] },
  { id: 'SS', label: 'SS', attrs: ['tck', 'str', 'speed', 'read'] },
];

export const ALL_SLOTS = [...OFFENSE_SLOTS, ...DEFENSE_SLOTS];

export const TEAM_BUDGET = ALL_SLOTS.length * 75; // 22 * 75 = 1650 points

/**
 * Creates a default balanced starting roster (22 starters + kicker).
 * @param {number} [base_rating=75]
 * @returns {Record<string, Object>}
 */
export function createDefaultRoster(base_rating = 75) {
  const roster = {};
  for (const slot of ALL_SLOTS) {
    roster[slot.id] = {
      id: slot.id,
      position: slot.id.replace(/\d+$/, ''),
      overall: base_rating,
      motor: base_rating,
      athl: base_rating,
      foot: base_rating,
      fstp: base_rating,
      rblk: base_rating,
      shed: base_rating,
      tck: base_rating,
      read: base_rating,
      cons: base_rating,
      disc: base_rating,
      int: base_rating,
      speed: base_rating,
      str: base_rating,
      wt: slot.id.startsWith('DT') ? 305 : slot.id.match(/^(LT|LG|C|RG|RT)$/) ? 305 : 220,
    };
  }
  roster.K = { id: 'K', position: 'K', overall: base_rating, lacc: base_rating, leg: base_rating, cltc: 10, disc: 10 };
  return roster;
}

/**
 * Updates a player's overall and scales all underlying attributes to match.
 * @param {Object} player
 * @param {number} overall
 */
export function setPlayerOverall(player, overall) {
  const val = Math.max(40, Math.min(99, Math.round(overall)));
  player.overall = val;
  for (const key of ['motor', 'athl', 'foot', 'fstp', 'rblk', 'shed', 'tck', 'read', 'cons', 'disc', 'int', 'speed', 'str']) {
    if (key in player) player[key] = val;
  }
}

/**
 * Sums the overall ratings of all 22 starting roster slots.
 * @param {Record<string, Object>} roster
 * @returns {number}
 */
export function calcRosterPoints(roster) {
  return ALL_SLOTS.reduce((sum, s) => sum + (roster[s.id]?.overall ?? 0), 0);
}

export const CPU_ARCHETYPES = [
  {
    id: 'physical',
    label: 'Physical',
    boost: ['RB', 'TE', 'LT', 'LG', 'C', 'RG', 'RT', 'LE', 'DT1', 'DT2', 'RE', 'OLB', 'MLB'],
    dip: ['WR2', 'WR3', 'NB', 'CB2'],
  },
  {
    id: 'finesse',
    label: 'Finesse',
    boost: ['QB', 'WR1', 'WR2', 'WR3', 'NB', 'CB1', 'CB2', 'FS', 'SS'],
    dip: ['RB', 'LG', 'RG', 'DT1', 'DT2'],
  },
  {
    id: 'balanced',
    label: 'Balanced',
    boost: ['LT', 'LG', 'C', 'RG', 'RT', 'MLB'],
    dip: [],
  },
];

/**
 * Generates a CPU roster for a given archetype whose 22 starters sum to EXACTLY `TEAM_BUDGET` (1650).
 * @param {Object|null} archetype
 * @param {import('./rng.js').RNG} rng
 * @returns {{ roster: Record<string, Object>, archetype: Object }}
 */
export function createCpuRoster(archetype, rng) {
  const chosen = archetype ?? CPU_ARCHETYPES[rng.int(0, CPU_ARCHETYPES.length - 1)];
  const roster = createDefaultRoster(75);

  for (const slot of ALL_SLOTS) {
    let ovr = 75 + rng.int(-4, 4);
    if (chosen.boost.includes(slot.id)) ovr += rng.int(5, 11);
    if (chosen.dip.includes(slot.id)) ovr -= rng.int(5, 10);
    setPlayerOverall(roster[slot.id], ovr);
  }

  // Balance exact sum to TEAM_BUDGET (1650)
  let diff = TEAM_BUDGET - calcRosterPoints(roster);
  let safety = 0;
  while (diff !== 0 && safety < 1000) {
    safety += 1;
    const slot = ALL_SLOTS[rng.int(0, ALL_SLOTS.length - 1)];
    const p = roster[slot.id];
    const step = diff > 0 ? 1 : -1;
    const next = p.overall + step;
    if (next >= 40 && next <= 99) {
      setPlayerOverall(p, next);
      diff -= step;
    }
  }

  return { roster, archetype: chosen };
}

/**
 * Archetype & down-and-distance CPU offensive play caller.
 * @param {{ down: number, distance: number, yard_line: number, archetype_id?: string, rng: import('./rng.js').RNG }} params
 * @returns {Object}
 */
export function chooseCpuOffensePlay({ down, distance, yard_line, archetype_id = 'balanced', rng }) {
  if (down === 4) {
    return yard_line >= 62 ? { id: 'field_goal', label: 'FG' } : { id: 'punt', label: 'Punt' };
  }

  const run_plays = OFFENSE_PLAYS.filter((p) => p.type === 'run');
  const pass_plays = OFFENSE_PLAYS.filter((p) => p.type === 'pass');

  const archetype_pass_chance =
    archetype_id === 'finesse' ? 0.75 : archetype_id === 'physical' ? 0.25 : 0.5;

  let pass_chance = archetype_pass_chance;
  if (down === 3) {
    if (distance >= 5) pass_chance = 0.85;
    else if (distance <= 2) pass_chance = 0.2;
    else pass_chance = archetype_pass_chance;
  }

  const pool = rng.next() < pass_chance ? pass_plays : run_plays;
  return pool[rng.int(0, pool.length - 1)];
}

export const OFFENSE_PLAYS = [
  { id: 'run_inside', label: 'Run Inside', type: 'run', thru_hole: 7 },
  { id: 'run_outside', label: 'Run Outside', type: 'run', thru_hole: 3 },
  { id: 'pass_short', label: 'Short Pass', type: 'pass', min_yards: 2, max_yards: 6 },
  { id: 'pass_medium', label: 'Medium Pass', type: 'pass', min_yards: 7, max_yards: 14 },
  { id: 'pass_deep', label: 'Deep Pass', type: 'pass', min_yards: 16, max_yards: 30 },
];

export const DEFENSE_PLAYS = [
  { id: 'cov0_man', label: 'Cov 0 Man (6 rush)', coverage: 1, c2_under_or_roamer: 1, c3_type: 0, pressure_bonus: 60 },
  { id: 'cov1_man', label: 'Cov 1 Man (5 rush)', coverage: 1, c2_under_or_roamer: 1, c3_type: 0, pressure_bonus: 30 },
  { id: 'cov2_man', label: 'Cov 2 Man', coverage: 1, c2_under_or_roamer: 2, c3_type: 0, pressure_bonus: 0 },
  { id: 'cov2_zone', label: 'Cov 2 Zone', coverage: 13, c2_under_or_roamer: 1, c3_type: 0, pressure_bonus: 0 },
  { id: 'cov3_zone', label: 'Cov 3 Zone', coverage: 13, c2_under_or_roamer: 0, c3_type: 1, pressure_bonus: 0 },
];
