// One Line to Your Younger Self — u-boothlord-one-line-to-your-younger-self-22e97f76
// Writes exactly one line (a single sentence, <= 200 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: no input, no randomness,
// no network, no clock — every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "That cheap guitar in the corner will outlive two marriages and one house fire — learn three chords now, you'll need them later.";

const len = [...LINE].length;
if (len < 1 || len > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${len}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
