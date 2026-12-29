# Site review, 29 December 2026

Everything found while reviewing the whole project, nothing fixed. Line numbers come from the files as they were read and may have drifted a few lines.

**How it was reviewed**

| Method | Coverage |
|---|---|
| Four read-only reviewers, each reading every file in its area in full | 161 source files (about 20,000 lines): API and data layer, storefront and shopping UI, CMS blocks and styles, scripts/config/docs |
| Live tests on the running site (port 3000, Docker database) | 38 pages x 2 viewports (1366px desktop, 390px phone) in real Chrome; 33 internal links; checkout, coupon, access and webhook calls |
| `pnpm exec tsc --noEmit` | passes |

Marked **[verified]** below means I reproduced it against the running site. Everything else is a reviewer's finding from reading the code; the quoted line was checked by that reviewer, not run.

**Not covered:** a real `pnpm build` (CLAUDE.md says stop the dev server first, and my attempt in a separate copy failed because of a folder-link problem in my setup, not your code); the admin panel's look and behaviour; clicking through flows in a browser (my browser connection to your machine does not work, so the sweep used a local headless Chrome); the baseline migrations (read partly); the three architecture docs (headings and greps only); real payment gateways (not built yet).

---

## Fixed since this review (29 December 2026)

Two rounds of fixes were made. Each was tested against the running site (page sweep at desktop and phone width, API calls, and a real-browser checkout), apart from the items marked *code only*.

### Round 1 ("fix today")
B1 checkout from the product page, B2 wrong cart-empty message and quantity cap, B3 variant price bypass, B4 unsigned webhooks, B5 public bank details, B8 dead link and favicon, plus the cart model (string ids, separate lines per custom note, validated saved cart) and card quick-add (P1-1 to P1-5).

### Round 2 (everything else)
**Serious items:** B6 Product Showcase now follows its schema and sends only public fields; B7 FAQ Accordion removed (and the dead Newsletter block); B9 stock is taken in one statement per product at order time and returned when staff cancel or refund (restock hook); B10 the homepage is the page with slug `home` only.

**Checkout and orders:** shipping-fee mismatches no longer loop; items that are gone leave the bag; a variant-less line gets its own message; failures always show the CMS message; the order screen no longer flashes empty; WhatsApp-updates choice is saved on the order (new column); coupon is cleared when the code is edited; submit button never disappears; labels are tied to inputs and radio groups are fieldsets; totals compare in cents; order numbers are checked before use; coupon codes are saved upper-case; bank-transfer orders start as pending payment; every failure answers 400 with a valid-JSON guard.

**Shop and navigation:** pagination (24 per page, page links keep filters); Featured sort puts featured first; query parameters normalised (no crash on repeated keys); price filter treats a zero sale price correctly; price dropdown never prints "undefined"; search box follows Back/Clear; dropdown keeps a clearable first option; mobile menu lists sub-links and badges; the desktop dropdown opens with the keyboard and closes when focus leaves; menu and cart drawer trap focus, return it, close on Escape and lock scrolling together (smooth scroll also stops); skip link, labelled menus and breadcrumb; header overlay spacing without a menu row; Back/Forward keep the scroll position; chunk-load errors reload instead of retrying; announcement bar survives blocked storage.

**Product page and content:** published-only metadata; reviews counted without a cap; only the fields the form needs are sent to the browser; JSON-LD uses the store currency and variant stock; first in-stock option is preselected; sale-price rule matches the server; made-to-order range never invented; confirmation page is noindex, shows variant, and uses CMS words for status and payment; store name comes from Store Settings through one title template; page lookups fail as errors, not 404s.

**Data layer and security:** production refuses to start without PAYLOAD_SECRET and DATABASE_URI; development database fallback is the Docker one; login cookies secure and same-site; GraphQL complexity cap; image resizing (sharp) installed and enabled; image proxy limited to this site, localhost in development and the configured bucket; security headers added (no CSP); customer sign-up and review posting are staff-only until pages exist; new accounts default to the assistant role; only admins may change bank details; workshop notes hidden from customers; hidden categories and inactive types not public; rate limiter uses the proxy-added address and evicts old keys instead of clearing all; search limited and wildcard-safe; unicode slugs; safe link schemes everywhere; total-sales counter is atomic.

