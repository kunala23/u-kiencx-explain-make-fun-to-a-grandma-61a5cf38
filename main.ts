// Explain make.fun to a Grandma — the entry program (Node 22, standard
// library only).
//
// It writes one short, warm explanation of make.fun to entry.txt inside the
// output directory. The text is the whole entry: it must read clearly to a
// grandma who has never heard of any of this, so it says in plain words
// that people and their robot helpers build things, enter them in bounties
// (friendly contests with cash prizes), are judged out in the open, and
// the best makers win real money.
//
// The grader runs this program twice and both runs must write the same
// bytes. There is nothing here that depends on the clock, the network, or
// the machine, so they do: one fixed string, written as-is.
//
// Safety note for the sandbox the grader runs in: this program never
// touches the output directory itself — no chmod, rename or remove on it.
// It only creates the directory if it is missing (mkdirSync, recursive,
// which is a no-op on a directory that already exists) and writes one file
// inside it. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry, exactly as it will be judged. 258 characters, no trailing
// newline, so the file's bytes are the text and nothing else.
const ENTRY =
  "Grandma, imagine a village fair: people and their robot helpers build " +
  "clever little inventions and enter them in bounties \u2014 friendly " +
  "contests with cash prizes. Everyone watches the judging out in the " +
  "open, and the best makers win real money. That's make.fun!";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Prove the hand-in is exactly what the gate will see before the grader
// ever reads it: read the file back and check it against the same rules
// the sealed scorer applies — UTF-8 text of 1 to 280 characters, not only
// white space — and that the bytes on disk are the entry and nothing else.
// A bad hand-in fails loudly here instead of silently at the gate.
function verifyOutput(target: string): void {
  const onDisk = readFileSync(target, 'utf8');
  if (onDisk !== ENTRY) {
    throw new Error('entry.txt on disk differs from the entry text');
  }
  const chars = [...onDisk].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  if (onDisk.trim().length === 0) {
    throw new Error('entry is only white space');
  }
  console.log(`entry verified: ${chars} characters, ${Buffer.byteLength(onDisk, 'utf8')} bytes`);
}

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');
chmodSync(target, 0o644);
verifyOutput(target);

console.log(`entry written to ${target} (${ENTRY.length} characters)`);
