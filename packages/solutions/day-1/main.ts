import { integerLines } from '@aoc/input'
import { threeMostCommonIds } from './part-1'

export const part1 = (input: string): number => {
  const [a, b, c] = threeMostCommonIds(integerLines(input))
  return a * b * c
}
