import type { FieldHook } from 'payload'

export const formatSlugValue = (val: string): string => {
  const slug = val
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '') // Keep letters and numbers in any script (Urdu, accents), drop symbols
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with a single dash
    .replace(/^-+|-+$/g, '') // Trim dashes from start and end
  // A title made only of symbols would give an empty slug, and two empty slugs clash
  return slug || `item-${Math.random().toString(36).slice(2, 8)}`
}

export const formatSlug =
  (fallbackField: string = 'name'): FieldHook =>
  ({ data, operation, originalDoc, value }) => {
    // 1. If the user explicitly entered a slug, sanitize and format it
    if (typeof value === 'string' && value.trim()) {
      return formatSlugValue(value)
    }

    // 2. Otherwise auto-generate slug directly from fallback field (title or name), like WordPress
    const fallbackData = data?.[fallbackField] || originalDoc?.[fallbackField]
    if (typeof fallbackData === 'string' && fallbackData.trim()) {
      return formatSlugValue(fallbackData)
    }

    return value || ''
  }