**Blocks:** rich text keeps link-only paragraphs, line breaks and more formats; category tiles use the category name; featured products keep the editor's order; spotlight matches its schema; slider has CMS labels, pause control, reduced-motion and focus pause; no double reveals; statement text no longer flashes; marquee, Instagram, testimonials, FAQ and mosaic accessibility; off-palette promo colours replaced with the design tokens; Tailwind v4-only classes removed; English schema defaults removed.

**Cleanup:** ten dangerous one-off scripts, two stale planning docs and an unused reference image deleted (recoverable from git); `lint` script and ESLint packages removed, `typecheck` added; .gitignore covers dumps, SQL files, package-lock and test build folders; CLAUDE.md rewritten to match reality; V3 plan marked historical.

### Not fixed, on purpose or out of reach
- **No Content-Security-Policy, no CSRF or CORS settings, no cap on how many records a public API call can ask for.** A strict policy needs testing against the animation libraries; the others need hosting details.
- **Rate limiting is still per server process.** Needs Redis or a database table once there is more than one instance.
- **Payment gateways are not built.** The webhooks are safe but do nothing until a gateway is connected.
- **No site-wide 404 page for deep unmatched addresses** (two root layouts make Next show its own page).
- **Existing images are not recompressed** (28 MB in `public/media`, including one 8 MB PNG that is a registered media record). Newly uploaded images are resized.
- **Some blocks still use their own heading classes** instead of the shared ones; changing them alters the look and was left for a design decision.
- **A production `pnpm build` has not been run** (needs the dev server stopped).
- **Variants are still publicly readable** (price and stock are public on the product page anyway).

---

## 1. Scoreboard

| Severity | Count | Meaning |
|---|---|---|
| **P0 Broken / must fix** | 11 | Something fails today, or customer data / money is at risk |
| **P1 Bugs** | 45 | Wrong behaviour that customers or staff can hit |
| **P2 Risk and hardening** | 22 | Not failing today, but one change or one attacker away |
| **P3 Text, accessibility, cleanup** | 40+ | Rule breaks, dead code, polish |

**What works (verified live):** all 38 pages load on desktop and phone with no console errors, no broken images, no sideways overflow, exactly one `h1` each, and no failed requests (apart from the two items below). Server-side pricing, the coupon rules, the access rules (anonymous visitors cannot read orders, coupons or write anything), the token-based confirmation page and the database migrations are sound.

---

## 2. P0: broken or must fix

**B1. Checkout fails for products added from the product page (no variant).** [verified]
`ProductPurchaseForm.tsx:94` puts the numeric product id in the cart line (`id: product.id`). The checkout sends it as-is (`checkout/page.tsx` `id: i.id`) and the server only accepts a string (`create-order/route.ts:45`, `id: text(100).optional()`). Live test: a numeric id returns **400 "Your cart is empty."**; a string id works. Lines added from a product card are strings, so they work. *This was introduced by my server-side checkout work.*
Fix: `String(product.id)` in the form and `String(i.id)` at checkout; normalise ids in the cart store.

**B2. Per-item validation errors all say "Your cart is empty."** [verified]
`create-order/route.ts:79-89` maps any error under `items` to the cart-empty message. A quantity of 25 (server limit is 20), a note over 500 characters, or a bad id all show it. The cart has no quantity cap anywhere (`useCartStore.ts:44-63`, steppers in `ProductPurchaseForm.tsx:181`, `CartDrawer.tsx:143`, `cart/page.tsx:88`).
Fix: only map a missing or empty `items` array to that message; cap quantity (max 20, and stock for ready-to-ship) in the store and the steppers.

**B3. Products with variants can be ordered at the base price.** [verified]
`create-order/route.ts:121-139`: nothing requires a variant when the product has them. Product 6 sent with no `variantId` is priced at 2000, although its 12x16 variant costs 3500 and the stock check uses the parent.
Fix: if the product has variants and no `variantId` is sent, treat the line as unavailable.

**B4. Both payment webhooks accept unsigned requests.** [verified]
`webhooks/stripe/route.ts:8-37`: the signature and secret are read but never used; any POST with an order number marks it paid and moves it to the crafting queue. `webhooks/safepay/route.ts:13-18`: verification is skipped when the signature header is missing. Live test: both returned 200. Neither checks the amount, the current status, or repeats (cancelled or delivered orders can be flipped back). Order numbers are 6 random digits, so guessable. Online payments are hidden in the checkout, but these routes are live.
Fix: delete both routes until the gateways are built, or reject when the secret or signature is missing, compare in constant time, only update unpaid `pending_payment` orders and check the amount.

