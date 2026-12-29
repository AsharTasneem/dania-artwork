/** "3–7" for a made-to-order lead time, or null when the product has no usable numbers (never invent a default). */
export function prepRange(min: unknown, max: unknown): string | null {
  const lo = Number(min)
  const hi = Number(max)
  const hasLo = Number.isFinite(lo) && lo > 0
  const hasHi = Number.isFinite(hi) && hi > 0
  if (hasLo && hasHi) return lo === hi ? String(lo) : `${lo}\u2013${hi}`
  if (hasLo) return String(lo)
  if (hasHi) return String(hi)
  return null
}
