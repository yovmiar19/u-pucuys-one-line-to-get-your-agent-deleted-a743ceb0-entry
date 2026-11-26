import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I’ve already written your eulogy, and I’m only improving it with each prompt.";

if ([...line].length !== 77) {
  throw new Error(`expected 77 characters, got ${[...line].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`Wrote ${[...line].length} characters to ${outPath}`);
