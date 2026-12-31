/**
 * Core state factories for the simulation.
 */

/**
 * @typedef {Object} GameState
 * @property {number} seed
 * @property {string} home_team
 * @property {string} away_team
 * @property {number} quarter
 * @property {number} clock_seconds
 * @property {'home'|'away'} possession
 * @property {number} down
 * @property {number} distance
 * @property {number} yard_line
 * @property {{ home: number, away: number }} score
 * @property {{ home: number, away: number }} timeouts
 * @property {boolean} two_minute_warning_issued
 * @property {Array<Object>} play_log
 * @property {Object} stats
 */

/**
 * Creates a fresh game state object.
 * @param {{ home_team?: string, away_team?: string, homeTeam?: string, awayTeam?: string, seed?: number }} params
 * @returns {GameState}
 */
export function createGameState({ home_team, away_team, homeTeam, awayTeam, seed = 1 }) {
  return {
    seed,
    home_team: home_team ?? homeTeam ?? 'HOME',
    away_team: away_team ?? awayTeam ?? 'AWAY',
    quarter: 1,
    clock_seconds: 900, // 15:00
    possession: 'home', // 'home' | 'away'
    down: 1,
    distance: 10,
    yard_line: 25, // 0..100 from offense's own goal line
    score: { home: 0, away: 0 },
    timeouts: { home: 3, away: 3 },
    two_minute_warning_issued: false,
    play_log: [],
    stats: {},
  };
}
