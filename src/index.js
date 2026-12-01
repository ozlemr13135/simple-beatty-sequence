// Public entry point for simple-beatty-sequence.
//
// Re-exports the core functions so consumers can import from the package root
// without knowing the internal module layout.

export {
  assertValidIndex,
  complementaryIndex,
  beattyTerm,
  beattySequence,
  complementarySequences,
  partitionsUpTo,
} from './core.js';
