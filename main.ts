// The Most Honest Warning Label for Humans — make.fun program/v1 entry.
// Reads label.txt next to this script and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Grader runs: node /bot/main.ts (node22, read-only /bot, writable /output, user 65534,
// no network, runs twice byte-identical).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function fail(message) {
  console.error(`invalid label: ${message}`);
  process.exit(1);
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) fail("MAKEFUN_OUTPUT_DIR is not set");

  // Resolve label.txt relative to THIS script file, never process.cwd().
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(scriptDir, "label.txt"), "utf8");

  // The label is one line; trim only the trailing newline, keep the text intact.
  const label = raw.replace(/\r?\n$/, "").trim();
  if (label.length < 1) fail("label is empty or only whitespace");
  if (label.length > 180) fail(`label is ${label.length} chars, max 180`);
  if (/[\r\n]/.test(label)) fail("label must be a single line");
  const words = label.split(/\s+/);
  if (words.length > 25) fail(`label is ${words.length} words, max 25`);

  // Write ONLY to $MAKEFUN_OUTPUT_DIR; never into the script's own dir.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), label + "\n", "utf8");
  console.log(`wrote entry.txt (${label.length} chars, ${words.length} words)`);
}

main();
