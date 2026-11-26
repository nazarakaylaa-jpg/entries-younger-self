// One line back to a younger self — u-boothlord-one-line-to-your-younger-self-22e97f76.
// No input, no network, no clock: this program only leaves one English
// sentence in the output directory the grader provides.

import { writeFileSync, mkdirSync } from "node:fs";
import { join as joinPath } from "node:path";

const message =
  "That cheap guitar in the corner will outlive two marriages and one house fire — learn three chords now, you'll need them later.";

function fail(reason: string): never {
  throw new Error(reason);
}

const chars = Array.from(message).length;
if (chars === 0 || chars > 200) fail(`line must be 1-200 characters, got ${chars}`);
if (message !== message.trim() || message.includes("\n")) {
  fail("line must be one line with no surrounding whitespace");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? fail("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(dir, { recursive: true });
writeFileSync(joinPath(dir, "entry.txt"), message, "utf8");
