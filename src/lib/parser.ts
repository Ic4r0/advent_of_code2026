// Parser functions for handling different input formats

export function parseText(input: string, delimiter: string = "\n"): string[] {
  // Split the input string into an array of strings based on the specified delimiter
  return input.split(delimiter);
}

export function parseNumbers(
  input: string,
  delimiter: string = "\n",
): number[] {
  // Split the input string into an array of numbers based on the specified delimiter
  return input.split(delimiter).map((line) => parseInt(line, 10));
}
