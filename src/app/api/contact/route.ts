import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { z } from 'zod'

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional(),
  topic: z.string().trim().max(100).optional(),
  message: z.string().trim().min(1).max(3000),
  website: z.string().max(200).optional(), // hidden field that only bots fill in
})

// Basic flood protection, per server instance
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const recent = new Map<string, number[]>()

const tooMany = (key: string) => {
  const now = Date.now()
  const hits = (recent.get(key) || []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recent.set(key, hits)
  if (recent.size > 5000) recent.clear()
  return hits.length > MAX_PER_WINDOW
}

export async function POST(request: Request) {
  let labels: any = {}
  try {
    const payload = await getPayload({ config: configPromise })
    labels = await payload.findGlobal({ slug: 'store-settings' })

    const raw = await request.text()
    let body: unknown = null
    if (raw.length <= 10_000) {
      try {
        body = JSON.parse(raw)
      } catch {}
    }
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: labels.messageContactInvalid }, { status: 400 })
    }

    const { website, ...data } = parsed.data
    if (website) return NextResponse.json({ success: true })

    const client = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    if (tooMany(client)) {
      return NextResponse.json({ error: labels.messageContactTooMany }, { status: 429 })
    }

    await payload.create({ collection: 'contact-messages', data: { ...data, status: 'new' } })
    return NextResponse.json({ success: true })
  } catch (error) {
    // Log the failure without the visitor's details
    console.error('Contact message could not be saved:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: labels.messageContactError }, { status: 500 })
  }
}
