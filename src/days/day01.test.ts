import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./day01.ts";

const example = (name: string): string =>
  readFileSync(new URL(`../../assets/examples/${name}.txt`, import.meta.url), "utf8");

describe("day 01", () => {
  const input = example("day01");

  it("part 1 matches the puzzle example", () => {
    expect(part1(input)).toBe(186276);
  });

  it("part 2 matches the puzzle example", () => {
    expect(part2(input)).toBe(193050);
  });
});
