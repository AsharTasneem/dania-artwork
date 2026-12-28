/**
 * Safety helpers for data that comes from the CMS. Editors can leave anything empty, relations can arrive
 * unpopulated, and a field may hold a different shape than expected, so never assume.
 */

/** Always an array: the value itself if it is one, otherwise an empty list. */
export const asArray = <T = any>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : [])

/** True for a string with something other than whitespace in it. */
export const hasText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0

/** True when a field holds something worth showing: text, an uploaded image, a non-empty list, a number. */
export const isFilled = (value: unknown): boolean => {
  if (typeof value === 'string') return value.trim().length > 0
  if (typeof value === 'number') return Number.isFinite(value)
  if (Array.isArray(value)) return value.length > 0
  if (value && typeof value === 'object') return Boolean((value as any).url) || Object.keys(value as object).length > 0
  return false
}

/**
 * The list, cleaned: only real objects that have at least one of the named fields filled in.
 * Use before mapping, so an empty row in the admin never turns into an empty card on the page.
 */
export const withContent = <T extends Record<string, any> = any>(value: unknown, fields: string[]): T[] =>
  asArray<T>(value).filter((item) => item && typeof item === 'object' && fields.some((field) => isFilled(item[field])))

/** Populated relation (object) or nothing. Relations arrive as plain ids when depth is 0. */
export const asDoc = <T extends Record<string, any> = any>(value: unknown): T | null =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as T) : null
