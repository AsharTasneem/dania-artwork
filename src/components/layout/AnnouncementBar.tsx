'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'

interface AnnouncementBarProps {
  data?: {
    messageText?: string | null
    linkUrl?: string | null
    cta?: any
    backgroundColor?: string | null
    textColor?: string | null
    isActive?: boolean | null
  } | null
}

export function AnnouncementBar({ data }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = useState(true)

  useEffect(() => {
    const isDismissed = sessionStorage.getItem('dania_announcement_dismissed')
    if (!isDismissed) {
      setDismissed(false)
    }
  }, [])

  if (!data || !data.isActive || !data.messageText || dismissed) {
    return null
  }

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault()
    setDismissed(true)
    sessionStorage.setItem('dania_announcement_dismissed', 'true')
  }

  const href = data.cta ? getLinkHref(data.cta) : data.linkUrl
  const target = data.cta?.newTab ? '_blank' : undefined
  const rel = data.cta?.newTab ? 'noopener noreferrer' : undefined

  return (
    <div
      style={{
        backgroundColor: data.backgroundColor || 'var(--color-primary)',
        color: data.textColor || '#FFFFFF',
      }}
      className="relative z-50 text-xs font-sans font-medium py-2.5 px-4 text-center transition-all"
    >
      <div className="max-w-[var(--max-content-width)] mx-auto flex items-center justify-center relative">
        {href && href !== '#' ? (
          <Link href={href} target={target} rel={rel} className="hover:underline flex items-center gap-2">
            <span>{data.messageText}</span>
          </Link>
        ) : (
          <span>{data.messageText}</span>
        )}

        <button
          onClick={handleDismiss}
          aria-label="Dismiss Announcement"
          className="absolute right-0 top-1/2 -translate-y-1/2 p-1 hover:opacity-75 transition-opacity cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
