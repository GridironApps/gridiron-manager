import { choosePlay } from './playbook.js';
import { checkPreSnapPenalty, checkDuringPenalty } from './penalties.js';
import { resolveDefensiveLanes, resolveLineMatchup } from './line.js';
import { resolvePassPlay } from './pass.js';
import { resolveRunPlay } from './run.js';

/**
 * Single-play orchestrator.
 *
 * @param {Object} game_state
 * @param {import('./rng.js').RNG} rng
 * @param {Object|null} [forced_play_call=null]
 * @returns {Object}
 */
export function runPlay(game_state, rng, forced_play_call = null) {
  const play_call = forced_play_call ?? choosePlay(game_state, null, null, rng);

  const pre_snap_penalty = checkPreSnapPenalty(game_state, rng);
  if (pre_snap_penalty) {
    return {
      type: 'penalty',
      penalty: pre_snap_penalty,
      yards_gained: pre_snap_penalty.yards,
      time_elapsed: 0,
    };
  }

  const lanes = resolveDefensiveLanes({ game_state, play_call }, rng);
  const line_result = resolveLineMatchup({ game_state, play_call, lanes }, rng);

  const result =
    play_call.type === 'pass'
      ? resolvePassPlay(game_state, play_call, line_result, rng)
      : resolveRunPlay(game_state, play_call, line_result, rng);

  const during_penalty = checkDuringPenalty(game_state, result, rng);
  if (during_penalty) {
    result.penalty = during_penalty;
  }

  return result;
}
