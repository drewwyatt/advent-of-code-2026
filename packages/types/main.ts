export type Solution = (input: string) => string | number

export interface Day {
  part1: Solution
  part2: Solution
  inputPath: URL
}
