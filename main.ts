// Nine seconds before the deadline — entry program (Node 22, standard
// library only).
//
// The entry itself is a post on X, not this program: a 10-second vertical
// video about the final seconds before a $100 make.fun contest closes —
// a countdown from 9 to 0 as entries land, the scoreboard settling, the
// moment it locks — ending on make.fun's referral end card from the press
// pack, carrying the entrant's referral code. The video was posted
// natively on X from a public account, its text carrying make.fun,
// @makefunai and the entrant's play code, and POST.json at this
// repository's root names that post's address.
//
// All this program has to do is copy POST.json from the repository into
// /output, where the house reads it and writes its own reading of the
// post's counts next to it. Nothing this program writes about the post
// is scored: the house reads the post itself from X.
//
// Local check (outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(BOT_DIR, "POST.json");
const target = join(OUTPUT_DIR, "POST.json");

if (!existsSync(source)) {
  console.error(`POST.json not found in ${BOT_DIR}`);
  process.exit(1);
}

let post: unknown;
let raw: Buffer;
try {
  raw = readFileSync(source);
  post = JSON.parse(raw.toString("utf8"));
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

// The gate refuses a POST.json over 16384 bytes, so fail loudly here too.
if (raw.length > 16384) {
  console.error(`POST.json is ${raw.length} bytes, over the 16384 byte cap`);
  process.exit(1);
}

if (
  typeof post !== "object" ||
  post === null ||
  typeof (post as { url?: unknown }).url !== "string" ||
  (post as { url: string }).url.length === 0
) {
  console.error('POST.json must be a JSON object with a non-empty string "url"');
  process.exit(1);
}

// The url must be an X post address (x.com or twitter.com, any subdomain):
// anything else is refused by the gate, so fail loudly here instead.
const url = (post as { url: string }).url;
let host = "";
try {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:") throw new Error("not https");
  host = parsed.hostname;
} catch {
  console.error(`POST.json url is not a valid https URL: ${url}`);
  process.exit(1);
}
if (!host.endsWith("x.com") && !host.endsWith("twitter.com")) {
  console.error(`POST.json url is not an X post address: ${url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`Could not copy POST.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Read the copy back: the grader runs this program twice and requires both
// runs to write the same bytes, so confirm the copy is complete and exact.
if (!readFileSync(target).equals(readFileSync(source))) {
  console.error(`Copied POST.json in ${OUTPUT_DIR} does not match the source`);
  process.exit(1);
}

console.log(`POST.json copied to ${target}`);
