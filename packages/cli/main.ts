import { parseArgs } from 'node:util'

import { readInputForDay } from '@aoc/input/fs'
import { assertModuleIsWellFormed } from '@aoc/types'
import { intro, outro, taskLog } from '@clack/prompts'

intro('Advent of Code 2026')

const { values, positionals } = parseArgs({
  args: Bun.argv.slice(2),
  allowPositionals: true,
  options: {
    day: { type: 'string', short: 'd' },
    part: { type: 'string', short: 'p' },
  },
})

const day = values.day ?? positionals[0]
const part = values.part
const answers: string[] = []

const log = taskLog({ title: `Solving day ${day}`, retainLog: true })

log.message('Reading module...')
const { default: solution } = await import(`@aoc/solutions/day/${day}`)

assertModuleIsWellFormed(solution)

log.message('Parsing input...')
const input = await readInputForDay(solution.inputPath)

if (part === '1' || !part) {
  log.message('Running part 1...')
  answers.push(`part 1: ${await solution.part1(input)}`)
}

if (part === '2' || !part) {
  log.message('Running part 2...')
  answers.push(`part 2: ${await solution.part2(input)}`)
}

log.success('Done')
outro(answers.join('\n'))
