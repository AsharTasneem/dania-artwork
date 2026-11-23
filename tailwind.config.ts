import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/blocks/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          bg: 'var(--color-canvas-bg)',
        },
        surface: {
          white: 'var(--color-surface-white)',
          subtle: 'var(--color-surface-subtle)',
          overlay: 'var(--color-surface-overlay)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
        },
        accent: {
          tan: {
            DEFAULT: 'var(--color-accent-tan)',
            hover: 'var(--color-accent-tan-hover)',
          },
          olive: 'var(--color-accent-olive)',
          coral: 'var(--color-accent-coral)',
          charcoal: {
            DEFAULT: 'var(--color-accent-charcoal)',
            hover: 'var(--color-accent-charcoal-hover)',
          },
        },
        border: {
          subtle: 'var(--color-border-subtle)',
          strong: 'var(--color-border-strong)',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'var(--font-serif-display)', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'var(--font-sans-body)', 'Plus Jakarta Sans', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        container: 'var(--max-content-width)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
