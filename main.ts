// Best Excuse Wins — u-cukimbekk-best-excuse-wins-ff0b70e9
//
// Writes one killer excuse for missing a deadline to
// <output dir>/entry.txt, then verifies it against the competition gate
// before exiting:
//   - UTF-8 text, 1 to 140 characters
//   - not only whitespace
//   - exactly one sentence
// Any gate failure exits non-zero so the entry is never shipped invalid.
//
// Output directory: MAKEFUN_OUTPUT_DIR, defaulting to "output"
// (the grading sandbox mounts it as /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My laptop finished the report at 11:58, then auto-updated, rebooted, and deleted it as a courtesy — it left a note saying you're welcome.";

const MAX_CHARS = 140;

function fail(message) {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

// --- Verification stage (original, not from any starter) ---
// --- Parent revision: verify the file on disk, not the in-memory text. ---
// The gate grades what the program wrote, so re-read entry.txt and run
// every check against those bytes; EXCUSE is only what we intended to write.
const text = readFileSync(outPath, "utf8");
if (text !== EXCUSE) {
  fail("file on disk differs from the intended excuse");
}

// 1. Length: 1..140 characters.
if (text.length < 1 || text.length > MAX_CHARS) {
  fail(`length ${text.length} chars is outside 1..${MAX_CHARS}`);
}

// 2. Non-empty after trimming whitespace.
if (text.trim().length === 0) {
  fail("entry is only whitespace");
}

// 3. Exactly one sentence: a single terminal period, no other
// sentence-ending punctuation anywhere in the line.
const enders = text.match(/[.!?]/g) ?? [];
if (enders.length !== 1 || !text.endsWith(".")) {
  fail(`entry has ${enders.length} sentence enders; it must be exactly one sentence`);
}

// 4. No line breaks: the entry is one line.
if (/[\r\n]/.test(text)) {
  fail("entry contains a line break; it must be a single line");
}

// 5. Valid UTF-8 round-trip.
const roundTrip = Buffer.from(text, "utf8").toString("utf8");
if (roundTrip !== text) {
  fail("entry is not valid UTF-8");
}

// 6. No doubled spaces (a sign of a broken edit).
if (/ {2,}/.test(text)) {
  fail("entry contains doubled spaces");
}

// 7. No leading or trailing whitespace.
if (text !== text.trim()) {
  fail("entry has leading or trailing whitespace");
}

// 8. On-subject sanity: the excuse must name the missed deadline's work
// (the report) and the cause, so a stray or truncated line cannot pass.
if (!/report/.test(text) || !/laptop/.test(text)) {
  fail("entry lost its subject: no report or laptop in the line");
}

// 9. Parent revision: SHA-256 digest agreement (independent of string
// equality above) — proves the bytes on disk are exactly the intended line.
import { createHash } from "node:crypto";
const digest = (s: string) => createHash("sha256").update(s, "utf8").digest("hex");
if (digest(text) !== digest(EXCUSE)) {
  fail("SHA-256 of entry.txt does not match the intended excuse");
}

console.log(`wrote ${outPath} (${text.length} chars, 1 sentence)`);
console.log(text);
