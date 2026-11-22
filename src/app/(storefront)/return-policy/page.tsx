import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Returns & Exchange Policy | Dania Artwork',
  description: 'Read our returns and damaged transit guarantee for handcrafted creations.',
}

export default function ReturnPolicyPage() {
  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          Customer Care
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
          Returns & Exchange Policy
        </h1>
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4" />
      </div>

      <div className="bg-white border border-[var(--color-border-subtle)] p-8 sm:p-10 space-y-6 text-xs sm:text-sm text-stone-700 font-sans leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            1. Handcrafted Nature of Products
          </h2>
          <p>
            Every creation at Dania Artwork is individually hand-painted or hand-stitched. Minor natural variations in texture, color nuance, and brushwork are celebrated characteristics of original artisanal work rather than defects.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            2. Transit Damage Guarantee
          </h2>
          <p>
            If your artwork arrives damaged in transit, please notify our studio within <strong>48 hours of delivery</strong> by sending an unboxing photo or video to our WhatsApp at <strong>+92 300 1234567</strong> or email at <strong>support@daniaartwork.com</strong>.
          </p>
          <p>
            We will immediately arrange a complimentary replacement piece or a complete refund.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            3. Custom & Personalized Orders
          </h2>
          <p>
            Due to the personalized nature of bespoke commissions (such as painted portraits with custom names or tailored wedding inscriptions), made-to-order pieces cannot be returned for change of mind. However, our studio provides preview photos prior to final varnish and shipping to ensure your total satisfaction.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-base uppercase tracking-wider text-[var(--color-text-primary)] font-semibold">
            4. Ready-to-Ship Returns
          </h2>
          <p>
            Non-customized, ready-to-ship items may be exchanged within <strong>7 calendar days</strong> of receipt, provided the product remains in unused, pristine condition with all original studio packaging.
          </p>
        </section>

        <div className="pt-4 border-t border-[var(--color-border-subtle)] text-center">
          <Link
            href="/contact"
            className="text-xs uppercase font-sans font-semibold tracking-wider text-[var(--color-accent-tan)] hover:underline"
          >
            Need help with an order issue? Reach out to our studio team
          </Link>
        </div>
      </div>
    </div>
  )
}
