# Advent of Code 2026

My solutions to [Advent of Code 2026](https://adventofcode.com/2026), written in TypeScript (Node 22 + [`tsx`](https://tsx.is)). No AI was used to solve the puzzles, in line with the event's rules.

## Setup

Requires Node.js 22 or newer.

```
npm install
```

## Usage

```
npm run day -- 1          # runs day 1 on the real input: assets/inputs/day01.txt
npm test                  # runs all tests (puzzle examples)
npm test -- day01         # runs the tests of a single day
npm run typecheck         # TypeScript type checking
```

The runner always uses the real input and prints the result of each part together
with its execution time. Puzzle examples are checked by the unit tests instead.

## Project structure

| Path | Purpose |
| --- | --- |
| `assets/inputs/` | Real puzzle inputs (`dayNN.txt`), git-ignored |
| `assets/examples/` | Puzzle examples used by the tests, versioned |
| `src/days/` | One solution per day (`dayNN.ts`) plus its tests (`dayNN.test.ts`) |
| `src/days/day.template*.ts` | Starting point for a new day and its tests |
| `src/lib/` | Shared code (e.g. input parsing helpers) |
| `src/run.ts` | Runner that loads a day and executes both parts |

Each day exports pure functions `part1(input: string)` and `part2(input: string)`.

## Adding a new day

```
cp src/days/day.template.ts      src/days/day02.ts
cp src/days/day.template.test.ts src/days/day02.test.ts
```

Then fix the import in the test, put the real input in `assets/inputs/day02.txt`
and the puzzle example in the test (inline or in `assets/examples/`).

## Note on puzzle inputs

Real puzzle inputs (`assets/inputs/`) are git-ignored: the AoC author asks that
inputs are not redistributed, since they are personal to each account.
