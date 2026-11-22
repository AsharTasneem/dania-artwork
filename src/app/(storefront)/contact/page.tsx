'use client'

import React, { useState } from 'react'
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="py-12 md:py-20 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="text-center mb-16">
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          Get in Touch
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
          Contact Our Studio
        </h1>
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
        <p className="text-xs text-[var(--color-text-secondary)] font-sans max-w-lg mx-auto leading-relaxed">
          Have a question about an existing piece, interested in a custom commission, or planning bespoke gifts?
          We would love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left Column: Direct Studio Information */}
        <div className="space-y-8">
          <div className="bg-white border border-[var(--color-border-subtle)] p-8 space-y-6">
            <h2 className="font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-4">
              Direct Inquiries & WhatsApp
            </h2>

            <div className="space-y-6 text-xs font-sans">
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                    Direct Call & WhatsApp
                  </h4>
                  <a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-700 hover:text-[var(--color-accent-tan)] transition-colors block mt-1"
                  >
                    +92 300 1234567
                  </a>
                  <span className="text-[10px] text-stone-500 block">Fastest response for custom orders</span>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                    Studio Email
                  </h4>
                  <a
                    href="mailto:support@daniaartwork.com"
                    className="text-stone-700 hover:text-[var(--color-accent-tan)] transition-colors block mt-1"
                  >
                    support@daniaartwork.com
                  </a>
                  <span className="text-[10px] text-stone-500 block">For corporate gifts and wholesale inquiries</span>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                    Studio Hours
                  </h4>
                  <p className="text-stone-700 mt-1">Monday – Saturday: 10:00 AM – 7:00 PM PKT</p>
                  <span className="text-[10px] text-stone-500 block">Online orders accepted 24/7</span>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                    Artisan Workshop
                  </h4>
                  <p className="text-stone-700 mt-1">Lahore, Punjab, Pakistan</p>
                  <span className="text-[10px] text-stone-500 block">Nationwide and international shipping</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--color-border-subtle)]">
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs uppercase font-sans font-semibold tracking-widest text-center flex items-center justify-center space-x-2 shadow-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Start WhatsApp Conversation</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Send Message Form */}
        <div className="bg-white border border-[var(--color-border-subtle)] p-8 space-y-6">
          <h2 className="font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-4">
            Send an Inquiry
          </h2>

          {submitted ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 text-center space-y-3 rounded-xs">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h3 className="font-serif text-lg text-emerald-900">Message Received</h3>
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
                className="w-full py-4 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-semibold tracking-[0.2em] flex items-center justify-center space-x-2 shadow-sm transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Studio Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
