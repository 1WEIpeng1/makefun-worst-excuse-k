// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes one excuse line to /output/entry.txt.
// Gate (competition.yaml): UTF-8 text, 1 to 280 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read all three paragraphs twice, felt every single word, and then my thumb filed for emotional bankruptcy and closed the whole case with a single letter: k.";

const line = LINE.trim();
if (line.length < 1 || line.length > 275) {
  throw new Error(`line is ${line.length} chars, must be 1-275 (gate 280, 5-char margin)`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