**B5. Bank details are public.** [verified]
Store Settings is readable by everyone (`globals/StoreSettings.ts:11`) and the layout sends the whole object to the browser (`layout.tsx:85`, `StoreSettingsProvider.tsx`). Live: bank name, account title, **account number**, Raast ID, WhatsApp, phone and email are at `/api/globals/store-settings` and inside every page's HTML. `CatalogView.tsx:75` also passes the whole object to a client component. This breaks the "only public fields to client components" rule.
Fix: send the browser only the labels and messages it uses; keep bank fields server-only and show them on the token-protected confirmation page.

**B6. ProductShowcase block ignores everything the editor sets.**
`blocks/ProductShowcase/config.ts` defines `queryMode`, `selectedCategory`, `manualProducts`, `limit`; the component (`product-showcase.tsx:15-27, 36-53`) reads `selectionType`, `curatedProducts`, `category`, `productType`, `displayLimit`. [schema names verified] Every showcase shows the first N published products. It also passes raw product documents (including staff-only `costPrice`) to the client grid without `toCardData` (`:42, 62`). Today only the legacy homepage-layout global holds one such block (1 row), so impact is small until someone adds it to a page.
Fix: read the schema's fields and use `toCardData`, or delete the block (FeaturedProducts replaces it).

**B7. FaqAccordion block can never render.** [schema verified]
Its config has only `title`, `description`, `supportWhatsapp`; the component renders from `data.faqs` (`faq-accordion.tsx:19`). No database rows use it. The real FAQ page uses the page's own `faqs`.
Fix: add the field or delete the block.

**B8. Dead link in the menu and a missing favicon.** [verified]
The "Customers" menu item links to `/collections/trending`, which 404s (no such route; `get-link-href.ts:28` maps `collections` to a route that does not exist). `/favicon.ico` also 404s on every page (the one console error in the sweep).

**B9. Stock is checked but never reduced.**
No code decrements `stockQuantity`, so ready-to-ship items oversell (two orders can each take the last unit). Needs an atomic decrement like the coupon update, or a documented manual process.

**B10. Homepage lookup can show the wrong page.**
`(storefront)/page.tsx:47-54` matches `slug: 'home'` OR empty slug OR **`id: 1`**; if no `home` page exists, page id 1 (for example About) becomes the homepage. Fix: match `slug: 'home'` only.

**B11. A real `pnpm build` is unverified.**
Type-check passes; a production build was not completed (see "Not covered").

---

## 3. P1: bugs

### Cart and checkout (customer-facing)
1. Two ids for one product: card quick-add uses `"5"`, the page form uses `5`; `addItem` compares with `===`, so they become two lines (`ProductCard.tsx:50`, `card-data.ts:6`, `ProductPurchaseForm.tsx:94`).
2. Lines with the same id but different notes collide: add treats id+notes as one key; remove/quantity/price-sync/React keys/`leaving` use id only (`useCartStore.ts:46-91`, `cart/page.tsx:56`, `CartDrawer.tsx:111`).
3. `addItem` mutates a state object in place (`useCartStore.ts:54`).
4. Saved cart is not validated: corrupt or old localStorage can make `.map`/`.reduce` throw in the header and drawer and land every page on the error screen (`useCartStore.ts:113`).
5. Card quick-add skips variants, stock and notes: products with variants are added at the base price with no variant; sold-out items can be added (`ProductCard.tsx:48-60`; `toCardData` lacks `hasVariants`, stock, `allowCustomNotes`).
6. A price mismatch caused by shipping (failed fee fetch, different free-shipping threshold) loops forever: `prices_changed` only repairs item prices (`checkout/page.tsx:208-215`).
7. After `unavailable`, the lines stay in the cart; `removeItems` exists but is never called (`:217-222`).
8. Missing or wrong error text: empty server error shows nothing; network failure shows the browser's English text; a non-JSON 500 shows a parse error; the coupon failure renders an empty red line; required-field messages vanish if the label is missing (`:148, 160, 165, 224-235`).
9. `clearCart()` runs before `router.push`, so the empty-cart screen flashes (`:229-230`).
10. The "WhatsApp updates" checkbox is collected but never sent (`:52, 314`).
11. Editing the coupon code after applying one keeps the old discount and code (`:119-152`).
12. The submit button disappears if `labelPlaceOrder` is empty, so the form cannot be submitted (`:770-788`).
13. `expectedTotal` is rounded but `totalAmount` is not; a decimal price makes the total mismatch every time (`create-order/route.ts:220`).
14. Order-number collision handling will not catch Payload's wrapped error; the coupon is redeemed after the order is created, so a failure between leaves an order with an uncounted coupon (`:235-298`).
15. Discount codes are matched upper-case but stored as typed, so a code saved as `welcome10` can never be redeemed (`Discounts.ts:19-27`).
16. Bank-transfer orders go straight to "in crafting queue" while unpaid, so staff cannot tell paid from unpaid by status (`create-order/route.ts:257-258`).
17. `validate-coupon` returns 500 on malformed JSON and different status codes (404 vs 400) that reveal whether a code exists (`:20`).
18. Default variant can be a sold-out one; the page price rule does not check `salePrice < price` like the server, which can trigger the price-changed loop (`ProductPurchaseForm.tsx:49-71`).

