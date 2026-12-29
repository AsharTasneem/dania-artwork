'use client'

/**
 * Locks page scrolling while a drawer or full-screen menu is open. Several can be open at once
 * (each takes a lock), and the page unlocks only when the last one lets go. The smooth-scroll
 * library listens for the event and stops too, so the wheel cannot move the page behind an overlay.
 */
let locks = 0

export const SCROLL_LOCK_EVENT = 'dania:scroll-lock'

export function lockScroll(): () => void {
  if (typeof document === 'undefined') return () => {}
  locks += 1
  if (locks === 1) {
    document.body.style.overflow = 'hidden'
    window.dispatchEvent(new CustomEvent(SCROLL_LOCK_EVENT, { detail: true }))
  }
  let released = false
  return () => {
    if (released) return
    released = true
    locks = Math.max(0, locks - 1)
    if (locks === 0) {
      document.body.style.overflow = ''
      window.dispatchEvent(new CustomEvent(SCROLL_LOCK_EVENT, { detail: false }))
    }
  }
}
