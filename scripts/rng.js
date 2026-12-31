/**
 * Deterministic, seedable PRNG (Mulberry32) so games can be replayed identically.
 */
export class RNG {
  /** @param {number} [seed=Date.now()] */
  constructor(seed = Date.now()) {
    /** @type {number} */
    this.state = seed >>> 0;
  }

  /**
   * Returns a float in [0, 1).
   * @returns {number}
   */
  next() {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /**
   * Returns a standard normal N(mean, std_dev) using Box-Muller.
   * @param {number} [mean=0]
   * @param {number} [std_dev=1]
   * @returns {number}
   */
  normal(mean = 0, std_dev = 1) {
    let u = 0;
    let v = 0;
    while (u === 0) u = this.next();
    while (v === 0) v = this.next();
    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return mean + z * std_dev;
  }

  /**
   * Returns an integer in [min, max] inclusive.
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
  int(min, max) {
    return min + Math.floor(this.next() * (max - min + 1));
  }
}
