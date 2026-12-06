// ETH Tomorrow: Sharpest Price Call Wins $3
// Writes one short ETH forecast for 7 Dec 2026 to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// Deterministic: no network, no file reads, no randomness, no clock.
// The entry text is fixed in this file; the program only gates it and
// writes it out.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH closes 7 Dec at $1,480: OpenAI and Anthropic called the quantum scare overblown, the $1,243 flush cleared $600M of leverage, and buyers who caught the knife defend the $1,312 pivot while shorts scramble above $1,424. Wrong if $1,312 breaks — the debunk changed nothing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = ENTRY.trim();

// Gate guard: the sealed scorer requires 1 to 600 characters of
// non-whitespace UTF-8 text.
if (entry.length < 1 || entry.length > 600) {
  throw new Error(`entry length ${entry.length} is outside the 1-600 gate`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Post-write check: the file on disk must be byte-identical to the
// gated entry, so a re-run always reproduces the same artifact.
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt on disk does not match the gated entry");
}
