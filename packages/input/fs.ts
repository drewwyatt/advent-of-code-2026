export const getInputURL = (path: string | URL = './INPUT'): URL =>
  new URL(path, import.meta.url)
