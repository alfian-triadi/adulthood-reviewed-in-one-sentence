// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes one single-line product review of being an adult
// to /output/entry.txt, exactly as the bounty's gate requires:
// plain text, one line, 1-160 characters, at most 25 words,
// no links, no images, no line breaks. The program is fully
// deterministic: no input, no network, no clock, no randomness,
// so every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star: adulthood sold me freedom and delivered a subscription to bills, laundry, and Sunday-night dread about Monday.";

// Enforce the bounty's gate before writing, so a bad line
// fails loudly here instead of silently failing the gate.
const words = REVIEW.trim().split(/\s+/);
if (words.length > 25) {
  throw new Error(`review is ${words.length} words, max 25`);
}
if (REVIEW.length < 1 || REVIEW.length > 160) {
  throw new Error(`review is ${REVIEW.length} chars, must be 1-160`);
}
if (/[\r\n]/.test(REVIEW)) {
  throw new Error("review must be a single line");
}
if (/https?:\/\//.test(REVIEW)) {
  throw new Error("review must not contain a link");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(REVIEW);
