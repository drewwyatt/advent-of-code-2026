import { integerLines } from '@aoc/input/formatters'
import type { Day, Solution } from '@aoc/types'

import { threeMostCommonIds } from './part-1'

export const part1: Solution = async input => {
  const [a, b, c] = threeMostCommonIds(integerLines(input))
  return a * b * c
}

export const part2: Solution = async _input => -1

const day: Day = {
  part1,
  part2,
  inputPath: new URL('./INPUT', import.meta.url),
}

export default day
