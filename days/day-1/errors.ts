import { AOCError } from '@aoc/errors'

export class TooFewIdsError extends AOCError {
  constructor(found: unknown[]) {
    super(1, 1, `expected 3 ids, found: ${found}`)
  }
}