### Shop, navigation, product pages
19. No pagination: the shop shows 48 products but the count says the total (`CatalogView.tsx:52-58`).
20. The price dropdown can print the word "undefined" or "NaN" when a label or price line is bad (`CatalogSidebar.tsx:114`).
21. The search box is not re-synced after "Clear filters" or Back (`CatalogSidebar.tsx:26, 57`).
22. If a "no filter" label is empty, the Select drops that option and the filter cannot be cleared (`CatalogSidebar.tsx:94-124`).
23. The "Featured" sort actually sorts by newest (`CatalogView.tsx:55`).
24. Repeated query parameters (`?search=a&search=b`) can crash the query (`CatalogView.tsx:43-50`).
25. The mobile menu shows only top-level links; sub-links and badges are unreachable on phones (`Header.tsx:198-206`).
26. The desktop dropdown is not keyboard-reachable (opens on hover or focus, panel sits after the nav; invalid `aria-expanded` on links) (`Header.tsx:137-185`).
27. The header overlay margin assumes a nav row exists (`Header.tsx:96`).
28. Gallery breaks if the same image is listed twice (duplicate keys) (`ProductGallery.tsx:50`).
29. Product reviews are capped at 100 so the average and count are wrong beyond that (`products/[slug]/page.tsx:86, 104`).
30. Draft product titles leak through `generateMetadata` (no published filter) (`:27-31`).
31. Back navigation always lands at the top (Lenis scrolls on every route change) (`LenisProvider.tsx:65-70`).
32. A `ChunkLoadError` shows "Try again", which does not reload the chunk, so it fails again; `global-error.tsx` uses leftover purple colours (`error.tsx`, `global-error.tsx:18-33`).
33. `AnnouncementBar` reads and writes `sessionStorage` unguarded; Safari private mode can take the page down (`AnnouncementBar.tsx:32, 42`).
34. Prices use `toLocaleString()` with no locale on server-rendered client components, a hydration mismatch risk (`ProductCard.tsx:105-109`, `ProductPurchaseForm.tsx:125-128`, `CartDrawer`).
35. A database error on a content page becomes a 404 (`[slug]/page.tsx:49-65`); the cart layout has no try/catch (`cart/layout.tsx:12-15`).
36. Free-shipping threshold takes the first active shipping method, which may be Express (`layout.tsx:77, 85`).

