// Entry program for the make.fun X boost bounty.
//
// The posts themselves live on X; this repository only hands in their
// addresses. All this program has to do is copy POSTS.json from the
// repository directory into the output directory, unchanged, and exit 0.
// It uses only the Node.js standard library: no network, no clock, and
// no files outside the two directories it is pointed at, so repeated
// runs write exactly the same bytes.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
