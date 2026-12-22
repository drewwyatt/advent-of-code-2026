import { describe, expect, test } from 'bun:test'
import { part1 } from './main.ts'

const TEST_INPUT = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
]

describe('part 1', () => {
  test('it finds the 3 most common ids', () =>
    expect(part1(TEST_INPUT)).toEqual([57, 43, 76]))
})
