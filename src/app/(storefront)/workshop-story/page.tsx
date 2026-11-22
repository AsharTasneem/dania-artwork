import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Palette, Sparkles, HeartHandshake, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Workshop Story & Studio Journal | Dania Artwork',
  description: 'Step inside the Dania Artwork studio: hand-painted canvases, crochet techniques, and the meditative beauty of slow handmade craft.',
}

export default function WorkshopStoryPage() {
  return (
    <div className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Article Header */}
      <div className="text-center mb-16">
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          Studio Journal &bull; Slow Craft Philosophy
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)] leading-tight">
          The Story Inside Our Atelier
        </h1>
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
        <p className="text-xs text-[var(--color-text-secondary)] font-sans max-w-lg mx-auto leading-relaxed">
          Behind every canvas painting, sculpted floral bouquet, and hand-crocheted accessory lies hours of patient,
          meditative devotion to traditional handmade artistry.
        </p>
      </div>

      {/* Main Journal Body */}
      <article className="prose prose-stone mx-auto text-sm leading-relaxed space-y-8 text-stone-700">
        <div className="bg-[var(--color-surface-subtle)] p-8 border border-[var(--color-border-subtle)] space-y-3">
          <span className="font-serif italic text-base sm:text-lg text-stone-800 block">
            &ldquo;In an era dominated by rapid machines and disposable goods, handmade art is a quiet declaration that
            human connection, patience, and texture still matter deeply.&rdquo;
          </span>
          <span className="text-[11px] uppercase tracking-widest font-sans font-semibold text-[var(--color-accent-tan)] block">
            — Dania, Studio Founder & Lead Artisan
          </span>
        </div>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl uppercase tracking-wider text-[var(--color-text-primary)] font-light">
            1. The Rhythm of Canvas & Acrylics
          </h2>
          <p>
            Our paintings begin with primed heavy-cotton canvas stretched onto kiln-dried solid wood frames. We work
            primarily with heavy body acrylics and impasto techniques, using palette knives to sculpt physical relief
            textures that catch natural daylight in ever-changing ways.
          </p>
          <p>
            Each canvas requires multiple layering cycles — drying, glazing, and final archival varnish coating to
            protect against UV light and dust for decades to come.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl uppercase tracking-wider text-[var(--color-text-primary)] font-light">
            2. Crochet & Fiber Artistry
          </h2>
          <p>
            From delicate baby keepsakes to floral bouquets and textured wearables, our fiber crafts are hand-stitched
            using premium organic cotton and soft acrylic blends. Each stitch is counted and tensioned by hand,
            ensuring both structural durability and tactile softness.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl uppercase tracking-wider text-[var(--color-text-primary)] font-light">
            3. Bespoke Inscriptions & Custom Commemorations
          </h2>
          <p>
            Nearly half of our workshop’s work is custom-ordered: wedding anniversary paintings, customized newborn
            hampers, and personalized color palettes to match specific home interiors. We consult closely with each
            collector before mixing paints or selecting yarn hues.
          </p>
        </section>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-12 not-prose">
          <div className="p-6 bg-white border border-[var(--color-border-subtle)] text-center space-y-2">
            <Palette className="w-6 h-6 text-[var(--color-accent-tan)] mx-auto" />
            <h4 className="font-sans text-xs uppercase font-semibold tracking-wider text-[var(--color-text-primary)]">
              Archival Pigments
            </h4>
            <p className="text-[11px] text-stone-500">
              Fade-resistant professional acrylics sealed with protective non-yellowing varnish.
            </p>
          </div>

          <div className="p-6 bg-white border border-[var(--color-border-subtle)] text-center space-y-2">
            <Sparkles className="w-6 h-6 text-[var(--color-accent-tan)] mx-auto" />
            <h4 className="font-sans text-xs uppercase font-semibold tracking-wider text-[var(--color-text-primary)]">
              Unique One-of-a-Kind
            </h4>
            <p className="text-[11px] text-stone-500">
              No two pieces are identical. Each contains unique brush marks and organic nuances.
            </p>
          </div>

          <div className="p-6 bg-white border border-[var(--color-border-subtle)] text-center space-y-2">
            <HeartHandshake className="w-6 h-6 text-[var(--color-accent-tan)] mx-auto" />
            <h4 className="font-sans text-xs uppercase font-semibold tracking-wider text-[var(--color-text-primary)]">
              Artisan Direct
            </h4>
            <p className="text-[11px] text-stone-500">
              Supporting independent craft creators and sustainable studio practices.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] text-center space-y-4 not-prose">
          <h3 className="font-serif text-xl uppercase tracking-wider text-[var(--color-text-primary)] font-light">
            Bring Handmade Warmth to Your Home
          </h3>
          <p className="text-xs text-[var(--color-text-secondary)] max-w-md mx-auto">
            Explore ready-to-ship artwork or place a bespoke made-to-order commission today.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="px-8 py-3.5 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest inline-flex items-center space-x-2 shadow-sm transition-colors"
            >
              <span>Browse Studio Creations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}
