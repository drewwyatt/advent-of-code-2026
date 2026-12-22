export abstract class AOCError extends Error {
  constructor(
    public day: number,
    public part: number,
    message: string,
  ) {
    super(`[day:${day}][part:${part}] ${message}`)
  }
}
