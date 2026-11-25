// The One-Liner Groan-Off — entry program.
// Writes one original one-line dad joke to <output>/entry.txt,
// where <output> is MAKEFUN_OUTPUT or "/output" by default.
// Node-only: no dependencies, no network, deterministic output.

import * as fs from "node:fs";
import * as path from "node:path";

// The final answer: exactly one line, 58 characters, plain ASCII.
const ANSWER = "My calendar and I broke up. It kept bringing up old dates.";

// Gate constants: the bounty gate requires 1-140 characters.
const EXPECTED_LENGTH = 58;
const MAX_LENGTH = 140;

// Checks every gate rule and throws with a clear message on failure.
function validateAnswer(text: string): void {
  if (text.length !== EXPECTED_LENGTH) {
    throw new Error(
      `answer must be exactly ${EXPECTED_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text.length < 1 || text.length > MAX_LENGTH) {
    throw new Error(`answer must be 1-${MAX_LENGTH} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("answer must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("answer must be exactly one line");
  }
  if (text !== text.trim()) {
    throw new Error("answer must not have leading or trailing spaces");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("answer must be ASCII only");
    }
  }
}

// Resolves the output directory from the environment, defaulting to /output.
function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT ?? "/output";
  if (dir.trim().length === 0) {
    throw new Error("MAKEFUN_OUTPUT must not be empty");
  }
  return dir;
}

// Writes the answer byte-for-byte, then reads it back and compares.
function main(): void {
  validateAnswer(ANSWER);
  const outDir = resolveOutputDir();
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  const expected = Buffer.from(ANSWER, "utf8");
  fs.writeFileSync(outFile, expected);
  const actual = fs.readFileSync(outFile);
  if (!actual.equals(expected)) {
    throw new Error("verify-after-write failed: entry.txt bytes differ from answer");
  }
}

main();
