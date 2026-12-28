import React from 'react'
import { asArray } from '@/lib/cms'

// Only web, mail and phone links, or addresses on this site. Blocks scripts such as "javascript:".
const safeHref = (url: unknown) =>
  typeof url === 'string' && /^(https?:|mailto:|tel:|\/|#)/i.test(url.trim()) ? url.trim() : '#'

const HEADING_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']

interface RichTextProps {
  data: {
    content?: any
    containerWidth?: 'narrow' | 'standard' | 'wide' | null
  }
}

export function RichTextSection({ data }: RichTextProps) {
  const children = asArray(data?.content?.root?.children)
  if (children.length === 0) return null

  const widthClass = {
    narrow: 'max-w-2xl',
    standard: 'max-w-4xl',
    wide: 'max-w-6xl',
  }[data.containerWidth || 'standard']

  return (
    <section className="py-10 md:py-16 bg-[var(--color-canvas-bg)]">
      <div className={`${widthClass} mx-auto px-4 prose prose-stone prose-headings:font-serif leading-relaxed text-left`}>
        <LexicalNodeRenderer nodes={children} />
      </div>
    </section>
  )
}

export function LexicalNodeRenderer({ nodes }: { nodes: any[] }) {
  const list = asArray(nodes)
  if (list.length === 0) return null

  return (
    <>
      {list.map((node, index) => {
        if (!node || typeof node !== 'object') return null
        switch (node.type) {
          case 'heading': {
            const Tag = (HEADING_TAGS.includes(node.tag) ? node.tag : 'h2') as keyof React.JSX.IntrinsicElements
            const sizeClass =
              node.tag === 'h1'
                ? 'text-2xl sm:text-3xl font-serif font-normal'
                : node.tag === 'h3'
                ? 'text-lg sm:text-xl font-serif font-normal'
                : 'text-xl sm:text-2xl font-serif font-normal'

            return (
              <Tag
                key={index}
                className={`mt-8 mb-3 text-[var(--color-text-primary)] ${sizeClass}`}
              >
                <LexicalNodeRenderer nodes={node.children} />
              </Tag>
            )
          }
          case 'paragraph': {
            const kids = asArray(node.children)
            if (kids.length === 0) return null
            const hasText = kids.some((c: any) => typeof c?.text === 'string' && c.text.trim().length > 0)
            if (!hasText) return null

            return (
              <p key={index} className="mb-4 text-sm sm:text-sm leading-relaxed text-[var(--color-text-primary)] font-sans">
                <LexicalNodeRenderer nodes={node.children} />
              </p>
            )
          }
          case 'list': {
            const ListTag = node.listType === 'number' ? 'ol' : 'ul'
            const listClass = node.listType === 'number' ? 'list-decimal' : 'list-disc'
            return (
              <ListTag key={index} className={`my-4 pl-6 space-y-1.5 text-sm sm:text-sm text-[var(--color-text-primary)] ${listClass}`}>
                <LexicalNodeRenderer nodes={node.children} />
              </ListTag>
            )
          }
          case 'listitem':
            return (
              <li key={index}>
                <LexicalNodeRenderer nodes={node.children} />
              </li>
            )
          case 'quote':
            return (
              <blockquote key={index} className="pl-4 border-l-2 border-[var(--color-accent-tan)] italic text-[var(--color-text-secondary)] my-6">
                <LexicalNodeRenderer nodes={node.children} />
              </blockquote>
            )
          case 'text': {
            if (typeof node.text !== 'string') return null
            let textElement: React.ReactNode = node.text
            if (node.format & 1) textElement = <strong key="b">{textElement}</strong>
            if (node.format & 2) textElement = <em key="i">{textElement}</em>
            return <React.Fragment key={index}>{textElement}</React.Fragment>
          }
          case 'link':
            return (
              <a
                key={index}
                href={safeHref(node.fields?.url)}
                target={node.fields?.newTab ? '_blank' : '_self'}
                rel={node.fields?.newTab ? 'noopener noreferrer' : undefined}
                className="text-[var(--color-accent-tan)] underline hover:text-[var(--color-accent-tan-hover)] transition-colors"
              >
                <LexicalNodeRenderer nodes={node.children} />
              </a>
            )
          default:
            return null
        }
      })}
    </>
  )
}
