'use client'

import React, { useState } from 'react'
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react'

interface ContactSectionProps {
  data: {
    headline?: string | null
    subhead?: string | null
    description?: string | null
    phone?: string | null
    email?: string | null
    whatsappNumber?: string | null
    hours?: string | null
    location?: string | null
  }
}

export function ContactSection({ data }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const headline = data?.headline
  const subhead = data?.subhead
  const description = data?.description
  const phone = data?.phone
  const email = data?.email
  const whatsappNumber = data?.whatsappNumber?.replace(/[^0-9]/g, '') || data?.phone?.replace(/[^0-9]/g, '')
  const hours = data?.hours
  const location = data?.location

  return (
    <section className="py-12 md:py-20 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      {(headline || subhead || description) && (
        <div className="text-center mb-16">
          {subhead && (
            <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
              {subhead}
            </span>
          )}
          {headline && (
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
              {headline}
            </h2>
          )}
          <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
          {description && (
            <p className="text-xs text-[var(--color-text-secondary)] font-sans max-w-lg mx-auto leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left Column: Direct Studio Information */}
        <div className="space-y-8">
          <div className="bg-white border border-[var(--color-border-subtle)] p-8 space-y-6">
            <h3 className="font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-4">
              Direct Inquiries & WhatsApp
            </h3>

            <div className="space-y-6 text-xs font-sans">
              {phone && (
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                      Direct Call & WhatsApp
                    </h4>
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-700 hover:text-[var(--color-accent-tan)] transition-colors block mt-1"
                    >
                      {phone}
                    </a>
                    <span className="text-[10px] text-stone-500 block">Fastest response for custom orders</span>
                  </div>
                </div>
              )}

              {email && (
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                      Studio Email
                    </h4>
                    <a
                      href={`mailto:${email}`}
                      className="text-stone-700 hover:text-[var(--color-accent-tan)] transition-colors block mt-1"
                    >
                      {email}
                    </a>
                    <span className="text-[10px] text-stone-500 block">For corporate gifts and wholesale inquiries</span>
                  </div>
                </div>
              )}

              {hours && (
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                      Studio Hours
                    </h4>
                    <p className="text-stone-700 mt-1">{hours}</p>
                    <span className="text-[10px] text-stone-500 block">Online orders accepted 24/7</span>
                  </div>
                </div>
              )}

              {location && (
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                      Artisan Workshop
                    </h4>
                    <p className="text-stone-700 mt-1">{location}</p>
                    <span className="text-[10px] text-stone-500 block">Nationwide and international shipping</span>
                  </div>
                </div>
              )}
            </div>

            {whatsappNumber && (
              <div className="pt-4 border-t border-[var(--color-border-subtle)]">
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs uppercase font-sans font-semibold tracking-widest text-center flex items-center justify-center space-x-2 shadow-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start WhatsApp Conversation</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Send Message Form */}
        <div className="bg-white border border-[var(--color-border-subtle)] p-8 space-y-6">
          <h3 className="font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-4">
            Send an Inquiry
          </h3>

          {submitted ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 text-center space-y-3 rounded-xs">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="font-serif text-lg text-emerald-900">Message Received</h4>
              <p className="text-xs text-emerald-800">
                Thank you for reaching out! Our studio team will review your inquiry and respond promptly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]"
                />
              </div>

              <div>
                <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]"
                />
              </div>

              <div>
                <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                  Contact Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  placeholder="+92 300 1234567"
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]"
                />
              </div>

              <div>
                <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                  Topic of Inquiry
                </label>
                <select className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]">
                  <option value="custom">Custom Painting or Commission</option>
                  <option value="crochet">Crochet or Fiber Art Order</option>
                  <option value="pipe_cleaner">Pipe Cleaner Flowers</option>
                  <option value="existing">Question About an Existing Order</option>
                  <option value="bulk">Bulk / Corporate Gifting</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                  Message & Dimensions <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us about the craft, desired color tones, canvas size, or delivery target date..."
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-semibold tracking-[0.2em] flex items-center justify-center space-x-2 shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Studio Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
