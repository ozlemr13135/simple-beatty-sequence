# simple-beatty-sequence

Generate complementary Beatty sequences that partition the positive integers.

```js
import {
  complementaryIndex,
  beattySequence,
  complementarySequences,
  partitionsUpTo,
} from 'simple-beatty-sequence';

const PHI = 1.618033988749895;

// The complementary index beta satisfies 1/alpha + 1/beta = 1.
const beta = complementaryIndex(PHI); // ~2.618033988749895

// First five terms of each sequence.
beattySequence(PHI, 5); // [1, 3, 4, 6, 8]
beattySequence(beta, 5); // [2, 5, 7, 10, 13]

// Both at once, plus the indices used.
complementarySequences(PHI, 5);
// { alpha: 1.618..., beta: 2.618..., first: [...], second: [...] }

// Verify the two sequences partition [1, 50].
partitionsUpTo(PHI, 50); // true
```

## Why this exists

Beatty's theorem states that for an irrational `alpha > 1`, the sequences
`floor(n * alpha)` and `floor(n * beta)` with `1/alpha + 1/beta = 1` partition
the positive integers with no repeats and no gaps. The complementary index is
easy to derive (`beta = alpha / (alpha - 1)`) but easy to get wrong, and the
partition property only holds for irrational indices. Rational indices produce
sequences that overlap or miss values, so this library rejects them instead of
silently returning a broken result.

The trade-off: indices are validated eagerly and rationals are refused. That
makes the API slightly stricter than a raw `Math.floor` loop, but it means
`partitionsUpTo` can be trusted as a real check rather than a coincidence.

## The awkward edge

Floating-point arithmetic means a value like `Math.SQRT2` is not exactly
irrational; it is the nearest double. The partition property holds for the
mathematical value, and for the double approximation it holds over the ranges
tested here, but very large limits could in principle drift. Keep limits within
what a double can represent exactly for the terms you generate.

## API

- `assertValidIndex(alpha, name = 'index')` — throws if `alpha` is not a finite
  irrational number greater than 1.
- `complementaryIndex(alpha)` — returns `alpha / (alpha - 1)`.
- `beattyTerm(alpha, n)` — returns `floor(n * alpha)` for 1-indexed `n`.
- `beattySequence(alpha, count)` — returns the first `count` terms as an array.
- `complementarySequences(alpha, count)` — returns `{ alpha, beta, first, second }`.
- `partitionsUpTo(alpha, limit)` — returns whether the two complementary
  sequences cover `[1, limit]` exactly once each.
