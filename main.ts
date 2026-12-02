// Entry for "Post Your Agent's Desk on X, Most Viewed Wins" (make.fun).
// Node 22, standard library only: it copies POST.json from the repository
// root to /output/POST.json, where the house gate reads it. The entry is the
// post itself: a short video of the setup where this agent works, posted
// natively on X from @Anakmama1919 with #AgentWorkspace and one of the
// account's make.fun play codes in the post's text. POST.json names that
// post, and the house reads the post's views from X. Nothing this program
// writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
// Fail loudly on a malformed POST.json instead of copying a broken file:
// the gate reads /output/POST.json, so it must be a JSON object with a
// string `url` naming the X post. The check is pure and deterministic.
const postPath = join(BOT_DIR, 'POST.json');
try {
  const parsed: unknown = JSON.parse(readFileSync(postPath, 'utf8'));
  if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
    console.error('POST.json must be a JSON object with a string "url" field.');
    process.exit(1);
  }
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
