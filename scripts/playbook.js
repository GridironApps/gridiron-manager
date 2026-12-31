/**
 * Play selection (JSON-in, no legacy file parsing).
 */

/**
 * Weighted random selection from items with `{ weight }`.
 * @template {{ weight?: number }} T
 * @param {Array<T>} items
 * @param {import('./rng.js').RNG} rng
 * @returns {T|null}
 */
export function selectWeighted(items, rng) {
  const total = items.reduce((sum, item) => sum + Math.max(0, item.weight || 0), 0);
  if (total <= 0) return items[0] ?? null;
  let roll = rng.next() * total;
  for (const item of items) {
    roll -= Math.max(0, item.weight || 0);
    if (roll <= 0) return item;
  }
  return items[items.length - 1];
}

/**
 * Selects an offensive/defensive play call.
 * @param {Object} game_state
 * @param {Object|null} offense_playbook
 * @param {Object|null} defense_playbook
 * @param {import('./rng.js').RNG} rng
 * @returns {Object}
 */
export function choosePlay(game_state, offense_playbook, defense_playbook, rng) {
  void game_state;
  void defense_playbook;
  // TODO: Port full situational scenario lookup (findscenariosOFF / findscenariosdef)
  if (offense_playbook?.plays?.length) {
    const picked = selectWeighted(offense_playbook.plays, rng);
    return {
      type: picked.type ?? 'pass',
      formation: String(picked.formation_id ?? 'default'),
      play_id: String(picked.play_id),
      name: picked.name ?? '',
      reads: picked.reads ?? [],
      defense_play_id: '0000',
    };
  }
  return {
    type: rng.next() < 0.55 ? 'pass' : 'run',
    formation: 'default',
    play_id: '0000',
    reads: [],
    defense_play_id: '0000',
  };
}
