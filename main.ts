// Entry program: writes the judged JSON-cleanup solution text to
// /output/entry.txt (the harness gate reads that one file).
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON cleanup: first record per id wins, sorted by numeric id.
// Node.js 22, standard library only.
const fs = require("node:fs");

const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass indexed by id: keep only the first record per id.
// Later duplicates are ignored, survivors never mutated, and
// every field, nested included, is preserved. Empty stays empty.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ascending numeric order, never string order. Explicit < and >
// keeps negatives and large safe integers exact, with no
// subtraction to overflow at the safe-integer limits.
const survivors = [...firstById.values()];
survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

// Exactly the resulting JSON array on stdout, no logging.
process.stdout.write(JSON.stringify(survivors));`;

// Create /output when the harness has not; if it is not writable
// (a plain local run), fall back to entry.txt beside the program.
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("entry.txt", entry, "utf8");
}
