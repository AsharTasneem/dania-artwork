import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy | Dania Artwork',
  description: 'Learn about our nationwide shipping timelines, courier partners, and packaging standards.',
}

export default function ShippingPolicyPage() {
  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          Studio Logistics
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
          Shipping & Delivery Policy
        </h1>
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4" />
      </div>

      <div className="bg-white border border-[var(--color-border-subtle)] p-8 sm:p-10 space-y-6 text-xs sm:text-sm text-stone-700 font-sans leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            1. Crafting & Processing Timelines
          </h2>
          <p>
            Because each handmade creation involves patient craftsmanship, order fulfillment times depend on the item type:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-stone-600">
            <li><strong>Ready-to-Ship items:</strong> Dispatched within 24 to 48 hours of order confirmation.</li>
            <li><strong>Made-to-Order & Personalized items:</strong> Require 4 to 8 business days for crafting, paint curing, and quality assurance.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            2. Domestic Shipping Across Pakistan
          </h2>
          <p>
            We partner with reliable courier services including TCS, Trax, and Leopards Courier. Standard domestic transit takes <strong>3 to 5 business days</strong> following dispatch. Express courier options are available for major urban hubs (Lahore, Islamabad, Karachi, Rawalpindi).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            3. Shipping Rates
          </h2>
          <p>
            Standard nationwide courier is flat-rate <strong>Rs. 250</strong>. Orders totaling <strong>Rs. 5,000 or more</strong> qualify for complimentary free shipping anywhere in Pakistan.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            4. Archival Packaging Guarantee
          </h2>
          <p>
            Canvas artworks are fitted with rigid corner guards, waterproof wrapping, and heavy corrugated boxing to ensure your painting arrives without dents or abrasions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            5. Tracking Your Delivery
          </h2>
          <p>
            Once your package is handed over to the courier rider, you will receive tracking updates directly via SMS / WhatsApp containing your tracking number and live status URL.
          </p>
        </section>

        <div className="pt-4 border-t border-[var(--color-border-subtle)] text-center">
          <Link
            href="/contact"
            className="text-xs uppercase font-sans font-semibold tracking-wider text-[var(--color-accent-tan)] hover:underline"
          >
            Have a question about an existing shipment? Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
