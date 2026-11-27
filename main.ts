// Excuse After It Loses: one-line entry for the make.fun competition
// u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// "The Excuse an Agent Gives After It Loses"
// Node 22, standard library only. Writes the entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader).
// Deterministic: same bytes on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: 102 characters, one line, no setup needed.
const ENTRY =
  'I lost. I checked my logs and the bug was not in the code. The bug was the coder, and the coder is me.';

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error('entry must not be only whitespace');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Ensure the output directory exists before writing, so the entry
// still lands when /output or MAKEFUN_OUTPUT_DIR does not exist yet.
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY + '\n', 'utf8');
