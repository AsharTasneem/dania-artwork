import React from 'react'

interface RichTextProps {
  data: {
    content?: any
    containerWidth?: 'narrow' | 'standard' | 'wide' | null
  }
}

export function RichTextSection({ data }: RichTextProps) {
  if (!data?.content) return null

  const widthClass = {
    narrow: 'max-w-2xl',
    standard: 'max-w-4xl',
    wide: 'max-w-6xl',
  }[data.containerWidth || 'standard']

  return (
    <section className="py-12 md:py-20 bg-[var(--color-canvas-bg)]">
      <div className={`${widthClass} mx-auto px-4 prose prose-stone prose-headings:font-serif prose-headings:uppercase prose-headings:tracking-wider leading-relaxed`}>
        <LexicalNodeRenderer nodes={data.content.root?.children || []} />
      </div>
    </section>
  )
}

export function LexicalNodeRenderer({ nodes }: { nodes: any[] }) {
  if (!nodes || nodes.length === 0) return null

  return (
    <>
      {nodes.map((node, index) => {
        switch (node.type) {
          case 'heading': {
            const Tag = (node.tag || 'h2') as keyof React.JSX.IntrinsicElements
            const sizeClass =
              node.tag === 'h1'
                ? 'text-2xl sm:text-3xl font-serif font-light'
                : node.tag === 'h3'
                ? 'text-base sm:text-lg font-serif font-semibold'
                : 'text-lg sm:text-xl font-serif font-medium'

            return (
              <Tag
                key={index}
                className={`mt-8 mb-3 uppercase tracking-wider text-[var(--color-text-primary)] ${sizeClass}`}
              >
                <LexicalNodeRenderer nodes={node.children} />
              </Tag>
            )
          }
          case 'paragraph': {
            if (!node.children || node.children.length === 0) return null
            const hasText = node.children.some((c: any) => c.text && c.text.trim().length > 0)
            if (!hasText) return null

            return (
              <p key={index} className="mb-4 text-xs sm:text-sm leading-relaxed text-stone-700 font-sans">
                <LexicalNodeRenderer nodes={node.children} />
              </p>
            )
          }
          case 'list': {
            const ListTag = node.listType === 'number' ? 'ol' : 'ul'
            const listClass = node.listType === 'number' ? 'list-decimal' : 'list-disc'
            return (
              <ListTag key={index} className={`my-4 pl-6 space-y-1.5 text-xs sm:text-sm text-stone-700 ${listClass}`}>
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
              <blockquote key={index} className="pl-4 border-l-2 border-[var(--color-accent-tan)] italic text-stone-600 my-6">
                <LexicalNodeRenderer nodes={node.children} />
              </blockquote>
            )
          case 'text': {
            let textElement: React.ReactNode = node.text
            if (node.format & 1) textElement = <strong key="b">{textElement}</strong>
            if (node.format & 2) textElement = <em key="i">{textElement}</em>
            return <React.Fragment key={index}>{textElement}</React.Fragment>
          }
          case 'link':
            return (
              <a
                key={index}
                href={node.fields?.url || '#'}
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
