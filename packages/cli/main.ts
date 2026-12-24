import { parseArgs, styleText } from 'node:util'

import { readInputForDay } from '@aoc/input/fs'
import { assertModuleIsWellFormed } from '@aoc/types'
import { cancel, intro, note, outro, taskLog } from '@clack/prompts'

const { values, positionals } = parseArgs({
  args: Bun.argv.slice(2),
  allowPositionals: true,
  options: {
    day: { type: 'string', short: 'd' },
    part: { type: 'string', short: 'p' },
  },
})

const day = values.day ?? positionals[0]
const parts = values.part ? [values.part] : ['1', '2']

intro(styleText(['bold'], '🎄 Advent of Code 2026 '))

if (!day) {
  cancel('usage: bun solve <day> [--part 1|2]')
  process.exit(1)
}

const log = taskLog({ title: `Solving day ${day}` })
log.message('loading module...')
const { default: solution } = await import(`@aoc/solutions/day/${day}`)
assertModuleIsWellFormed(solution)

log.message('reading input...')
const input = await readInputForDay(solution.inputPath)

const results: string[] = []
for (const part of parts) {
  log.message(`Solving part ${part}...`)
  const start = performance.now()
  const answer =
    part === '1' ? await solution.part1(input) : await solution.part2(input)
  const ms = (performance.now() - start).toFixed(1)
  results.push(
    `Part ${part}: ${styleText(['green', 'bold'], String(answer))} ${styleText('dim', `(${ms}ms)`)}`,
  )
}

log.success(`Day ${day}`)
note(results.join('\n'), 'Results')
outro('✅')
