import React from 'react'
import { withContent } from '@/lib/cms'
import { Gift, Truck, Lock, MessageCircle, Package, Sparkles, ShieldCheck } from 'lucide-react'

const ICONS = { gift: Gift, truck: Truck, lock: Lock, chat: MessageCircle, box: Package, sparkle: Sparkles, shield: ShieldCheck }

export function BenefitCards({ data }: { data: any }) {
  const items = withContent(data?.items, ['title', 'text'])
  if (items.length === 0) return null

  return (
    <section className="editorial-section">
      <ul className="editorial-container grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {items.map((item, i) => {
          const Icon = ICONS[item.icon as keyof typeof ICONS] || Gift
          return (
            <li key={item.id || i} className="card-cream flex flex-col items-center px-[22px] py-11 text-center">
              <Icon className="mb-5 h-6 w-6 stroke-[1.25]" aria-hidden="true" />
              {item.title && <h3 className="text-base">{item.title}</h3>}
              {item.text && <p className="mt-2.5 max-w-[15rem] text-[0.84rem] leading-relaxed text-[var(--color-text-secondary)]">{item.text}</p>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
