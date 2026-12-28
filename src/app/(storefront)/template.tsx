'use client'

import { usePathname } from 'next/navigation'

// A template remounts on every navigation, so the page fades in each time (the layout stays put).
// Not on the home page: its header is white text over a dark hero, and fading the hero in would leave
// that text on a white page for a moment. The hero already has its own entrance.
export default function StorefrontTemplate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return <div className={pathname === '/' ? undefined : 'enter-fade'}>{children}</div>
}
