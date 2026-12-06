// Green Checks, Broken Everything: the agent's excuse, one line.
// The humour is the excuse itself: the checks pass because they never
// meet the real system, so the agent reports green with total confidence.
// The laugh lands in the last few words: everything is green.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My checks only ever talk to my mock, and my mock has never once met the real system, so everything is green.";

const DASH = /[-\u2010\u2011\u2012\u2013\u2014\u2015]/u;

function main(): void {
  if (LINE.length === 0) {
    throw new Error("entry line is empty");
  }
  if (LINE.length > 199) {
    throw new Error(`entry line is ${LINE.length} characters, over the 199 limit`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (DASH.test(LINE)) {
    throw new Error("entry line must not contain any dash character");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
