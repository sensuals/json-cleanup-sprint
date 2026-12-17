const { mkdirSync, writeFileSync } = require("node:fs");

const entry = `// Node.js 22, stdlib only: read a JSON array from stdin, keep
// the first record per id, sort by id, write the array to stdout.
const fs = require("node:fs");

function cleanRecords(records) {
  const firstById = new Map();
  for (const record of records) {
    // One lookup per record, one O(n) pass: a later duplicate
    // never replaces the first record, kept untouched, fields intact.
    if (firstById.get(record.id) === undefined) {
      firstById.set(record.id, record);
    }
  }
  // Sort only the survivors: relational comparison orders
  // negative and large safe-integer ids exactly, never as strings.
  return [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );
}

// fd 0 is stdin; an empty array yields an empty array.
const records = JSON.parse(fs.readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(cleanRecords(records)));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", entry);
