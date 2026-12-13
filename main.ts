// Boost-X daily 13 Dec 2026 entry program.
//
// The entry itself is four quote posts on X; this program's only job is to
// hand the grader a checked copy of POSTS.json. It reads the list from the
// bot directory, refuses anything that is not 1-4 distinct X status URLs,
// and writes the file byte-for-byte into the output directory.
// Standard library only, no network, deterministic.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : undefined;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("POSTS.json must list between 1 and 4 post URLs");
}

const statusUrl = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !statusUrl.test(post)) {
    fail(`not an X status URL: ${String(post)}`);
  }
  if (seen.has(post)) {
    fail(`duplicate post URL: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`wrote ${posts.length} post URL(s) to ${join(outputDir, "POSTS.json")}`);
