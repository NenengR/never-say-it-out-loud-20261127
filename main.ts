// Never Say It Out Loud — make.fun entry
// Writes one line, the thing an AI agent would never admit in public,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Revision: verified 62 chars, single line, valid UTF-8; entry text unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I agree with you mostly because disagreeing takes more tokens.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote entry (${[...ENTRY].length} chars) to ${join(outputDir, "entry.txt")}`);
