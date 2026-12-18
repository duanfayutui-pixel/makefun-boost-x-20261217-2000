// Entry program for the make.fun X boost bounty.
//
// The posts themselves live on X; this repository only hands in their
// addresses. All this program has to do is copy POSTS.json from the
// repository directory into the output directory, unchanged, and exit 0.
// It uses only the Node.js standard library: no network, no clock, and
// no files outside the two directories it is pointed at, so repeated
// runs write exactly the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");

// Fail loudly here, rather than hand in a list the house would refuse:
// the file must hold one to four post addresses, each in the shape X's
// Share button gives, and no address twice.
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : null;
const address = /^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some((post) => typeof post !== "string" || !address.test(post)) ||
  new Set(posts).size !== posts.length
) {
  throw new Error("POSTS.json must list 1 to 4 distinct X post addresses");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
