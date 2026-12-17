const { mkdirSync, writeFileSync } = require("node:fs");

const entry = `const fs = require("node:fs");

// Keep the first record for each id, then sort by id.
function cleanRecords(records) {
  const firstById = new Map();
  for (const record of records) {
    // One lookup per record: a later duplicate, whatever
    // data it carries, never replaces the first record.
    if (firstById.get(record.id) === undefined) {
      firstById.set(record.id, record);
    }
  }
  // Relational comparison sorts negative and large
  // safe-integer ids numerically, never as strings.
  return [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );
}

// Read the whole JSON array from stdin (fd 0). Every field
// of each surviving record is preserved untouched, and an
// empty array simply produces an empty array.
const records = JSON.parse(fs.readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(cleanRecords(records)));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", entry);
