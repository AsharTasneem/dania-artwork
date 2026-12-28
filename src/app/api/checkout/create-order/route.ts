import { NextResponse } from 'next/server'
import { randomBytes, randomInt } from 'node:crypto'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { z } from 'zod'
import { clientKey, isRateLimited } from '@/lib/rate-limit'
import { couponFailureMessage } from '@/lib/checkout/coupon-messages'
import {
  ENABLED_PAYMENT_METHODS,
  FALLBACK_STANDARD_FEE,
  MAX_LINES,
  MAX_NOTE_CHARS,
  MAX_QUANTITY,
  evaluateCoupon,
  shippingFeeFor,
  unitPrice,
  type ShippingOption,
} from '@/lib/checkout/pricing'

const text = (max: number) => z.string().trim().max(max)

// The browser sends what the customer chose. Prices, titles and stock are never read from it.
const bodySchema = z.object({
  guestInfo: z.object({
    fullName: text(120).min(1),
    email: z.union([text(200).email(), z.literal('')]).optional(),
    phone: text(40).min(5),
  }),
  shippingAddress: z.object({
    street: text(300).min(1),
    apartment: text(300).optional(),
    city: text(100).min(1),
    province: text(100).min(1),
    postalCode: text(20).optional(),
    country: text(100).optional(),
  }),
  paymentMethod: z.enum(ENABLED_PAYMENT_METHODS),
  shippingMethod: z.enum(['standard', 'express']).default('standard'),
  appliedDiscountCode: text(60).nullish(),
  customerNotes: text(1000).nullish(),
  expectedTotal: z.number().finite().nullish(),
  items: z
    .array(
      z.object({
        id: text(100).optional(), // cart line id, echoed back so the page can fix that line
        productId: z.coerce.number().int().positive(),
        variantId: z.coerce.number().int().positive().nullish(),
        quantity: z.coerce.number().int().min(1).max(MAX_QUANTITY),
        customNotes: text(MAX_NOTE_CHARS).nullish(),
      }),
    )
    .min(1)
    .max(MAX_LINES),
})

const fill = (template: unknown, values: Record<string, string | number>) =>
  Object.entries(values).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, String(v)), String(template ?? ''))

const isUniqueViolation = (error: unknown) => /unique|duplicate/i.test(error instanceof Error ? error.message : '')