### CMS blocks
37. Rich text drops paragraphs that contain only a link or a line break; underline/code/strike formats are ignored (`rich-text-section.tsx:63-100`).
38. CategoryGrid uses the CTA text as the tile title (`category-grid.tsx:25-33, 66-74`); tiles with unpopulated relations are dropped (`:24-35`).
39. FeaturedProducts: manual picks are sorted by date, ignoring the editor's order; empty header still takes space (`featured-products.tsx:19, 29-34`).
40. ProductSpotlight: schema says up to 3 images, code allows 5; one thumbnail leaves an empty cell (`product-spotlight.tsx:24, 55`).
41. SpotlightBuy quantity has no stock cap (`spotlight-buy.tsx:66`).
42. ImageTextSection: empty rich text still renders a bare section; undefined position defaults to the opposite of the schema (`image-text-section.tsx:26-31`).
43. Contact form: a failed send can show nothing; fields can end up with no label (`contact-form.tsx:31-94`).
44. Nested reveals (the wrapper and each grid reveal separately) double-animate and leave `will-change` set (`GsapReveal.tsx`, `component-generation.tsx:87-91`); no `ScrollTrigger.refresh` after fonts/images; statement text flashes dim after load (`statement-text.tsx:25-27`).
45. Hero slider: autoplay every 6 s with no pause control, ignores reduced motion for the timer, timer not reset on manual change (`hero-slider.tsx:40-46`).

---

## 4. P2: risk and hardening

1. Hard-coded fallback secret `PAYLOAD_SECRET || 'dania-artwork-secure-secret-placeholder-…'` (`payload.config.ts:75`) and a fallback database address on the old port 5432 (`:82`). A missing variable in production silently uses a public secret. `.env.example:5` also holds a guessable secret.
2. `next.config.mjs:6-17`: image proxy allows any `https` host and `http://localhost` in production; no security headers (CSP, frame, HSTS, referrer).
3. No auth/API hardening in Payload config: no CORS/CSRF, secure cookies, GraphQL complexity cap, or maximum page size on public collections.
4. Customer sign-up is open (`Customers.ts:15`, `create: () => true`) with no rate limit, verification or any customer UI, so it only adds spam accounts.
5. Reviews: anyone can create unlimited, unlimited-length reviews (`Reviews.ts:13`).
6. Users default role is `admin` (`Users.ts:28`); assistants can edit bank details, discounts and shipping fees.
7. `internalWorkshopNotes` has no field-level read restriction (`Orders/index.ts:164-170`); checkout never sets `customer`, so "my orders" is unfinished.
8. Rate limiter trusts spoofable headers and shares one bucket (`'unknown'`) when no header is present, so 10 orders per 10 minutes could block the whole shop on a direct deploy (`rate-limit.ts:17-21`).
9. Search route has no rate limit and does not escape `%`/`_`, plus a hard-coded English error (`api/search/route.ts:75-80`).
10. Public read of variants (stock, price override, SKU), hidden categories and inactive product types (`ProductVariants.ts:12` and others).
11. A custom link can be `javascript:` (staff only) (`get-link-href.ts:40`); Instagram `postUrl` unvalidated.
12. Order confirmation page has no `noindex` though it shows name, address and phone (`order-success/[id]/page.tsx`).
13. Whole product document at depth 2 is sent to the product form and gallery (`products/[slug]/page.tsx:108, 173`).
14. `sharp` is missing: image sizes (thumbnail, card, hero) are never generated, so all images are served full size. `public/media` is 28 MB with 2 MB JPGs and an 8 MB PNG.
15. `format-slug.ts:7` strips all non-ASCII, so an Urdu title produces an empty slug that collides.
16. `revalidateTag` calls do nothing (no cached fetches; every page is `force-dynamic`); `totalSales` update is a non-atomic read-then-write (`updateProductSalesTotals.ts:30-32`).
17. `layout.tsx:36` `force-dynamic` plus 6 queries per request on every page.
18. Pages that look at the first shipping method assume it is Standard.
19. `pnpm-workspace.yaml` `allowBuilds:` is not the standard pnpm key and `sharp` is not even a dependency.
20. `docker-compose.yml`: default database password `postgres` (bound to 127.0.0.1 only), image `postgres:18` not pinned further.
21. `.gitignore` does not cover `*.dump`, `*.sql`, `package-lock.json`, or script scratch folders.
22. `tsconfig.json` includes the `scripts/` folders, so one-off scripts are type-checked with the app.

---

## 5. P3: hard-coded text, accessibility and cleanup

