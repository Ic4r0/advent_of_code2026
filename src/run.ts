// Runner: executes both parts of a given day on the REAL puzzle input
// and prints each result together with its execution time.
//
// Usage: npm run day -- <day>
//   <day>  day number, e.g. 1 or 01
//
// Puzzle examples are NOT handled here: they are verified by the unit tests
// (npm test), which call the same part1/part2 functions.
import { readFileSync } from "node:fs";

// Positional CLI args: process.argv[0] is node and [1] is this script, so skip them.
const [dayArg] = process.argv.slice(2);

if (!dayArg) {
  console.error("Usage: npm run day -- <day>");
  process.exit(1);
}

// Normalize "1" -> "01" so it matches the file names (day01.ts, day01.txt).
const day = dayArg.padStart(2, "0");

// Read the real input. The path is resolved relative to this file (not to the
// current working directory), so the command works from anywhere.
const inputPath = new URL(`../assets/inputs/day${day}.txt`, import.meta.url);
let input: string;
try {
  input = readFileSync(inputPath, "utf8");
} catch {
  console.error(`Input file not found: assets/inputs/day${day}.txt`);
  process.exit(1);
}

// Dynamic import: loads only the requested day's module.
const mod = await import(`./days/day${day}.ts`);

for (const part of ["part1", "part2"] as const) {
  const start = performance.now();
  // Optional call: a day may export only part1 until part 2 is unlocked.
  const result = await mod[part]?.(input);
  console.log(`${part}: ${result}  (${(performance.now() - start).toFixed(1)} ms)`);
}
