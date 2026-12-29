'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { usePresence } from '@/lib/use-presence'
import { asArray } from '@/lib/cms'

export interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  ariaLabel?: string
  /** Submits the value with a surrounding <form> */
  name?: string
  /** Extra classes for the trigger, on top of the shared .field look */
  className?: string
  /** Which edge the menu lines up with */
  align?: 'left' | 'right'
}

/**
 * A dropdown that matches the site, replacing the browser's own menu (which cannot be styled).
 * Follows the ARIA "select-only combobox" pattern: arrows, Home/End, Enter, Space, Escape and typing a letter all work.
 */
export function Select({ options: rawOptions, value, onChange, ariaLabel, name, className = '', align = 'left' }: SelectProps) {
  // Options need a text label; a blank row in the admin would be an invisible, unclickable gap
  const options = asArray<SelectOption>(rawOptions)
    .filter((o) => o && typeof o.value === 'string')
    // A blank label would make an invisible, unclickable row (and a filter that cannot be cleared): show a dash
    .map((o) => ({ ...o, label: typeof o.label === 'string' && o.label.trim() !== '' ? o.label.trim() : '\u2014' }))

  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const { mounted, closing } = usePresence(open, 200)

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value))

  const current = options[selectedIndex]

  // Close when clicking elsewhere
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  // Keep the highlighted option in view when moving with the keyboard
  useEffect(() => {
    if (open) document.getElementById(`${id}-opt-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active, id])

  const show = () => {
    setActive(selectedIndex)
    setOpen(true)
  }

  const choose = (index: number) => {
    onChange(options[index].value)
    setOpen(false)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        open ? setActive((a) => Math.min(last, a + 1)) : show()
        break
      case 'ArrowUp':
        e.preventDefault()
        open ? setActive((a) => Math.max(0, a - 1)) : show()
        break
      case 'Home':
        if (open) {
          e.preventDefault()
          setActive(0)
        }
        break
      case 'End':
        if (open) {
          e.preventDefault()
          setActive(last)
        }
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        open ? choose(active) : show()
        break
      case 'Escape':
        if (open) {
          e.preventDefault()
          setOpen(false)
        }
        break
      case 'Tab':
        setOpen(false)
        break
      default:
        // Typing a letter jumps to the next option starting with it
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const letter = e.key.toLowerCase()
          const from = open ? active : selectedIndex
          const order = [...options.keys()].map((_, i) => (from + 1 + i) % options.length)
          const hit = order.find((i) => options[i].label.toLowerCase().startsWith(letter))
          if (hit !== undefined) {
            open ? setActive(hit) : onChange(options[hit].value)
          }
        }
    }
  }

  if (options.length === 0) return null

  return (
    <div ref={root} className="relative min-w-0">
      {name && <input type="hidden" name={name} value={value} />}

      <div
        role="combobox"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`field flex cursor-pointer select-none items-center justify-between gap-3 ${className}`}
      >
        <span className="truncate">{current?.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 stroke-[1.5] text-[var(--color-text-secondary)] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </div>

      {mounted && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label={ariaLabel}
          data-lenis-prevent
          className={`${closing ? 'fade-up-out pointer-events-none' : 'fade-down'} absolute top-full z-30 mt-2 max-h-72 w-max min-w-full max-w-[20rem] overflow-y-auto rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(36,29,26,0.25)] ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {options.map((option, i) => {
            const selected = i === selectedIndex
            return (
              <li
                key={option.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={selected}
                // Keep focus on the trigger so the keyboard keeps working
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className={`flex cursor-pointer items-center justify-between gap-6 rounded-[8px] px-3 py-2.5 text-sm transition-colors duration-150 ${
                  i === active ? 'bg-[var(--color-surface-subtle)]' : ''
                } ${selected ? 'font-medium text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`}
              >
                <span>{option.label}</span>
                {selected && <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 stroke-[2]" />}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
