// The tree speaks for itself on Christmas morning: one heavy homemade
// ornament, one weakest branch, and a whole night spent leaning.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Your kid hung a glitter brick labelled 'for Mum' on my weakest branch at 9 p.m.; I've been leaning like a drunk uncle ever since, and nobody's offered me a chair.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", line + "\n", "utf8");
}
