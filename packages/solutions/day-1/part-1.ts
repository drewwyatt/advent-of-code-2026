import { TooFewIdsError } from './errors.ts'

export const threeMostCommonIds = (
  input: number[],
): [number, number, number] => {
  const ocurrences = input.reduce(
    (acc, next) => {
      acc[next] ??= 0
      acc[next]++
      return acc
    },
    {} as Record<number, number>,
  )

  const ids = Object.entries(ocurrences)
    .toSorted(([, a], [, b]) => b - a)
    .map(([n]) => Number(n))
    .slice(0, 3)

  assert3Ids(ids)
  return ids
}

function assert3Ids(
  values: number[],
): asserts values is [number, number, number] {
  if (values.length === 3) return
  throw new TooFewIdsError(values)
}
