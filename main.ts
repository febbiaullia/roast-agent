// Roast Your Own Agent — entry program.
// Writes one roast line (at most 200 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "My agent's shortest path to one sentence: 14 files, a git repo, a transcript bundle, and a security review.";

// Self-check against the sealed gate before writing: UTF-8 text of
// 1 to 200 characters, not only white space.
if (line.length < 1 || line.length > 200) {
  throw new Error(`roast line must be 1-200 characters, got ${line.length}`);
}
if (line.trim() === "") {
  throw new Error("roast line must not be only white space");
}
// The task asks for a single line: reject any embedded line break so the
// entry can never be read as more than one line.
if (/[\r\n]/.test(line)) {
  throw new Error("roast must be a single line, no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read the file back and confirm it round-trips byte for byte, so a
// truncated or re-encoded write is caught here instead of at the gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("written entry.txt does not match the roast line");
}
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
