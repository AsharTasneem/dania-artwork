import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Sparkles, Heart, Feather, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Story & Workshop | Dania Artwork',
  description: 'Discover the artisanal passion behind Dania Artwork: hand-painted canvases, delicate crochet, and bespoke crafts.',
}

export default function AboutPage() {
  return (
    <div className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          The Artisan Story
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
          Crafted by Hand, Cherished for Life
        </h1>
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
      </div>

      <div className="prose prose-stone mx-auto text-sm leading-relaxed space-y-6 text-stone-700">
        <p className="text-base text-stone-800 leading-relaxed font-serif italic text-center max-w-2xl mx-auto">
          &ldquo;Every brushstroke, yarn loop, and sculpted curve in our studio is born from a love for tangible,
          slow-crafted beauty in a world of mass production.&rdquo;
        </p>

        <div className="border-t border-[var(--color-border-subtle)] my-8" />

        <h3 className="font-serif text-xl uppercase tracking-wider text-[var(--color-text-primary)]">
          Our Philosophy
        </h3>
        <p>
          Founded as an intimate atelier, Dania Artwork is dedicated to creating handmade artworks that transform
          everyday living spaces into realms of tranquility and inspiration. From heavy impasto acrylic canvas
          paintings to organic cotton crochet accessories and whimsical pipe cleaner botanical sculptures, our
          creations celebrate the subtle nuances that only human hands can impart.
        </p>

        <h3 className="font-serif text-xl uppercase tracking-wider text-[var(--color-text-primary)]">
          Bespoke Customization
        </h3>
        <p>
          We believe personal art should resonate with your unique memories. That is why our workshop offers
          bespoke inscriptions, personalized dimensions, and tailored color palettes. Whether marking a wedding,
          celebrating a new home, or gifting someone cherished, each creation is packaged with archival care.
        </p>

        {/* Feature Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-10 not-prose">
          <div className="p-6 bg-white border border-[var(--color-border-subtle)] text-center space-y-2">
            <Feather className="w-6 h-6 text-[var(--color-accent-tan)] mx-auto" />
            <h4 className="font-sans text-xs uppercase font-semibold tracking-wider text-[var(--color-text-primary)]">
              100% Handcrafted
            </h4>
            <p className="text-[11px] text-stone-500">
              No automated lines. Made with artisan dedication and patient craftsmanship.
            </p>
          </div>

          <div className="p-6 bg-white border border-[var(--color-border-subtle)] text-center space-y-2">
            <Sparkles className="w-6 h-6 text-[var(--color-accent-tan)] mx-auto" />
            <h4 className="font-sans text-xs uppercase font-semibold tracking-wider text-[var(--color-text-primary)]">
              Bespoke Inscriptions
            </h4>
            <p className="text-[11px] text-stone-500">
              Personalized names, wedding dates, and custom color harmonies upon request.
            </p>
          </div>

          <div className="p-6 bg-white border border-[var(--color-border-subtle)] text-center space-y-2">
            <ShieldCheck className="w-6 h-6 text-[var(--color-accent-tan)] mx-auto" />
            <h4 className="font-sans text-xs uppercase font-semibold tracking-wider text-[var(--color-text-primary)]">
              Secure Delivery
            </h4>
            <p className="text-[11px] text-stone-500">
              Shock-resistant packaging ensuring pristine doorstep arrival nationwide.
            </p>
          </div>
        </div>

        <div className="pt-6 text-center not-prose">
          <Link
            href="/shop"
            className="px-8 py-3.5 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest inline-block shadow-sm transition-colors"
          >
            Explore the Studio Collection
          </Link>
        </div>
      </div>
    </div>
  )
}
