import test from 'node:test';
import assert from 'node:assert/strict';

import {
  assertValidIndex,
  complementaryIndex,
  beattyTerm,
  beattySequence,
  complementarySequences,
  partitionsUpTo,
} from '../src/index.js';

// A small irrational-ish constant used throughout. 1.618033988749895 is the
// golden ratio, the canonical Beatty index, whose complement is phi + 1.
const PHI = 1.618033988749895;

const EPS = 1e-12;

function approxEqual(a, b) {
  return Math.abs(a - b) < EPS;
}

test('assertValidIndex accepts an irrational greater than 1', () => {
  assert.doesNotThrow(() => assertValidIndex(PHI));
});

test('assertValidIndex rejects integers and out-of-range values', () => {
  assert.throws(() => assertValidIndex(2), /irrational/);
  assert.throws(() => assertValidIndex(1), /greater than 1/);
  assert.throws(() => assertValidIndex(0.5), /greater than 1/);
  assert.throws(() => assertValidIndex(Infinity), /finite/);
  assert.throws(() => assertValidIndex(NaN), /finite/);
  assert.throws(() => assertValidIndex('1.6'), /finite/);
});

test('complementaryIndex satisfies 1/a + 1/b = 1', () => {
  const beta = complementaryIndex(PHI);
  assert.ok(approxEqual(1 / PHI + 1 / beta, 1));
  assert.ok(approxEqual(beta, PHI + 1));
});

test('beattyTerm returns floor(n * alpha) for the golden ratio', () => {
  assert.equal(beattyTerm(PHI, 1), 1);
  assert.equal(beattyTerm(PHI, 2), 3);
  assert.equal(beattyTerm(PHI, 3), 4);
  assert.equal(beattyTerm(PHI, 4), 6);
  assert.equal(beattyTerm(PHI, 5), 8);
});

test('beattyTerm rejects non-positive or non-integer n', () => {
  assert.throws(() => beattyTerm(PHI, 0), /positive integer/);
  assert.throws(() => beattyTerm(PHI, -1), /positive integer/);
  assert.throws(() => beattyTerm(PHI, 1.5), /positive integer/);
});

test('beattySequence returns the first count terms', () => {
  assert.deepEqual(beattySequence(PHI, 5), [1, 3, 4, 6, 8]);
  assert.deepEqual(beattySequence(PHI, 0), []);
});

test('beattySequence rejects a negative count', () => {
  assert.throws(() => beattySequence(PHI, -1), /non-negative integer/);
});

test('complementarySequences returns matching alpha and beta', () => {
  const { alpha, beta, first, second } = complementarySequences(PHI, 5);
  assert.equal(alpha, PHI);
  assert.ok(approxEqual(beta, PHI + 1));
  assert.deepEqual(first, [1, 3, 4, 6, 8]);
  assert.deepEqual(second, [2, 5, 7, 10, 13]);
});

test('complementary sequences partition the integers up to a limit', () => {
  assert.equal(partitionsUpTo(PHI, 50), true);
  assert.equal(partitionsUpTo(Math.SQRT2, 50), true);
});

test('partitionsUpTo rejects a bad limit', () => {
  assert.throws(() => partitionsUpTo(PHI, 0), /positive integer/);
  assert.throws(() => partitionsUpTo(PHI, 2.5), /positive integer/);
});

test('partition property holds for the golden ratio over a larger range', () => {
  assert.equal(partitionsUpTo(PHI, 1000), true);
});
