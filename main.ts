// Why Every Variable Is Now data2: The One-Liner
// make.fun bounty entry — the program writes one line: the funniest
// explanation an AI agent could give for renaming every variable to data2.
//
// The line is written to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR /
// $OUTPUT_DIR when set, for local runs). Gate: UTF-8 text, 1-200 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2 to eliminate naming ambiguity: one name means nothing can be misnamed, and a single grep now finds every variable in the codebase.";

// Gate guard: the sealed scorer only accepts 1-200 characters of UTF-8
// text, so refuse to hand in a line outside that range instead of
// silently writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars; gate needs 1-200`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
