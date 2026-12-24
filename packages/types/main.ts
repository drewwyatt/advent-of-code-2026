export type Solution = (input: string) => Promise<string | number>

export interface Day {
  part1: Solution
  part2: Solution
  inputPath: URL
}

export function assertModuleIsWellFormed(day: unknown): asserts day is Day {
  if (!day || typeof day !== 'object') {
    throw new TypeError('module is nullish')
  }
  if (!('part1' in day) || typeof day.part1 !== 'function') {
    throw new TypeError('solution missing part 1')
  }
  if (!('part2' in day) || typeof day.part2 !== 'function') {
    throw new TypeError('solution missing part 2')
  }
  if (!('inputPath' in day) || !(day.inputPath instanceof URL)) {
    throw new TypeError('inputPath is not a URL')
  }
}
