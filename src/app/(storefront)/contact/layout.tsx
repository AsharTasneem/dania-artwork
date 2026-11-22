import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Studio | Dania Artwork & Handmade Crafts',
  description: 'Get in touch with our studio for bespoke art commissions, crochet orders, and inquiries.',
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
