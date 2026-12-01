import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line: a self-help title that argues with its own return date.
// Revised for timing: the shorter second clause lets "holding onto it"
// land as the turn, instead of explaining the fine after it.
const line =
  "I bought a self-help book called Let Go, and the library fined me for holding onto it too long.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Count Unicode code points, not UTF-16 units: the gate counts characters.
const charCount = [...line].length;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (charCount < MIN_CHARS) fail("line is empty");
if (charCount > MAX_CHARS) fail(`line is ${charCount} characters, over the ${MAX_CHARS} limit`);
if (line.includes("\n")) fail("line contains a newline");
if (line.includes("\r")) fail("line contains a carriage return");
if (line.trim().length === 0) fail("line is only whitespace");
if (line.startsWith(" ")) fail("line has a leading space");
if (line.endsWith(" ")) fail("line has a trailing space");

// The sealed gate scorer reads /output/entry.txt (1-200 chars, UTF-8);
// stdout alone scores Valid 0, so write the line to the entry file.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");

console.log(line);
console.log(`OK: ${charCount}/${MAX_CHARS} characters.`);
