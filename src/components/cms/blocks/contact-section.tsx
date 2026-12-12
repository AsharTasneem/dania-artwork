'use client'

import React, { useState } from 'react'
import { Mail, Phone, Clock, MapPin, MessageCircle, ChevronDown, Check } from 'lucide-react'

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
    whatsappButtonLabel?: string | null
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
  const whatsappNumber =
    data?.whatsappNumber?.replace(/[^0-9]/g, '') || data?.phone?.replace(/[^0-9]/g, '')
  const hours = data?.hours
  const location = data?.location

  const topics =
    data?.topics && Array.isArray(data.topics) && data.topics.length > 0 ? data.topics : []

  const inputBaseClass =
    'w-full h-10 px-3 bg-white/85 focus:bg-white border border-[var(--color-text-secondary)]/45 focus:border-[var(--color-text-primary)] rounded-none focus:outline-none text-xs sm:text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]/60 transition-colors'

  return (
    <section className="w-full text-left mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-start">
        {/* Left Column: Editorial Intro + Quiet Contact Details (Flush with page container) */}
        <div className="lg:col-span-5 flex flex-col justify-between lg:min-h-[380px]">
          <div>
            {headline && (
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)] leading-tight">
                {headline}
              </h1>
            )}
            {subhead && (
              <p className="font-serif text-base sm:text-lg text-[var(--color-text-secondary)] mt-2.5 font-normal">
                {subhead}
              </p>
            )}
            {description && (
              <p className="text-sm font-sans text-[var(--color-text-secondary)] leading-relaxed mt-5 max-w-md">
                {description}
              </p>
            )}
          </div>

          {(email || phone || hours || location || (whatsappNumber && data?.whatsappButtonLabel)) && (
            <div className="mt-10 lg:mt-auto pt-8 space-y-3.5 text-xs sm:text-sm font-sans text-[var(--color-text-primary)]">
              {email && (
                <div className="flex items-center gap-3.5">
                  <Mail className="w-4 h-4 shrink-0 stroke-[1.5] text-[var(--color-text-primary)]" aria-hidden="true" />
                  <a
                    href={`mailto:${email}`}
                    className="underline underline-offset-4 decoration-[var(--color-text-secondary)]/50 hover:decoration-[var(--color-text-primary)] transition-colors break-all"
                  >
                    {email}
                  </a>
                </div>
              )}

              {phone && (
                <div className="flex items-center gap-3.5">
                  <Phone className="w-4 h-4 shrink-0 stroke-[1.5] text-[var(--color-text-primary)]" aria-hidden="true" />
                  <a
                    href={whatsappNumber ? `https://wa.me/${whatsappNumber}` : `tel:${phone}`}
                    target={whatsappNumber ? '_blank' : undefined}
                    rel={whatsappNumber ? 'noopener noreferrer' : undefined}
                    className="underline underline-offset-4 decoration-[var(--color-text-secondary)]/50 hover:decoration-[var(--color-text-primary)] transition-colors"
                  >
                    {phone}
                  </a>
                </div>
              )}

              {hours && (
                <div className="flex items-start gap-3.5 text-[var(--color-text-secondary)]">
                  <Clock className="w-4 h-4 shrink-0 stroke-[1.5] text-[var(--color-text-primary)] mt-0.5" aria-hidden="true" />
                  <span className="leading-snug">
                    {hours}
                  </span>
                </div>
              )}

              {location && (
                <div className="flex items-start gap-3.5 text-[var(--color-text-secondary)]">
                  <MapPin className="w-4 h-4 shrink-0 stroke-[1.5] text-[var(--color-text-primary)] mt-0.5" aria-hidden="true" />
                  <span className="leading-snug">
                    {location}
                  </span>
                </div>
              )}

              {whatsappNumber && data?.whatsappButtonLabel && (
                <div className="flex items-center gap-3.5 pt-1">
                  <MessageCircle className="w-4 h-4 shrink-0 stroke-[1.5] text-[var(--color-text-primary)]" aria-hidden="true" />
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-[var(--color-border-strong)] hover:decoration-[var(--color-text-primary)] font-medium text-[var(--color-text-primary)] transition-colors"
                  >
                    {data.whatsappButtonLabel}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Cardless Minimalist Form aligned flush-right with site container */}
        <div className="lg:col-span-7 lg:pt-2">
          {submitted ? (
            <div className="py-10 px-6 bg-white/85 border border-[var(--color-border-subtle)] text-left space-y-3">
              <div className="w-8 h-8 flex items-center justify-center bg-[var(--color-primary)] text-[var(--color-primary-text)]">
                <Check className="w-4 h-4" aria-hidden="true" />
              </div>
              {data?.successTitle && (
                <h2 className="font-serif text-xl font-normal text-[var(--color-text-primary)]">
                  {data.successTitle}
                </h2>
              )}
              {data?.successMessage && (
                <p className="text-xs sm:text-sm font-sans text-[var(--color-text-secondary)] leading-relaxed">
                  {data.successMessage}
                </p>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              {/* Row 1: Name & Phone side by side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  {data?.nameLabel && (
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-normal text-[var(--color-text-primary)] mb-1.5"
                    >
                      {data.nameLabel} *
                    </label>
                  )}
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder={data?.namePlaceholder || undefined}
                    className={inputBaseClass}
                  />
                </div>

                <div>
                  {data?.phoneLabel && (
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-normal text-[var(--color-text-primary)] mb-1.5"
                    >
                      {data.phoneLabel}
                    </label>
                  )}
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder={data?.phonePlaceholder || undefined}
                    className={inputBaseClass}
                  />
                </div>
              </div>

              {/* Row 2: Full-width Email */}
              <div>
                {data?.emailLabel && (
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-normal text-[var(--color-text-primary)] mb-1.5"
                  >
                    {data.emailLabel} *
                  </label>
                )}
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder={data?.emailPlaceholder || undefined}
                  className={inputBaseClass}
                />
              </div>

              {/* Optional Topic Dropdown (rendered only if topics configured in CMS) */}
              {topics.length > 0 && (
                <div>
                  {data?.topicLabel && (
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-normal text-[var(--color-text-primary)] mb-1.5"
                    >
                      {data.topicLabel}
                    </label>
                  )}
                  <div className="relative">
                    <select
                      id="contact-topic"
                      className={`${inputBaseClass} appearance-none pr-8 cursor-pointer`}
                    >
                      {topics.map((top, idx) => (
                        <option key={idx} value={top.value}>
                          {top.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-[var(--color-text-secondary)] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              )}

              {/* Row 3: Message */}
              <div>
                {data?.messageLabel && (
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-normal text-[var(--color-text-primary)] mb-1.5"
                  >
                    {data.messageLabel} *
                  </label>
                )}
                <textarea
                  id="contact-message"
                  required
                  rows={6}
                  placeholder={data?.messagePlaceholder || undefined}
                  className="w-full p-3 bg-white/85 focus:bg-white border border-[var(--color-text-secondary)]/45 focus:border-[var(--color-text-primary)] rounded-none focus:outline-none text-xs sm:text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]/60 leading-relaxed transition-colors resize-y min-h-[140px]"
                />
              </div>

              {/* Submit Button: Left-aligned on small screens, right-aligned on desktop */}
              {data?.submitButtonLabel && (
                <div className="flex justify-start lg:justify-end pt-2">
                  <button
                    type="submit"
                    className="btn-primary"
                  >
                    {data.submitButtonLabel}
                  </button>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
