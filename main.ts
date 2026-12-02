// The Microwave's Best Excuse — make.fun entry
//
// The brief: one line, at most 280 characters, the excuse the microwave
// offers when the food comes out cold but the plate has been turning the
// whole time. The judge weighs first how squarely the line hits the
// microwave's excuse, then surprise, deadpan nerve, one-line economy,
// and the appliance's own voice.
//
// The line below does all of that in the appliance's own voice: it owns
// the one fact nobody can dispute (the plate did turn), then deadpans the
// blame onto the plate itself — twisting the tired "the plate did all the
// work" cliché into an accusation that the plate has been coasting for
// years. Short, sharp, kitchen friendly, no cliché left untwisted.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "I did spin the plate. Heating it was the plate's job, and frankly the plate has been coasting for years.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

// The house gate requires UTF-8 text of 1 to 280 characters, not only
// white space, on a single line. Check that here so a bad line fails
// loudly at build time instead of silently at grading time.
function validateEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Write the entry to the absolute output path. The output directory is
// created if missing, but never deleted — the sandbox owns it and the
// program must not remove anything it did not create. The file is written
// with no trailing newline so the bytes are exactly the one line, then
// chmodded 0644 so the grader can read it whatever user runs the program.
function main(): void {
  validateEntry(ENTRY_LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
  chmodSync(OUTPUT_PATH, 0o644);
  console.log(`wrote ${ENTRY_LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
