export const readInputForDay = async (path: URL): Promise<string> =>
  Bun.file(path).text()
