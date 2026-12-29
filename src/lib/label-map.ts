/**
 * Reads a Store Settings textarea written as one "code: words" per line into a lookup,
 * so enum values like in_crafting_queue can be shown to customers in the CMS's own words.
 */
export function parseLabelMap(text: unknown): Record<string, string> {
  const map: Record<string, string> = {}
  if (typeof text !== 'string') return map
  for (const line of text.split('\n')) {
    const at = line.indexOf(':')
    if (at < 1) continue
    const code = line.slice(0, at).trim()
    const words = line.slice(at + 1).trim()
    if (code && words) map[code] = words
  }
  return map
}