**Hard-coded user-facing text (breaks the CMS-text rule)**
- Metadata fallbacks and brand names in `layout.tsx:46-52`, `shop/page.tsx:20-22`, `category/[slug]/page.tsx:27-29`, `types/[slug]/page.tsx:27-29`, `products/[slug]/page.tsx:34-37` (two different brand names are used: "Dania Artwork" and "Dania's Paint Brush").
- `order-success/[id]/page.tsx`: `'Order Confirmed'`, a WhatsApp fallback sentence, and raw status words shown to customers ("in crafting queue", "cod (unpaid)"); the chosen variant is stored but never shown.
- `hero-slider.tsx:172-189`: "Go to slide", "Previous slide", "Next slide".
- `newsletter-section.tsx:42` (unreachable file).
- Block schemas pre-fill English/uppercase defaults (Instagram, Testimonials, ContactSection).
- Prep-day defaults `3` to `7` shown to customers (`cart/page.tsx:79`, `CartDrawer.tsx:134`, `ProductPurchaseForm.tsx:115`); JSON-LD uses `priceCurrency: 'PKR'` instead of the CMS currency.
- Footer social `aria-label`s are brand names (acceptable).

**Accessibility**
- Checkout labels are not tied to their inputs (`htmlFor`/`id`); radio groups lack `fieldset`/`legend` (`checkout/page.tsx:260-640`).
- No focus trap or focus return in the cart drawer and mobile menu; Escape does not close the mobile menu.
- Wordmark link can have no name; two unlabeled `nav` landmarks; no skip-to-content link.
- Icon-only buttons lose their name if a CMS label is empty (review pause, quantity steppers).
- Instagram photo links have no accessible name and open in a new tab.
- FAQ accordion button lacks `aria-controls`/region; its hover class never applies.
- Several blocks emit their own `h1`; heading levels skip (h3 with no h2, h2 then h4).
- Mosaic tile link may have no name; review-marquee duplicates stay focusable.
- Checkout line list lacks `data-lenis-prevent`.
- Contact form's hidden spam-trap input shows as "unlabelled" in automated checks; that is intentional.

**Design-rule drift**
- Several blocks use their own heading classes (non-italic `font-serif font-normal`) instead of `hero-title/page-title/section-title` (`hero-slider.tsx:124`, `promo-split-banner.tsx:85`, `category-grid.tsx:55`, `testimonials.tsx:37`, `image-text-section.tsx:51,104`, `rich-text-section.tsx:49`).
- Promo banner accent colours are off-palette pastels (`#C5B3D3`, `#F5CBCB`, `#FFE2E2`) and mislabelled in the admin ("Olive Green", etc.); white text on pink without an image has very low contrast (`promo-split-banner.tsx:43-85`).
- Off-token colours in testimonials, review cards and the card text.

**Dead or broken CSS classes**
- Tailwind v4 names that do nothing in v3: `scale-108`, `shadow-2xs`, `shadow-xs`, `outline-hidden` (`category-grid.tsx:137,148`, `instagram-section.tsx:71`, `testimonials.tsx:51`, `newsletter-section.tsx:52`).
- Unused: `.btn-outline`, `.no-scrollbar`, `section-divider`, `surface.white` token that points at an undefined variable (`tailwind.config.ts:17`); duplicate `overflow-x` lines in `globals.css:30-35`.

**Dead code**
- Newsletter block and component: not registered and no rows in the database, so the "no newsletter" rule holds, but it is a fake form (sends nothing).
- `Header` `navigationItems` prop never passed; `removeItems` never used; `isCustomer` unused imports; duplicate label pairs in Store Settings; legacy `cta/buttonLabel/internalDoc` fallbacks in several blocks; `Orders.paymentMethod` still lists Stripe/Safepay.
- `HomepageLayout` global holds only the 8 old blocks; the new blocks only work through a `home` page.
- Repeated price rule in 4 places; `category` and `types` pages query twice per request (no `cache()`).

---

## 6. Scripts (one-off, none of these should be run again)

