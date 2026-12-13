// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty.
//
// The house reads POSTS.json from the repository root and scores the X posts
// it names, so all this program has to do is copy that file into the grader's
// output directory and exit 0. Nothing it writes is scored.
//
// Verified locally on 2026-12-13: the copy is byte for byte and the exit code is 0.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(source, join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
