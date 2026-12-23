import { integerLines } from '@aoc/input/formatters'
import type { Day, Solution } from '@aoc/types'

import { threeMostCommonIds } from './part-1'

export const part1: Solution = input => {
  const [a, b, c] = threeMostCommonIds(integerLines(input))
  return a * b * c
}
