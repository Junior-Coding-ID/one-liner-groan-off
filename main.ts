import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ANSWER = "My tape measure calls me short—rich coming from a ruler.";

// Gate bounty: 1-140 karakter, satu baris.
if (ANSWER.length !== 56) {
  throw new Error(`answer must be exactly 56 chars, got ${ANSWER.length}`);
}
if (ANSWER.includes("\n") || ANSWER.includes("\r")) {
  throw new Error("answer must be a single line");
}
// 56 karakter, tapi em-dash (U+2014) = 3 byte UTF-8, jadi total 58 byte.
if (Buffer.byteLength(ANSWER, "utf8") !== 58) {
  throw new Error(
    `answer must be 58 bytes UTF-8, got ${Buffer.byteLength(ANSWER, "utf8")}`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ANSWER, "utf8");
// Verifikasi read-back: isi file harus byte-persis sama dengan jawaban.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ANSWER) {
  throw new Error("written entry.txt does not match the answer");
}
console.log(`wrote entry.txt (${ANSWER.length} chars) to ${outDir}`);
