import { expect, test } from 'bun:test'

import { threeMostCommonIds } from './part-1.ts'

const TEST_INPUT = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
]

test('it finds the 3 most common ids', () =>
  expect(threeMostCommonIds(TEST_INPUT)).toEqual([57, 43, 76]))
