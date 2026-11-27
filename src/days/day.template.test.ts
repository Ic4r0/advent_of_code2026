// Template for a day's tests. Copy it to dayNN.test.ts and adapt it.
//
// Run all tests:        npm test
// Run a single day:     npm test -- day01
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./day.template.ts";

// Puzzle examples live in assets/examples/ and are versioned, unlike the real
// inputs. Use this helper for large examples; small ones can simply be inline strings.
const example = (name: string): string =>
  readFileSync(new URL(`../../assets/examples/${name}.txt`, import.meta.url), "utf8");

describe("day template", () => {
  // Inline example. Replace it, and the expected values, with the ones from the puzzle text.
  const input = "abc";

  it("part 1 matches the puzzle example", () => {
    expect(part1(input)).toBe(3);
  });

  it("part 2 matches the puzzle example", () => {
    expect(part2(input)).toBe(3);
  });

  // Example of loading from file instead (assets/examples/day01.txt):
  // const input = example("day01");
  void example;
});
