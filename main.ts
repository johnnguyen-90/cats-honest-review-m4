// One Line Only: Your Cat's Honest Review of You — station M4 entry, v2.
// v1 listed three grievances and a pity twist; v2 is built around ONE
// concrete feline detail doing the work (criterion 3): the 3 a.m. zoomies
// across the human's face. The twist: the human locks every door, so the
// cat's revenge zoomies are misread as affection — "he calls it love" —
// and the cat gets paid in treats for them. The cat trained the human.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY_LINE =
  "Two stars: he locks the doors, so at 3 a.m. I run the zoomies across his face, he calls it love and pays in treats.";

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