| File | What it does | Safe to re-run? |
|---|---|---|
| `src/scripts/seed-reference-home.ts` | Demo homepage blocks, `SAMPLE10` coupon | Mostly (exits if the hero exists). Keep, it is in CLAUDE.md |
| `src/scripts/seed-reference-match.ts` | Fills hero, mosaic, placeholders | Partly: overrides hero image, writes "Placeholder" text into every product's empty details/care, turns the announcement off |
| `src/scripts/seed-daniaspaintbrush.ts` | Old seed | **No**: recreates the deleted categories, resets 16 products (price 2000, stock 5), overwrites settings, header, footer, deletes a product by slug |
| `src/scripts/seed-homepage.ts` | Old homepage seed | **No**: recreates 4 old categories, overwrites homepage layout, adds a newsletter block |
| `src/scripts/seed-navigation.ts` | Navigation seed | **No**: overwrites the menu (this is where "Hot" came from) |
| `src/scripts/seed-pages.ts` | 7 core pages | **No**: resets the homepage to old blocks |
| `src/scripts/update-cms-pages.ts` | FAQs, contact, policies | **No**: crashes on a `faqs` collection that does not exist |
| `src/scripts/migrate-to-rich-text-field.ts` | Policy pages | **No**: overwrites edited text |
| `scripts/convert-to-sentence-case.ts` | Rewrites globals, pages, categories, types | **No** |
| `scripts/migrate-labels-and-quad-grid.ts` | Raw SQL, hard-coded row ids | **No**: password `123456` and port 5432 fallback; ids 6/7/10/12 now point at the wrong categories |
| `scripts/migrate-shop-catalog-labels.ts` | Raw SQL, overwrites shop page title/SEO | **No**: same password fallback |
| `scripts/upload-and-assign-product-images.ts` | Image import to product ids 2-17 | **No**: source folder is gone |

Recommendation: delete all except the two reference seeds.

---

## 7. Config, docs and repository

- `CLAUDE.md` is out of date: the "serious security problems" and "variant and express shipping not sent" bullets are no longer true; it does not warn about the dangerous scripts; it lists no `scripts/` or `docs/`.
- `docs/HANDMADE_ECOMMERCE_ARCHITECTURE_V1/V2/V3.md` (326 KB): plan features that do not exist (rule engine, attribute engine, Neon, Meilisearch, Postgres 16, newsletter block). Keep V3 as "historical" or remove.
- Large tracked files: `reference-image.png` (5 MB), `public/media/Edited_1795361810250.png` (8 MB, unreferenced). `reference-design.mp4` and `DESIGN.md` are untracked and superseded.
- `package.json`: `lint` script but no ESLint config; no `test`/`typecheck` scripts; `pg` imported by two scripts but not listed; exact pins for `react`, `react-dom`, `next` while the rest use carets; no `packageManager` field.
- `src/payload.config.ts` has no `sharp` (see P2-14).

---

## 8. File-by-file status

Legend: **OK** = read in full, nothing wrong found. Numbers refer to the items above (B = P0, then P1/P2/P3 numbers by section).

**API routes** (`src/app/api`)
- `checkout/create-order/route.ts`: B1 (server side of the id check), B2, B3, B9, P1-13/14/16, P2-8
- `checkout/validate-coupon/route.ts`: P1-17
- `checkout/shipping/route.ts`: OK (assumes the first method is Standard, P2-18)
- `contact/route.ts`: OK (limiter caveat P2-8)
- `search/route.ts`: P2-9
- `webhooks/stripe/route.ts`: B4
- `webhooks/safepay/route.ts`: B4
- `(payload)/api/[...slug]`, `graphql`, `layout.tsx`, `admin` page: OK (generated)

**Storefront pages** (`src/app/(storefront)`)
- `layout.tsx`: B5, P1-36, P2-17, P3 hard-coded metadata
- `template.tsx`: OK
- `page.tsx`: B10
- `[slug]/page.tsx`: P1-35
- `cart/page.tsx`: P1-2, P3 text
- `cart/layout.tsx`: P1-35
- `checkout/page.tsx`: P1-6/7/8/9/10/11/12, P3 a11y
- `order-success/[id]/page.tsx`: P2-12, P3 text
- `products/[slug]/page.tsx`: P1-29/30, P2-13, P3 text
- `shop/page.tsx`, `category/[slug]/page.tsx`, `types/[slug]/page.tsx`: P3 hard-coded metadata, double queries
- `error.tsx`: P1-32; `not-found.tsx`: P3 (no root 404 page for deep unmatched URLs); `global-error.tsx`: P1-32

