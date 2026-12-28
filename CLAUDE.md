# CLAUDE.md

Handmade art and crafts store. Package manager: **pnpm** (`pnpm install`, `pnpm dev`); do not use npm, and do not commit a `package-lock.json`. Next.js 15 (App Router), React 19, Payload CMS 3 with Postgres, Tailwind CSS 3, Zustand (cart), GSAP and Lenis.

## Design direction

The design source is https://melora-drinkware-shop-v1.21st.app/ (a demo storefront). It replaces `reference-design.mp4` and `DESIGN.md`. Copy the design only, never its brand, text or product photos. Its hero image is used here with the owner's approval; the licence still needs checking. The wordmark uses the Nothing You Could Do font.

- Colours (`src/styles/theme.css`): white page, cream panels `#f6f2ec`, beige `#ece6dd`, ink `#241d1a`, dark buttons `#2f2521`.
- Type: Instrument Serif italic for headings, Figtree for everything else.
- Shared classes (`src/styles/style.css`): `hero-title`, `page-title`, `section-title`, `eyebrow`, `btn-*`, `card-cream`, `field`.

## Rules

- **All visible text comes from the CMS.** Block content lives in block fields; interface labels and messages live in Store Settings (tab "Interface Text & Messages"). Do not hardcode strings. Exception: `app/global-error.tsx`, which must render without the CMS.
- New homepage sections are a schema in `src/blocks/<Name>/config.ts`, registered in `collections/Pages.ts`, plus a component in `components/cms/blocks/` registered in `components/cms/component-generation.tsx`.
- **Never trust CMS data.** Editors can leave anything empty and relations can arrive as bare ids. Use the helpers in `src/lib/cms.ts`: `asArray()` instead of `|| []`, `withContent(list, ['field'])` before mapping (drops null and blank rows), `hasText()` and `asDoc()` for text and populated relations. Render a label, heading or button only when its text exists (`label && <el>`); an empty field hides its element. Clamp numbers (ratings) before using them with `repeat()`, and never put CMS URLs into `href` without checking the scheme.
- Send only public fields to client components (see `components/product/card-data.ts`).
- Label invented demo content "Placeholder". No newsletter section.

## Database

- Postgres 18 runs in Docker: `docker compose up -d db` (container `dania-postgres`, port 5435, data in the `dania-pgdata` volume). `DATABASE_URI` in `.env.local` points at it. Back up with `docker exec dania-postgres pg_dump -U postgres -Fc dania_artwork > D:\dania-db-backups\<name>.dump`.
- The old Windows PostgreSQL 18 service (port 5432) is no longer used. Its last copy of the data is `D:\dania-db-backups\before-checkout-hardening-20261228.dump`.

- Schema changes go through migrations in `src/migrations/`. Never use Payload dev push: the local database has leftover tables that a push would drop.
- `pnpm payload migrate:create <name>`, check the SQL for `DROP` or `ALTER COLUMN`, back up, then `pnpm payload migrate`.
- A new database runs `baseline` first, then the later migrations.
- Backup from before the redesign: `D:\dania-db-backups\` (outside the repository; contains customer data).
- Demo content: `pnpm payload run src/scripts/seed-reference-home.ts`, then `seed-reference-match.ts` (set `HERO_FILE` if the hero image is not in Media yet).

## Homepage blocks

`editorialHero`, `statementText`, `featuredProducts`, `benefitCards`, `categoryMosaic`, `reviewCarousel`, `productSpotlight`, `faqPanel`. The older blocks remain registered for other pages.

## Checks

`pnpm exec tsc --noEmit`, `pnpm build` (stop the dev server first). There are no tests and no ESLint config.

## Known issues, outside the redesign

- Contact messages are saved to the `contact-messages` collection (staff only) through `/api/contact`. No email alert is sent; no email provider is configured.
- The chosen variant and express shipping choice are not sent with orders.
- A code audit found serious security problems in the API and access rules; fix them before taking real orders.
