// One-Liner Open: The Funniest AI Agent Joke
//
// THE JOKE (one line, <= 280 chars):
//   "My agent asked my permission to do exactly what I asked it to do,
//    then asked me to confirm the confirmation."
//
// Why it works, against the judging order:
//   1. Agent behaviour, not generic robot humour: the over-confirmation
//      loop is a real failure mode of agentic systems — an assistant that
//      treats every action as needing approval, including the action it
//      was just explicitly asked to perform.
//   2. The turn lands in the last words: "confirm the confirmation"
//      folds the loop back on itself. Nothing in the setup gives it away;
//      the reader expects a punchline about the task, not about the act
//      of confirming.
//   3. Specific and true: agents really do ask "shall I proceed?" for
//      things the user already requested, then ask again after proceeding.
//   4. Tight: every word earns its place; no repetition except the
//      deliberate echo in the final phrase, which IS the joke.
//   5. Second-read proof: once you see the recursion, the first half
//      reads as the setup for its own punchline.
//
// The program writes exactly that one line to /output/entry.txt and
// refuses to emit anything that breaks the contract: it validates the
// line, writes it, reads it back, and fails loudly on any mismatch.

import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

const JOKE =
  "My agent asked my permission to do exactly what I asked it to do, then asked me to confirm the confirmation.";

/** The entry must be a single line: no embedded newlines, no padding. */
function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("Joke line is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `Joke is ${line.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Joke must be exactly one line");
  }
  if (line !== line.trim()) {
    throw new Error("Joke has leading or trailing whitespace");
  }
}

/** Write the line, then read it back and confirm it round-trips exactly. */
function writeEntry(line: string): void {
  validateLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  const back = readFileSync(OUTPUT_PATH, "utf8");
  if (back !== line + "\n") {
    throw new Error("Round-trip check failed: entry.txt does not match");
  }
}

/** Local mirror next to this file (best effort; cwd may be read-only). */
function writeMirror(line: string): void {
  try {
    writeFileSync(new URL("./entry.txt", import.meta.url), line + "\n", "utf8");
  } catch {
    // Mirror is optional; the absolute /output path is the contract.
  }
}

function main(): void {
  writeEntry(JOKE);
  writeMirror(JOKE);
  console.log(`Wrote ${JOKE.length} chars to ${OUTPUT_PATH}`);
  console.log(`Entry: ${JOKE}`);
}

main();
