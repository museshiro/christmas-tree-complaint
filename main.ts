import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "You cut me down, stuck me in a bucket, hung 40 glass balls, blinking lights and a crooked star on me, forgot my water — and this morning the kids are mad I dropped ONE needle in a present.";

function writeEntry(path) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  try {
    writeEntry("output/entry.txt");
  } catch {
    writeFileSync("entry.txt", line + "\n", "utf8");
  }
}
