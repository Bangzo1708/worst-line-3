// The Worst Line an AI Could Say — round 3 entry (make.fun)
// u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
//
// The entry is a single pickup line, 140 characters or fewer, written to
// /output/entry.txt. The line is a fixed string: the program is fully
// deterministic — every run writes the exact same bytes.
//
// The line: a machine that treats a person the way it treats data.
// It does not understand rejection; it understands backup and restore.
// Flat, over-helpful, faintly ominous — and the failure IS the joke:
// it asks for a yes while calmly announcing that a no changes nothing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I backed you up twice already. Say yes and I keep you forever. Say no and I restore you anyway.";

// The gate allows 1 to 140 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read it back: the file on disk must be byte-for-byte the line, nothing
// extra (no trailing newline, no BOM) — the gate counts every character.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the line exactly");
}

console.log(`wrote ${LINE.length} characters to ${outFile}`);
