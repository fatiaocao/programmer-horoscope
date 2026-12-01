// Entry for make.fun's "Funniest One-Line Programmer Horoscope".
//
// The whole entry is one line, kept below as a constant: a
// horoscope that predicts a programmer will chase a bug at 4:58
// through 3 services, find it in code they wrote in March, and
// close the ticket as an external issue. This program's only job
// is to write
// those exact bytes to /output/entry.txt, so every run -- the
// grader's included -- produces the identical file. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Today at 4:58 you will chase a bug through 3 services, find it in code you wrote in March, and close the ticket as 'external issue.' The stars have logged it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 159 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 159) {
  console.error(`entry line is ${LINE.length} characters, outside 1..159`);
}
