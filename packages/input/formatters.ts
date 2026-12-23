export const integerLines = (input: string): number[] =>
  input
    .trim()
    .split('\n')
    .map(n => parseInt(n, 10))
