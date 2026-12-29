'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { Collapse } from '@/components/ui/Collapse'

interface AnnouncementBarProps {
  data?: {
    messageText?: string | null
    linkUrl?: string | null
    linkType?: 'internal' | 'custom' | null
    internalDoc?: any
    url?: string | null
    newTab?: boolean | null
    cta?: any
    backgroundColor?: string | null
    textColor?: string | null
    isActive?: boolean | null
    [key: string]: any
  } | null
}

export function AnnouncementBar({ data }: AnnouncementBarProps) {
  // pending: not checked yet. open: showing. closing: collapsing after dismiss. gone: removed.
  const [status, setStatus] = useState<'pending' | 'open' | 'closing' | 'gone'>('pending')
  const settings = useStoreSettings()

  useEffect(() => {
    // Storage can be blocked (private mode, strict settings); then the bar simply shows every visit
    let dismissed = false
    try {
      dismissed = Boolean(sessionStorage.getItem('dania_announcement_dismissed'))
    } catch {}
    setStatus(dismissed ? 'gone' : 'open')
  }, [])

  if (!data || !data.isActive || !data.messageText || status === 'pending' || status === 'gone') {
    return null
  }

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault()
    setStatus('closing')
    try {
      sessionStorage.setItem('dania_announcement_dismissed', 'true')
    } catch {}
  }

  const linkObj = data.cta || data
  const href = getLinkHref(linkObj)
  const isNewTab = Boolean(data.newTab || data.cta?.newTab)
  const target = isNewTab ? '_blank' : undefined
  const rel = isNewTab ? 'noopener noreferrer' : undefined

  return (
    <Collapse open={status === 'open'} appear onClosed={() => setStatus('gone')}>
    <div
      style={{
        backgroundColor: data.backgroundColor || 'var(--color-primary)',
        color:
          data.textColor && data.textColor !== '#FFFFFF'
            ? data.textColor
            : data.backgroundColor && !data.backgroundColor.includes('--color-primary')
            ? 'var(--color-text-primary)'
            : 'var(--color-primary-text)',
      }}
      className="relative z-50 text-sm font-sans font-medium py-2.5 px-4 text-center transition-all"
    >
      <div className="max-w-[var(--max-content-width)] mx-auto flex items-center justify-center relative px-7">
        {href && href !== '#' ? (
          <Link href={href} target={target} rel={rel} className="hover:underline flex items-center gap-2">
            <span>{data.messageText}</span>
          </Link>
        ) : (
          <span>{data.messageText}</span>
        )}

        <button
          onClick={handleDismiss}
          aria-label={settings?.labelDismiss}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-1 hover:opacity-75 transition-opacity cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
    </Collapse>
  )
}
