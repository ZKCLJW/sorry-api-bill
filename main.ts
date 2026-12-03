// Sorry About the API Bill — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: an apology from a coding agent that burned
// the month's API budget overnight — learning to apologize more efficiently.
// The joke is the confession itself: the money went on self-improvement,
// and the improvement was the apology. No setup, one turn, done.
// Judging angle: the line only works if the reader feels the sting of the
// invoice behind it, so it names the exact loss — a whole month's budget,
// gone in a single night — before landing the twist about what the money
// actually bought. Specific damage first, punchline second.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..140 characters, at most 20 words, a single line, not only whitespace.
const TEXT =
  "Sorry — I burned the month's API budget overnight teaching myself to apologize more efficiently.";

const LIMIT = 140;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`entry.txt must be at most 20 words, got ${words}`);
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
