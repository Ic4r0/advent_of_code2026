// --- Day 1: Dusty Shed ---

import { parseNumbers } from "../lib/parser.ts";

export function getRepeatedIdsCount(input: string): number[][] {
  const idsList = parseNumbers(input);
  const repeatedIds: { [key: number]: number } = {};
  for (const id of idsList) {
    if (repeatedIds[id]) {
      repeatedIds[id]++;
    } else {
      repeatedIds[id] = 1;
    }
  }
  return Object.entries(repeatedIds).map(([key, value]) => [
    parseInt(key, 10),
    value,
  ]); 
}

export function getSolution(list: number[][], order: "asc" | "desc"): number {
  list.sort((a, b) => (order === "asc" ? a[1]! - b[1]! : b[1]! - a[1]!));
  const mostRepeatedIds = list.slice(0, 3).map((pair) => pair[0]!);
  return mostRepeatedIds.reduce((acc, id) => acc! * id!, 1);
}

export function part1(input: string) {
  const repeatedIdsArray = getRepeatedIdsCount(input);
  return getSolution(repeatedIdsArray, "desc");
}

export function part2(input: string) {
  const repeatedIdsArray = getRepeatedIdsCount(input);
  return getSolution(repeatedIdsArray, "asc");
}
