import { readInputForDay } from '@aoc/input/fs'
import day1 from '@aoc/solutions/day/1'

export const main = async () => {
  console.log('Reading input for day 1...')
  const input = await readInputForDay(day1.inputPath)

  console.log('running part 1...')
  const result = day1.part1(input)
  console.log('answer:', result)
}

main()
