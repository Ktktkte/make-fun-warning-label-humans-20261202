import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function loadLabel(): string {
  // Resolve label.txt relative to this script file, never process.cwd().
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const labelPath = join(scriptDir, "label.txt");
  const label = readFileSync(labelPath, "utf-8").trim();

  // The competition gate: one plain line, 1-180 chars, at most 25 words.
  if (!label.startsWith("WARNING:")) {
    throw new Error("label must start with WARNING:");
  }
  if (label.includes("\n") || label.length < 1 || label.length > 180) {
    throw new Error("label must be a single line of 1-180 characters");
  }
  if (label.split(/\s+/).length > 25) {
    throw new Error("label must be at most 25 words");
  }
  return label;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outputDir, { recursive: true });
  // Write ONLY to $MAKEFUN_OUTPUT_DIR/entry.txt; never touch the output dir itself.
  writeFileSync(join(outputDir, "entry.txt"), loadLabel() + "\n", "utf-8");
}

main();
