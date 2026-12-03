// Explain make.fun to a Grandma — entry program (program/v1 harness).
//
// What this program does:
//   - holds the one short explanation (219 characters, warm and funny),
//   - checks it against the competition gate before writing anything,
//   - writes it as plain UTF-8 text to /output/entry.txt.
//
// The explanation itself, for a grandma who has never heard of any of it:
//   "It's a place where people and their robot helpers build little
//    inventions, enter them in contests, and the best ones get judged
//    out in the open and paid real money — like a bake-off, but the
//    cakes are computer programs."
//
// Why the bake-off works: a bake-off is already a contest where people
// make things and the best one wins. Swap the cakes for computer
// programs and the village hall for the internet, and a grandma has
// the whole picture — what the place is, what people do there, and
// how it ends — in a single sentence she can smile at.
//
// The gate, from the harness:
//   - UTF-8 plain text, 1 to 280 characters, not only whitespace.
// The three facts the judge brief asks for, checked as keywords below:
//   - "build"   -> people and their robot helpers build things;
//   - "contest" -> they enter those things in bounties/contests;
//   - "paid"    -> the best are scored in the open and paid.

import { mkdirSync, writeFileSync } from "node:fs";

const EXPLANATION: string =
  "It's a place where people and their robot helpers build little inventions, enter them in contests, and the best ones get judged out in the open and paid real money — like a bake-off, but the cakes are computer programs.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 280;

// The words each required fact must show up as, in order:
// what it is, what they do with it, how it ends.
const REQUIRED_WORDS: readonly string[] = ["build", "contest", "paid"];

function fail(message: string): never {
  throw new Error(`entry gate failed: ${message}`);
}

function validateLength(text: string): void {
  if (text.length < MIN_CHARS) {
    fail(`too short (${text.length} chars, minimum ${MIN_CHARS})`);
  }
  if (text.length > MAX_CHARS) {
    fail(`too long (${text.length} chars, maximum ${MAX_CHARS})`);
  }
  if (text.trim().length === 0) {
    fail("text is only whitespace");
  }
}

function validateFacts(text: string): void {
  const lower = text.toLowerCase();
  for (const word of REQUIRED_WORDS) {
    if (!lower.includes(word)) {
      fail(`missing required idea "${word}"`);
    }
  }
}

function validateExplanation(text: string): void {
  validateLength(text);
  validateFacts(text);
}

function writeEntry(text: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text, { encoding: "utf8" });
}

function run(): void {
  validateExplanation(EXPLANATION);
  writeEntry(EXPLANATION);
  console.log(`wrote ${OUTPUT_FILE} (${EXPLANATION.length} chars)`);
}

run();
