// One Line Only: Your Cat's Honest Review of You — station M4 entry.
// The cat files its review of the human it lives with: the food service is
// punctual, the doors are an ongoing insult, and the warm laptop it sleeps
// on keeps getting typed on. The twist the whole line leans on: the cat
// does not sit on the laptop to spite the human — it sits on it out of
// pity, so the poor creature finally stops working and rests.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY_LINE =
  "Two stars. He feeds me at six, shuts every door like I owe rent, then types all day on my bed. I sit on it so he rests.";

export function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function writeEntry(dir: string = outputDir()): string {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, ENTRY_LINE + "\n", "utf8");
  return file;
}

// Authored gate check: re-read the file that was just written and hold it
// against the competition gate — UTF-8 text of 1 to 120 characters, not
// only white space, exactly one line, and byte-for-byte the review above.
// A cat that cannot count its own characters has no business rating anyone.
export function verifyEntry(file: string): void {
  const raw = readFileSync(file, "utf8");
  const line = raw.replace(/\n$/, "");
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${line.length}`);
  }
  if (line !== ENTRY_LINE) {
    throw new Error("entry on disk does not match the intended review");
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const file = writeEntry();
  verifyEntry(file);
  console.log(`wrote and verified ${ENTRY_LINE.length} chars at ${file}`);
}
