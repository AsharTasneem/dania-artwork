import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { expireUnpaidOrders } from '@/lib/payment-orders'

export const dynamic = 'force-dynamic'

// Run this every 10 to 15 minutes from a scheduler (cron, Windows Task Scheduler, a hosting "cron job"):
//   GET /api/cron/expire-orders   with the header   Authorization: Bearer <CRON_SECRET>
// It cancels online orders that were never paid and puts their stock back.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret) return NextResponse.json({ error: 'Not configured.' }, { status: 503 })

  const sent = Buffer.from(request.headers.get('authorization') || '')
  const wanted = Buffer.from(`Bearer ${secret}`)
  if (sent.length !== wanted.length || !timingSafeEqual(sent, wanted)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  try {
    return NextResponse.json({ ok: true, ...(await expireUnpaidOrders(50)) })
  } catch (error) {
    console.error('Expiring unpaid orders failed:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: 'Failed.' }, { status: 500 })
  }
}
