/**
 * Small in-memory rate limiter. Counts live in this server process only, so with several
 * instances each keeps its own count. Good enough to stop casual flooding; use a shared
 * store (Redis, a database table) if the site runs on more than one instance.
 */
const buckets = new Map<string, number[]>()

export function isRateLimited(key: string, windowMs: number, max: number): boolean {
  const now = Date.now()
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs)
  hits.push(now)
  buckets.set(key, hits)
  if (buckets.size > 5000) buckets.clear()
  return hits.length > max
}

/** Best-effort visitor address. Only trustworthy when a proxy you control sets these headers. */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return request.headers.get('x-real-ip')?.trim() || forwarded || 'unknown'
}
