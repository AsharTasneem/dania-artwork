/**
 * Small in-memory rate limiter. Counts live in this server process only, so with several
 * instances each keeps its own count. Good enough to stop casual flooding; use a shared
 * store (Redis, a database table) if the site runs on more than one instance.
 */
const buckets = new Map<string, number[]>()
const MAX_KEYS = 5000

/** Drops idle visitors first; if the table is still full, drops the longest-idle ones. Never wipes everyone at once. */
function trim(windowMs: number, now: number) {
  for (const [key, hits] of buckets) {
    if (!hits.length || now - hits[hits.length - 1] >= windowMs) buckets.delete(key)
  }
  if (buckets.size <= MAX_KEYS) return
  const oldestFirst = [...buckets.entries()].sort((a, b) => (a[1][a[1].length - 1] ?? 0) - (b[1][b[1].length - 1] ?? 0))
  for (const [key] of oldestFirst.slice(0, buckets.size - MAX_KEYS + 500)) buckets.delete(key)
}

export function isRateLimited(key: string, windowMs: number, max: number): boolean {
  const now = Date.now()
  // Visitors we cannot tell apart share one bucket, so give that bucket more room
  const limit = key.endsWith(':unknown') ? max * 5 : max
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs)
  hits.push(now)
  buckets.set(key, hits)
  if (buckets.size > MAX_KEYS) trim(windowMs, now)
  return hits.length > limit
}

/**
 * Best-effort visitor address.
 * x-real-ip is set (overwritten) by common proxies. For x-forwarded-for the LAST entry is the one our own
 * proxy added; the first entry is whatever the visitor sent, so it can be faked.
 * Set TRUST_PROXY_HEADERS=false when the site is reached directly with no proxy in front.
 */
export function clientKey(request: Request): string {
  if (process.env.TRUST_PROXY_HEADERS === 'false') return 'unknown'
  const forwarded = request.headers.get('x-forwarded-for')?.split(',').map((s) => s.trim()).filter(Boolean)
  return request.headers.get('x-real-ip')?.trim() || forwarded?.[forwarded.length - 1] || 'unknown'
}
