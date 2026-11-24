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
    directInquiriesHeading?: string | null
    callHeading?: string | null
    callSubtext?: string | null
    emailHeading?: string | null
    emailSubtext?: string | null
    hoursHeading?: string | null
    hoursSubtext?: string | null
    locationHeading?: string | null
    locationSubtext?: string | null
    whatsappButtonLabel?: string | null
    formHeading?: string | null
    nameLabel?: string | null
    namePlaceholder?: string | null
    emailLabel?: string | null
    emailPlaceholder?: string | null
    phoneLabel?: string | null
    phonePlaceholder?: string | null
    topicLabel?: string | null
    topics?: Array<{ label: string; value: string }> | null
    messageLabel?: string | null
    messagePlaceholder?: string | null
    submitButtonLabel?: string | null
    successTitle?: string | null
    successMessage?: string | null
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

  const topics = data?.topics && Array.isArray(data.topics) && data.topics.length > 0
    ? data.topics
    : []

  return (
    <section className="py-8 md:py-14 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Left-Aligned Full-Width Section Header */}
      {(headline || subhead || description) && (
        <header className="w-full text-left mb-10 pb-6 border-b border-[var(--color-border-subtle)]">
          {subhead && (
            <span className="text-xs font-sans font-medium text-[var(--color-secondary)] uppercase tracking-wider block mb-2">
              {subhead}
            </span>
          )}
          {headline && (
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)] leading-tight mb-3">
              {headline}
            </h1>
          )}
          {description && (
            <p className="text-sm text-[var(--color-text-secondary)] font-sans leading-relaxed">
              {description}
            </p>
          )}
        </header>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Left Column: Direct Studio Information */}
        <div className="space-y-6">
          <div className="bg-white border border-[var(--color-border-subtle)] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
            {data?.directInquiriesHeading && (
              <h3 className="font-serif text-lg text-[var(--color-text-primary)] font-normal border-b border-[var(--color-border-subtle)] pb-4">
                {data.directInquiriesHeading}
              </h3>
            )}

            <div className="space-y-6 text-xs font-sans">
              {phone && (
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    {data?.callHeading && (
                      <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                        {data.callHeading}
                      </h4>
                    )}
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-700 hover:text-[var(--color-accent-tan)] transition-colors block mt-1"
                    >
                      {phone}
                    </a>
                    {data?.callSubtext && (
                      <span className="text-[10px] text-stone-500 block">{data.callSubtext}</span>
                    )}
                  </div>
                </div>
              )}

              {email && (
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    {data?.emailHeading && (
                      <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                        {data.emailHeading}
                      </h4>
                    )}
                    <a
                      href={`mailto:${email}`}
                      className="text-stone-700 hover:text-[var(--color-accent-tan)] transition-colors block mt-1"
                    >
                      {email}
                    </a>
                    {data?.emailSubtext && (
                      <span className="text-[10px] text-stone-500 block">{data.emailSubtext}</span>
                    )}
                  </div>
                </div>
              )}

              {hours && (
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    {data?.hoursHeading && (
                      <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                        {data.hoursHeading}
                      </h4>
                    )}
                    <p className="text-stone-700 mt-1">{hours}</p>
                    {data?.hoursSubtext && (
                      <span className="text-[10px] text-stone-500 block">{data.hoursSubtext}</span>
                    )}
                  </div>
                </div>
              )}

              {location && (
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-stone-50 border border-stone-200 text-[var(--color-accent-tan)] rounded-xs">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    {data?.locationHeading && (
                      <h4 className="font-semibold text-stone-900 uppercase tracking-wider text-[11px]">
                        {data.locationHeading}
                      </h4>
                    )}
                    <p className="text-stone-700 mt-1">{location}</p>
                    {data?.locationSubtext && (
                      <span className="text-[10px] text-stone-500 block">{data.locationSubtext}</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {whatsappNumber && data?.whatsappButtonLabel && (
              <div className="pt-4 border-t border-[var(--color-border-subtle)]">
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs uppercase font-sans font-semibold tracking-widest text-center flex items-center justify-center space-x-2 shadow-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{data.whatsappButtonLabel}</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Send Message Form */}
        <div className="bg-white border border-[var(--color-border-subtle)] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
          {data?.formHeading && (
            <h3 className="font-serif text-lg text-[var(--color-text-primary)] font-normal border-b border-[var(--color-border-subtle)] pb-4">
              {data.formHeading}
            </h3>
          )}

          {submitted ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 text-center space-y-3 rounded-xs">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              {data?.successTitle && (
                <h4 className="font-serif text-lg text-emerald-900">{data.successTitle}</h4>
              )}
              {data?.successMessage && (
                <p className="text-xs text-emerald-800">{data.successMessage}</p>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
              <div>
                {data?.nameLabel && (
                  <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                    {data.nameLabel} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="text"
                  required
                  placeholder={data?.namePlaceholder || undefined}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]"
                />
              </div>

              <div>
                {data?.emailLabel && (
                  <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                    {data.emailLabel} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="email"
                  required
                  placeholder={data?.emailPlaceholder || undefined}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]"
                />
              </div>

              <div>
                {data?.phoneLabel && (
                  <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                    {data.phoneLabel}
                  </label>
                )}
                <input
                  type="tel"
                  placeholder={data?.phonePlaceholder || undefined}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]"
                />
              </div>

              {topics.length > 0 && (
                <div>
                  {data?.topicLabel && (
                    <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                      {data.topicLabel}
                    </label>
                  )}
                  <select className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]">
                    {topics.map((top, idx) => (
                      <option key={idx} value={top.value}>
                        {top.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                {data?.messageLabel && (
                  <label className="block text-[var(--color-text-secondary)] mb-1 font-medium">
                    {data.messageLabel} <span className="text-red-500">*</span>
                  </label>
                )}
                <textarea
                  required
                  rows={5}
                  placeholder={data?.messagePlaceholder || undefined}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-[var(--color-border-subtle)] rounded-xs focus:bg-white focus:outline-none focus:border-[var(--color-accent-tan)] text-xs text-[var(--color-text-primary)]"
                />
              </div>

              {data?.submitButtonLabel && (
                <button
                  type="submit"
                  className="w-full py-4 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-semibold tracking-[0.2em] flex items-center justify-center space-x-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{data.submitButtonLabel}</span>
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
