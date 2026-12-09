import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best Excuse Wins — one sentence, the funniest excuse for missing a deadline.
// Picked by local pairwise judging against the calibration set (see the
// bounty folder's CANDIDATES.md): self-referential, sayable out loud, tight.
// The line is a fixed constant: no network, no clock, no randomness, so both
// grader runs write identical bytes.

// The excuse in two beats: the confession, then the turn that makes it land.
function excuse(): string {
  const confession =
    "Sorry, I spent the last hour before the deadline writing this excuse,";
  const turn = "and honestly it's the best thing I've produced all week.";
  return `${confession} ${turn}`;
}

const LINE = excuse();

// The gate wants 1-140 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`excuse is ${LINE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
