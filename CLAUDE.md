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

`editorialHero`, `statementText`, `featuredProducts`, `benefitCards`, `categoryMosaic`, `reviewCarousel`, `productSpotlight`, `faqPanel`. The older blocks (hero slider, promo banners, category grid, product showcase, Instagram, image/text, rich text, testimonials, contact) remain registered for other pages. The FAQ accordion and newsletter blocks were removed.

## Checks

`pnpm typecheck` (same as `pnpm exec tsc --noEmit`), `pnpm build` (stop the dev server first; never run a second `next dev` or build in this folder while one is running, they share `.next` and break each other). There are no tests and no ESLint config.

In production `PAYLOAD_SECRET` and `DATABASE_URI` must be set (the app refuses to start without them). Set `TRUST_PROXY_HEADERS=false` if the site is reached directly with no proxy in front, so the rate limiter does not trust forged address headers. Media buckets: set `S3_PUBLIC_HOST` if images are served from a host other than `S3_ENDPOINT`.

## Known issues, outside the redesign

- Contact messages are saved to the `contact-messages` collection (staff only) through `/api/contact`. No email alert is sent; no email provider is configured.
- **Online payment is Safepay only (Pakistan, PKR).** Flow: checkout creates the order as `pending_payment` (stock held), `lib/safepay.ts` starts a Safepay session from the saved order total (amounts are in paisa) and sends the buyer to Safepay's hosted page; they come back to `/order-success/<token>`, and that page asks Safepay directly whether the payment succeeded (`confirmSafepayOrder`). The webhook (`/api/webhooks/safepay`, HMAC-SHA512 of the raw body in `x-sfpy-signature`) is the backup for buyers who close the tab. Both paths only mark an order paid when the payment id and amount match what we created.
- Safepay setup: `SAFEPAY_PUBLIC_KEY`, `SAFEPAY_SECRET_KEY`, `SAFEPAY_ENVIRONMENT` (sandbox or production; must be set explicitly in production), `SAFEPAY_WEBHOOK_SECRET` (webhook endpoint secret from the dashboard; Safepay cannot call localhost, so use a tunnel or the live site). The Safepay option only shows at checkout when the keys are set.
- Unpaid online orders are cancelled and their stock returned after `PAYMENT_EXPIRY_MINUTES` (default 60). `/api/cron/expire-orders` (header `Authorization: Bearer <CRON_SECRET>`) does this and should be called every 10 to 15 minutes by a scheduler; it also runs a little each time an order is placed. Refunds are done in the Safepay dashboard and the order status is then changed by hand. The old Stripe option was removed (Stripe does not serve Pakistan); `stripe` remains only as an unused value in the Orders payment-method list.
- Stock is taken in one statement when an order is placed (products and variants) and returned when staff set an order to cancelled or refunded. Orders placed before this existed (the first one) never had stock taken, so cancelling them adds a unit that was never removed.
- Bank-transfer orders start as `pending_payment`; cash on delivery starts in the crafting queue. Staff move a bank-transfer order forward once the money arrives.
- Customer accounts and review submission have no storefront pages yet, so creating customers and reviews is staff-only in the API.
- The only seed scripts left are `seed-reference-home.ts` and `seed-reference-match.ts`. The older ones were removed because re-running them overwrote live content. `seed-reference-match.ts` still writes "Placeholder" text into products with empty details.
- `docs/SITE_REVIEW_2026-12-29.md` is the full review of the site with what was fixed and what remains.
- Rate limiting is per server process; use a shared store if the site runs on several instances.