export async function POST(request: Request) {
  let labels: any = {}
  try {
    const payload = await getPayload({ config: configPromise })
    labels = await payload.findGlobal({ slug: 'store-settings' })

    if (isRateLimited(`order:${clientKey(request)}`, 10 * 60 * 1000, 10)) {
      return NextResponse.json({ error: labels.messageCheckoutTooMany }, { status: 429 })
    }

    const raw = await request.text()
    let json: unknown = null
    if (raw.length <= 100_000) {
      try {
        json = JSON.parse(raw)
      } catch {}
    }
    const parsed = bodySchema.safeParse(json)
    if (!parsed.success) {
      const missing = (path: string) => parsed.error.issues.some((i) => i.path[0] === path)
      const error = missing('items')
        ? labels.messageCartEmpty
        : missing('guestInfo')
          ? labels.messageContactRequired
          : missing('shippingAddress')
            ? labels.messageShippingRequired
            : labels.messageOrderError
      return NextResponse.json({ error }, { status: 400 })
    }
    const body = parsed.data

    // 1. Load the real products and variants
    const productIds = [...new Set(body.items.map((i) => i.productId))]
    const variantIds = [...new Set(body.items.flatMap((i) => (i.variantId ? [i.variantId] : [])))]

    const [productsRes, variantsRes] = await Promise.all([
      payload.find({
        collection: 'products',
        where: { id: { in: productIds }, status: { equals: 'published' } },
        limit: productIds.length,
        depth: 0,
        pagination: false,
      }),
      variantIds.length
        ? payload.find({
            collection: 'product-variants',
            where: { id: { in: variantIds } },
            limit: variantIds.length,
            depth: 0,
            pagination: false,
          })
        : Promise.resolve({ docs: [] as any[] }),
    ])
    const products = new Map<number, any>(productsRes.docs.map((p: any) => [p.id, p]))
    const variants = new Map<number, any>(variantsRes.docs.map((v: any) => [v.id, v]))

    // 2. Price every line and check availability
    type Line = { cartId?: string; product: any; variant: any | null; quantity: number; unit: number; notes?: string }
    const lines: Line[] = []
    const unavailable: string[] = []
    for (const item of body.items) {
      const product = products.get(item.productId)
      const variant = item.variantId ? (variants.get(item.variantId) ?? null) : null
      const ownVariantIds = ((product?.variants as any[]) || []).map((v) => (typeof v === 'object' ? v.id : v))
      if (!product || (item.variantId && (!variant || !ownVariantIds.includes(variant.id)))) {
        unavailable.push(item.id || String(item.productId))
        continue
      }
      lines.push({
        cartId: item.id,
        product,
        variant,
        quantity: item.quantity,
        unit: unitPrice(product, variant),
        notes: product.allowCustomNotes
          ? (item.customNotes || '').slice(0, product.maxCustomChars || 150) || undefined
          : undefined,
      })
    }
    if (unavailable.length) {
      return NextResponse.json(
        {
          code: 'unavailable',
          error: labels.messageCheckoutUnavailable, // contains {title}; the page fills it in per line
          unavailableIds: unavailable,
        },
        { status: 409 },
      )
    }

    // Stock: ready-to-ship items cannot exceed what is on the shelf (variant stock if a variant is chosen)
    const wanted = new Map<string, { qty: number; stock: number; title: string }>()
    for (const l of lines) {
      if (l.product.inventoryType !== 'ready_to_ship') continue
      const key = l.variant ? `v${l.variant.id}` : `p${l.product.id}`
      const stock = Math.max(0, Number(l.variant ? l.variant.stockQuantity : l.product.stockQuantity) || 0)
      const entry = wanted.get(key) || { qty: 0, stock, title: l.variant ? `${l.product.title} (${l.variant.title})` : l.product.title }
      entry.qty += l.quantity
      wanted.set(key, entry)
    }
    for (const entry of wanted.values()) {
      if (entry.qty > entry.stock) {
        return NextResponse.json(
          { code: 'out_of_stock', error: fill(labels.messageCheckoutOutOfStock, { count: entry.stock, title: entry.title }) },
          { status: 409 },
        )
      }
    }

    const subtotal = lines.reduce((sum, l) => sum + l.unit * l.quantity, 0)

    // 3. Shipping fee from the CMS (cheapest active method for the chosen speed)
    const methodsRes = await payload.find({
      collection: 'shipping-methods',
      where: { isActive: { equals: true } },
      limit: 50,
      depth: 0,
      pagination: false,
    })
    const options: ShippingOption[] = methodsRes.docs
      .map((m: any) => ({
        speed: (m.speed || 'standard') as ShippingOption['speed'],
        baseFee: m.baseFee,
        freeShippingThreshold: m.freeShippingThreshold,
      }))
      .sort((a, b) => a.baseFee - b.baseFee)
    const option =
      options.find((o) => o.speed === body.shippingMethod) ??
      (body.shippingMethod === 'standard' ? { speed: 'standard' as const, baseFee: FALLBACK_STANDARD_FEE } : undefined)
    if (!option) {
      return NextResponse.json({ error: labels.messageCheckoutShippingUnavailable }, { status: 400 })
    }
    const shippingFee = shippingFeeFor(option, subtotal)

    // 4. Coupon: every rule is checked here, not only in the preview
    let discountTotal = 0
    let coupon: any = null
    const code = body.appliedDiscountCode?.trim().toUpperCase()
    if (code) {
      const couponRes = await payload.find({
        collection: 'discounts',
        where: { code: { equals: code } },
        limit: 1,
        depth: 0,
      })
      coupon = couponRes.docs[0] ?? null
      const result = evaluateCoupon(coupon, subtotal)
      if (!result.ok) {
        return NextResponse.json(
          { error: couponFailureMessage(labels, result.reason, coupon?.minOrderValue) },
          { status: 400 },
        )
      }
      discountTotal = result.amount
    }

    const totalAmount = Math.max(0, subtotal + shippingFee - discountTotal)

    // The bag may hold old prices. Tell the page the real ones instead of charging a surprise.
    if (typeof body.expectedTotal === 'number' && Math.round(body.expectedTotal) !== totalAmount) {
      return NextResponse.json(
        {
          code: 'prices_changed',
          error: labels.messageCheckoutPricesChanged,
          items: lines.map((l) => ({ id: l.cartId, price: l.unit, salePrice: null })),
          discountAmount: discountTotal,
        },
        { status: 409 },
      )
    }

    // 5. Create the order. The number is random and retried if it ever collides.
    const accessToken = randomBytes(18).toString('base64url')
    let order: any = null
    for (let attempt = 0; attempt < 5 && !order; attempt++) {
      const orderNumber = `DAN-${new Date().getFullYear()}-${randomInt(100000, 1000000)}`
      try {
        order = await payload.create({
          collection: 'orders',
          data: {
            orderNumber,
            accessToken,
            guestInfo: {
              fullName: body.guestInfo.fullName,
              email: body.guestInfo.email || undefined,
              phone: body.guestInfo.phone,
            },
            shippingAddress: {
              street: body.shippingAddress.street,
              apartment: body.shippingAddress.apartment || undefined,
              city: body.shippingAddress.city,
              province: body.shippingAddress.province,
              postalCode: body.shippingAddress.postalCode || '00000',
              country: body.shippingAddress.country || labels.defaultCountry || 'Pakistan',
            },
            shippingMethod: body.shippingMethod,
            // Only cash on delivery and bank transfer are enabled, and both go straight to the queue
            status: 'in_crafting_queue',
            paymentStatus: 'unpaid',
            paymentMethod: body.paymentMethod,
            subtotal,
            shippingFee,
            discountTotal,
            totalAmount,
            appliedDiscountCode: coupon?.code,
            customerNotes: body.customerNotes || undefined,
            items: lines.map((l) => ({
              product: l.product.id,
              variant: l.variant?.id,
              variantTitleSnapshot: l.variant?.title || undefined,
              productTitleSnapshot: l.product.title,
              unitPriceSnapshot: l.unit,
              quantity: l.quantity,
              inventoryTypeSnapshot: l.product.inventoryType === 'made_to_order' ? 'made_to_order' : 'ready_to_ship',
              customNotes: l.notes,
            })),
          },
        })
      } catch (error) {
        if (!isUniqueViolation(error)) throw error
      }
    }
    if (!order) throw new Error('Could not generate a unique order number')

    // 6. Use up the coupon in one statement, so two simultaneous orders cannot both take the last use
    if (coupon) {
      const redeemed = await (payload.db as any).pool.query(
        `UPDATE "discounts"
            SET "redemption_count" = COALESCE("redemption_count", 0) + 1
          WHERE "id" = $1
            AND ("max_redemptions" IS NULL OR COALESCE("redemption_count", 0) < "max_redemptions")`,
        [coupon.id],
      )
      if (!redeemed.rowCount) {
        await payload.delete({ collection: 'orders', id: order.id })
        return NextResponse.json({ error: labels.messageCouponLimit }, { status: 400 })
      }
    }

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
      redirectUrl: `/order-success/${accessToken}`,
    })
  } catch (error) {
    console.error('Order creation error:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: labels.messageOrderError }, { status: 500 })
  }
}
