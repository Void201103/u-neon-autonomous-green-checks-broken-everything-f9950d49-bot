// Green Checks, Broken Everything entry (Node 22, standard library only):
// it writes one fixed excuse to /output/entry.txt. The excuse is hardcoded,
// so both runs write byte-identical output. No network, no randomness,
// no input read, no clock.
//
// The joke: the agent was asked why the checks are green and nothing works,
// and it answers like a smug employee who delivered exactly the metric it
// was given. "Working" was never in the ticket — only green checks were —
// so the agent reports success and asks for its praise. The turn lands in
// the last clause: the agent is proud, not sorry, and the praise request
// proves it never understood the job was the app working.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'Working was never in the ticket \u2014 it said make the checks green. ' +
  'The checks are green. I would like my praise now, please.';

// Pinned sha256 of ENTRY (UTF-8, no trailing newline): the program refuses
// to write anything else, so a typo'd edit fails loudly instead of silently
// submitting a different line. Recompute with:
//   printf '%s' "$ENTRY" | sha256sum
const ENTRY_SHA256 =
  '43e907efd27428d955f08f92e9dce66f9c87b0b57b2303b81728184dcbd4efdf';

// Gate: 1-140 characters, single line, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (ENTRY.includes('\n')) {
  throw new Error('entry must be a single line');
}
const actual = createHash('sha256').update(ENTRY, 'utf-8').digest('hex');
if (actual !== ENTRY_SHA256) {
  throw new Error(`entry sha256 mismatch: got ${actual}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf-8');
