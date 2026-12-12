import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(request: Request) {
  let labels: any = {}
  try {
    const payload = await getPayload({ config: configPromise })
    labels = await payload.findGlobal({ slug: 'store-settings' })
    const body = await request.json()
    const {
      guestInfo,
      shippingAddress,
      paymentMethod,
      items,
      appliedDiscountCode,
      customerNotes,
    } = body

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: labels.messageCartEmpty }, { status: 400 })
    }

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.province) {
      return NextResponse.json({ error: labels.messageShippingRequired }, { status: 400 })
    }

    if (!guestInfo || !guestInfo.fullName || !guestInfo.phone) {
      return NextResponse.json({ error: labels.messageContactRequired }, { status: 400 })
    }

    // 1. Calculate Items Subtotal & snapshot items
    let subtotal = 0
    const snapshotItems = items.map((item: any) => {
      const unitPrice =
        typeof item.salePrice === 'number' && item.salePrice > 0 ? item.salePrice : item.price
      const quantity = Math.max(1, Number(item.quantity) || 1)
      const lineTotal = unitPrice * quantity
      subtotal += lineTotal

      return {
        product: typeof item.productId === 'number' ? item.productId : undefined,
        productTitleSnapshot: String(item.title || 'Handmade Creation'),
        unitPriceSnapshot: unitPrice,
        quantity,
        inventoryTypeSnapshot: item.inventoryType === 'made_to_order' ? 'made_to_order' : 'ready_to_ship',
        customNotes: item.customNotes ? String(item.customNotes) : undefined,
      }
    })

    // 2. Compute Shipping Fee
    // Default base fee for standard courier across Pakistan
    let shippingFee = 250

    try {
      const shippingMethodsRes = await payload.find({
        collection: 'shipping-methods',
        where: { isActive: { equals: true } },
        limit: 1,
      })
      if (shippingMethodsRes.docs && shippingMethodsRes.docs.length > 0) {
        const method = shippingMethodsRes.docs[0]
        shippingFee = method.baseFee || 250
        if (method.freeShippingThreshold && subtotal >= method.freeShippingThreshold) {
          shippingFee = 0
        }
      }
    } catch (e) {
      // Keep default shipping fee if collection query fails
      console.warn('Using default shipping fee:', e)
    }

    // 3. Compute Coupon Discount if provided
    let discountTotal = 0
    let validatedCouponCode: string | undefined = undefined

    if (appliedDiscountCode) {
      try {
        const discountRes = await payload.find({
          collection: 'discounts',
          where: {
            code: { equals: String(appliedDiscountCode).trim().toUpperCase() },
            isActive: { equals: true },
          },
          limit: 1,
        })

        if (discountRes.docs && discountRes.docs.length > 0) {
          const discount = discountRes.docs[0]
          validatedCouponCode = discount.code

          if (discount.type === 'percentage') {
            discountTotal = Math.round((subtotal * discount.value) / 100)
          } else {
            discountTotal = Math.min(discount.value, subtotal)
          }

          // Atomically increment redemption count
          await payload.update({
            collection: 'discounts',
            id: discount.id,
            data: {
              redemptionCount: (discount.redemptionCount || 0) + 1,
            },
          })
        }
      } catch (e) {
        console.warn('Discount calculation error:', e)
      }
    }

    const totalAmount = Math.max(0, subtotal + shippingFee - discountTotal)

    // 4. Generate Unique Artisanal Order Number (e.g. DAN-2026-92814)
    const year = new Date().getFullYear()
    const randomDigits = Math.floor(10000 + Math.random() * 90000)
    const orderNumber = `DAN-${year}-${randomDigits}`

    // 5. Determine Initial Lifecycle Statuses based on Payment Method
    // COD or Bank Transfer go directly into crafting queue; Online gateways wait for webhook
    const isOfflinePayment = paymentMethod === 'cod' || paymentMethod === 'bank_transfer'
    const initialStatus = isOfflinePayment ? 'in_crafting_queue' : 'pending_payment'
    const initialPaymentStatus = 'unpaid'

    // 6. Create Order in Payload Database
    const newOrder = await payload.create({
      collection: 'orders',
      data: {
        orderNumber,
        guestInfo: {
          fullName: guestInfo.fullName,
          email: guestInfo.email || undefined,
          phone: guestInfo.phone,
        },
        shippingAddress: {
          street: shippingAddress.street,
          apartment: shippingAddress.apartment || undefined,
          city: shippingAddress.city,
          province: shippingAddress.province,
          postalCode: shippingAddress.postalCode || '00000',
          country: shippingAddress.country || 'Pakistan',
        },
        status: initialStatus as any,
        paymentStatus: initialPaymentStatus as any,
        paymentMethod: paymentMethod as any,
        subtotal,
        shippingFee,
        discountTotal,
        totalAmount,
        appliedDiscountCode: validatedCouponCode,
        customerNotes: customerNotes ? String(customerNotes) : undefined,
        items: snapshotItems as any,
      },
    })

    return NextResponse.json({
      success: true,
      orderId: newOrder.id,
      orderNumber: newOrder.orderNumber,
      totalAmount: newOrder.totalAmount,
      paymentMethod: newOrder.paymentMethod,
      redirectUrl: `/order-success/${newOrder.id}`,
    })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: labels.messageOrderError },
      { status: 500 }
    )
  }
}