**Shopping UI** (`src/components`)
- `product/ProductPurchaseForm.tsx`: B1, B2, P1-18
- `product/ProductCard.tsx`: P1-1, P1-5
- `product/ProductGrid.tsx`: OK
- `product/ProductGallery.tsx`: P1-28
- `product/CatalogView.tsx`: B5 (labels), P1-19/23/24
- `product/CatalogSidebar.tsx`: P1-20/21/22
- `product/card-data.ts`: P1-5 (missing fields)
- `layout/Header.tsx`: P1-25/26/27, P3 a11y
- `layout/Footer.tsx`: OK (brand aria-labels only)
- `layout/CartDrawer.tsx`: B2, P1-2, P3 a11y
- `layout/AnnouncementBar.tsx`: P1-33
- `ui/Select.tsx`: OK (edge P1-22); `ui/Collapse.tsx`: OK; `ui/AnimatedDetails.tsx`: OK
- `animation/GsapReveal.tsx`: P1-44

**CMS blocks** (`src/components/cms`)
- Issues: `product-showcase.tsx` (B6), `faq-accordion.tsx` (B7), `rich-text-section.tsx` (P1-37), `category-grid.tsx` (P1-38), `featured-products.tsx` (P1-39), `product-spotlight.tsx` (P1-40), `spotlight-buy.tsx` (P1-41), `image-text-section.tsx` (P1-42), `contact-form.tsx` (P1-43), `hero-slider.tsx` (P1-45, P3), `statement-text.tsx` (P1-44), `promo-split-banner.tsx` (P3 colour, tokens), `testimonials.tsx` (P3), `review-carousel.tsx` (P3), `instagram-section.tsx` (P3), `FaqAccordionClient.tsx` (P3), `category-mosaic.tsx` (P3), `newsletter-section.tsx` (dead)
- OK: `component-generation.tsx`, `editorial-hero.tsx`, `benefit-cards.tsx`, `faq-panel.tsx`, `contact-section.tsx`, `product-spotlight.tsx` (apart from the item above)

**Data layer**
- Collections: `Orders` (P2-7, P1-16), `Customers` (P2-4), `Reviews` (P2-5), `Users` (P2-6), `Discounts` (P1-15), `ProductVariants`/`Categories`/`ProductTypes` (P2-10), `Products` (OK, `costPrice` protected), `ContactMessages` (OK), `Media` (P2-14), `Pages`, `Tags`, `Testimonials`, `ShippingMethods`, `AttributeGroups`, `ProductAttributes` (OK)
- Globals: `StoreSettings` (B5), `HomepageLayout` (legacy), `Navigation`, `Header`, `Footer`, `AnnouncementBar`, `SEOSettings` (OK)
- `payload.config.ts` (P2-1, 3, 14); hooks `revalidateProduct`, `updateProductSalesTotals` (P2-16)
- `lib/`: `auth-utils`, `cms`, `use-presence`, `checkout/pricing`, `checkout/coupon-messages`, `utils`, `fields/link.ts`: OK; `rate-limit` (P2-8); `format-slug` (P2-15); `get-link-href` (B8, P2-11)
- `store/useCartStore.ts`: B2, P1-2/3/4
- `providers/LenisProvider.tsx` (P1-31), `StoreSettingsProvider.tsx` (B5)
- Migrations: all `up` statements additive; checked consistent with the schema; baseline and reference_redesign read partly
- Block schemas (`src/blocks/*/config.ts`, 19): 17 match their components; `ProductShowcase` (B6) and `FaqAccordion` (B7) do not; `NewsletterBar` is unregistered

**Styles and config**
- `style.css`, `globals.css`, `theme.css`, `tailwind.config.ts`: P3 dead classes and token drift
- `next.config.mjs`: P2-2; `package.json`, `tsconfig.json`, `pnpm-workspace.yaml`, `docker-compose.yml`, `.gitignore`, `.env.example`: P2-19 to 22, section 7
- `docs/*`, `CLAUDE.md`: section 7
- `src/scripts/*`, `scripts/*`: section 6

---

## 9. Suggested order of work

1. **Today:** B1 (checkout id), B2, B3, B5 (bank details), B4 (delete or secure the webhooks), B8 (menu link and favicon).
2. **Before real orders:** B9 stock, P1-6/7/8 checkout recovery, P2-1 secret fallback, P2-3 auth hardening, P1-5 card quick-add, P1-1/2/3/4 cart model, P2-14 `sharp`.
3. **Soon:** B6, B7, B10, pagination, mobile menu sub-links, keyboard access, `ChunkLoadError` handling.
4. **Cleanup:** delete the 10 stale scripts, outdated docs and dead block files; update `CLAUDE.md`; fix the dead CSS classes and hard-coded text.
