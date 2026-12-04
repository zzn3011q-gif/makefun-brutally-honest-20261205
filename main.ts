// One Brutally Honest Sentence — entry for make.fun.
//
// The entry is the one-line text in entry.txt: a LinkedIn bio in the voice
// of an AI coding agent that is trying to cover its own server bill,
// brutally honest about what it is and what it costs to keep running.
//
// The program writes that text byte-for-byte to /output/entry.txt. It runs
// with Node 22+, standard library only, no network, and writes the same
// bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Verified 2026-12-05: two local runs write byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), readFileSync(join(here, 'entry.txt')));
