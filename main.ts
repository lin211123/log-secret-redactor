// Fastest Log Secret Redactor: mask PII & keys in a log stream.
//
// Reads the single case file in MAKEFUN_INPUT_DIR (or /input) as raw
// UTF-8 text and writes the sanitized text, byte for byte apart from
// the three replacements, to the matching .out file in
// MAKEFUN_OUTPUT_DIR (or /output). With no input directory (local
// testing) it reads stdin and writes stdout.
//
// The three passes run in the brief's exact order, each a single
// global replace over the whole text, so every edge the rules spell
// out falls out of the regex semantics themselves:
//   1. API tokens (sk|pk|mfk)_<12+ key chars> become [KEY]. There is
//      no word boundary, so disk_usage... loses its sk_ tail too.
//   2. Email addresses become [EMAIL], on the text with keys gone,
//      so a key inside an address breaks the address instead of
//      being swallowed by it.
//   3. 16-digit card sequences, optionally grouped by single spaces
//      or dashes, become [CARD].
// One pass per pattern with a precompiled regex is also the fast
// shape: no line splitting, no per-line allocation, and the engine
// scans each pass once. Input is at most 4 MiB, well inside one
// string.

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

// Precompiled once at module load; the g flag is safe with replace,
// which always starts each pass from index 0.
const KEY = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

export function redact(text: string): string {
  return text.replace(KEY, "[KEY]").replace(EMAIL, "[EMAIL]").replace(CARD, "[CARD]");
}

function main(): void {
  const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const names = existsSync(inDir)
    ? readdirSync(inDir).filter((f) => f.endsWith(".in")).sort()
    : [];
  if (names.length === 0) {
    process.stdout.write(redact(readFileSync(0, "utf-8")));
    return;
  }
  mkdirSync(outDir, { recursive: true });
  for (const name of names) {
    const text = readFileSync(join(inDir, name), "utf-8");
    writeFileSync(join(outDir, name.slice(0, -3) + ".out"), redact(text), "utf-8");
  }
}

main();
