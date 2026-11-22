import type { FieldHook } from 'payload'

export const formatSlugValue = (val: string): string =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove non-word chars (accents/special chars)
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with a single dash
    .replace(/^-+|-+$/g, '') // Trim dashes from start and end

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
