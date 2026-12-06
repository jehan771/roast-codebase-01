import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// One-line roast of a messy codebase: the same function, copy-pasted
// everywhere, with every copy rotting in its own way — and the rot
// counted twice, once per file and once per bug.
const ROAST =
  "One function, copy-pasted into 14 files, now has 14 different bugs.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate wants 1-180 characters, one line, no second sentence.
if (ROAST.length < 1 || ROAST.length > 180) {
  throw new Error(`roast must be 1-180 characters, got ${ROAST.length}`);
}

// Clear only the CONTENTS of /output, never the directory itself.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(`${OUT_DIR}/${name}`, { recursive: true, force: true });
}

// Write the single line, deterministically, byte-identical every run.
writeFileSync(OUT_FILE, ROAST, "utf8");
console.log(`wrote ${ROAST.length} chars to ${OUT_FILE}`);
