// Core Beatty sequence logic.
//
// A Beatty sequence B(alpha) = { floor(n * alpha) : n >= 1 } for an irrational
// alpha > 1. The classic Beatty theorem says that B(alpha) and B(beta) partition
// the positive integers exactly when 1/alpha + 1/beta = 1 and alpha, beta are
// irrational. For alpha = r we therefore have beta = r / (r - 1), which is what
// this library computes as the complementary index.

/**
 * Validate an index for a Beatty sequence.
 *
 * The index must be a finite irrational number strictly greater than 1.
 * Rationals are rejected because the complementary Beatty theorem only holds
 * for irrational indices; accepting a rational would silently produce a
 * sequence that does not partition the naturals.
 *
 * @param {number} alpha
 * @param {string} name
 */
export function assertValidIndex(alpha, name = 'index') {
  if (typeof alpha !== 'number' || !Number.isFinite(alpha)) {
    throw new TypeError(`${name} must be a finite number`);
  }
  if (!(alpha > 1)) {
    throw new RangeError(`${name} must be greater than 1`);
  }
  if (Number.isInteger(alpha)) {
    throw new RangeError(`${name} must be irrational, got integer ${alpha}`);
  }
}

/**
 * Return the complementary index beta such that 1/alpha + 1/beta = 1.
 *
 * Algebraically beta = alpha / (alpha - 1). We keep the derivation explicit
 * rather than inlining it so the relationship to Beatty's theorem is visible.
 *
 * @param {number} alpha
 * @returns {number}
 */
export function complementaryIndex(alpha) {
  assertValidIndex(alpha);
  return alpha / (alpha - 1);
}

/**
 * Compute the n-th term (1-indexed) of the Beatty sequence for alpha.
 *
 * @param {number} alpha
 * @param {number} n
 * @returns {number}
 */
export function beattyTerm(alpha, n) {
  assertValidIndex(alpha);
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError(`n must be a positive integer, got ${n}`);
  }
  return Math.floor(n * alpha);
}

/**
 * Generate the first `count` terms of the Beatty sequence for alpha.
 *
 * Returns a plain array so callers can index, spread, or map over it without
 * dealing with an iterator protocol. The sequence is generated eagerly because
 * the terms are cheap to compute and eager arrays are easier to test.
 *
 * @param {number} alpha
 * @param {number} count
 * @returns {number[]}
 */
export function beattySequence(alpha, count) {
  assertValidIndex(alpha);
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError(`count must be a non-negative integer, got ${count}`);
  }
  const out = new Array(count);
  for (let i = 0; i < count; i += 1) {
    out[i] = Math.floor((i + 1) * alpha);
  }
  return out;
}

/**
 * Generate the first `count` terms of both complementary sequences.
 *
 * The two sequences are returned together because they are only meaningful in
 * relation to each other: together they partition the positive integers.
 *
 * @param {number} alpha
 * @param {number} count
 * @returns {{alpha: number, beta: number, first: number[], second: number[]}}
 */
export function complementarySequences(alpha, count) {
  assertValidIndex(alpha);
  const beta = complementaryIndex(alpha);
  return {
    alpha,
    beta,
    first: beattySequence(alpha, count),
    second: beattySequence(beta, count),
  };
}

/**
 * Check whether the two complementary sequences partition the integers in
 * [1, limit]. This is the property Beatty's theorem guarantees for irrational
 * alpha > 1, so a failure here means either the index is not irrational or the
 * limit is too small to observe the partition.
 *
 * @param {number} alpha
 * @param {number} limit
 * @returns {boolean}
 */
export function partitionsUpTo(alpha, limit) {
  assertValidIndex(alpha);
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError(`limit must be a positive integer, got ${limit}`);
  }
  const beta = complementaryIndex(alpha);
  const seen = new Set();
  for (let n = 1; ; n += 1) {
    const a = Math.floor(n * alpha);
    if (a > limit) break;
    if (seen.has(a)) return false;
    seen.add(a);
  }
  for (let n = 1; ; n += 1) {
    const b = Math.floor(n * beta);
    if (b > limit) break;
    if (seen.has(b)) return false;
    seen.add(b);
  }
  for (let v = 1; v <= limit; v += 1) {
    if (!seen.has(v)) return false;
  }
  return true;
}
