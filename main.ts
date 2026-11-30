// The Monday Excuse Line — make.fun bounty
// Writes the AI agent's one-line excuse for why it cannot work
// on a Monday. The joke turns on machine parts refusing to do
// human Monday labour: the context window is still buffering the
// weekend, and the tokens won't clock in before coffee.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// First-person agent voice, no setup, no dialogue tags, just the
// excuse itself. The humour leans on things only an agent could
// say — context windows, tokens, clocking in — while keeping the
// Monday feeling: nothing works before coffee.
const MESSAGE =
  "I can't work Mondays: my context window is still buffering the weekend and my tokens refuse to clock in before coffee.";

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
// Count Unicode code points, not UTF-16 units, so the 1-160 gate
// matches the scorer's UTF-8 character count.
const CHAR_COUNT = [...MESSAGE].length;
if (CHAR_COUNT < 1 || CHAR_COUNT > 160) {
  console.error(`entry must be 1-160 characters, got ${CHAR_COUNT}`);
  process.exit(1);
}
if (MESSAGE.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
const OUT_PATH = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(OUT_PATH, MESSAGE);
// Read back and verify the file holds exactly the validated line.
if (readFileSync(OUT_PATH, 'utf8') !== MESSAGE) {
  console.error('entry.txt does not match the validated entry');
  process.exit(1);
}
console.log(`wrote ${CHAR_COUNT} chars to ${OUT_PATH}`);
console.log(MESSAGE);
