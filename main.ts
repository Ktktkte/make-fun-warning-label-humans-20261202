// The Most Honest Warning Label for Humans — v2 entry.
// Reads the one-line label from label.txt next to this script and
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(scriptDir, "label.txt"), "utf8");
const label = raw.trim();

// Sealed-gate checks: one plain line, 1-180 chars, at most 25 words.
if (!label || label.length > 180) {
  throw new Error(`label must be 1-180 chars, got ${label.length}`);
}
if (label.includes("\n")) {
  throw new Error("label must be a single line");
}
const words = label.split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`label must be at most 25 words, got ${words.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), label + "\n", "utf8");
console.log(`Wrote ${label.length} chars (${words.length} words) to entry.txt`);
