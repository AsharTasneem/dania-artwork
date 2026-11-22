# Comprehensive Architecture & Engineering Blueprint (V2)
## Next-Gen Headless E-Commerce Platform for Handmade Artwork, Crafts & Made-to-Order Creations

- **Project Name:** Dania Artwork & Handmade Crafts Store
- **Document Identifier:** `HANDMADE_ECOMMERCE_ARCHITECTURE_V2.md`
- **Revision:** Version 2.0 (Production Engineering Architecture)
- **Target Tech Stack:** Next.js 15 (App Router, Server Components, TypeScript) + Payload CMS 3.x (Native Embedded Engine, PostgreSQL / Drizzle ORM) + Tailwind CSS
- **Status:** Approved Architecture Plan — Ready for Phased Implementation

---

## Table of Contents

1. [Executive Summary & V2 Architectural Vision](#1-executive-summary--v2-architectural-vision)
   - 1.1 Project Mission & Handmade Commerce Dynamics
   - 1.2 Evolution from V1 to V2 Architecture
   - 1.3 Core Engineering Principles
2. [Reference Image & Visual Design System Deconstruction](#2-reference-image--visual-design-system-deconstruction)
   - 2.1 Visual Anatomy of the Reference Asset
   - 2.2 Design System Tokens (Color, Typography, Shadows, Spacing)
   - 2.3 Micro-Interactions, Aspect Ratios & Card Specifications
   - 2.4 Responsive Breakpoint System & Mobile Choreography
3. [Payload CMS 3.x Core Architecture & Next.js Unification](#3-payload-cms-3x-core-architecture--nextjs-unification)
   - 3.1 The Embedded App Router Paradigm (`src/app/(payload)`)
   - 3.2 In-Memory Local API vs. Public REST / GraphQL
   - 3.3 Database Engine: PostgreSQL via Drizzle ORM
   - 3.4 Automated TypeScript Type Generation (`payload generate:types`)
4. [Dynamic CMS Records vs. Code-First Schemas: The Extensibility Paradigm](#4-dynamic-cms-records-vs-code-first-schemas-the-extensibility-paradigm)
   - 4.1 The Fundamental Distinction: Schema vs. Data
   - 4.2 Why Arbitrary Schema Generation via Admin is an Anti-Pattern
   - 4.3 The Meta-Data Architecture: Achieving Total Runtime Autonomy
5. [Complete Payload CMS Collections & Globals Architecture](#5-complete-payload-cms-collections--globals-architecture)
   - 5.1 Product & Catalog Collections
   - 5.2 E-Commerce & Transactional Collections
   - 5.3 Content, Editorial & Navigation Collections
   - 5.4 Payload Globals (Site-Wide Singletons)
6. [Dynamic Product Types & Dynamic Product Attributes Architecture](#6-dynamic-product-types--dynamic-product-attributes-architecture)
   - 6.1 The Attribute Modeling Challenge
   - 6.2 Data Model: `ProductTypes`, `AttributeGroups`, and `ProductAttributes`
   - 6.3 Supported Attribute Types & Options Matrix
   - 6.4 Storage Model: Structured JSONB with Type Validation Hooks
   - 6.5 Dynamic Admin UI Rendering & Field-Level Hooks
   - 6.6 Limitations & Developer Boundary
7. [Dynamic Product Categories & Hierarchical Taxonomies](#7-dynamic-product-categories--hierarchical-taxonomies)
   - 7.1 Hierarchical Tree Architecture (Self-Referencing Adjacency List)
   - 7.2 Multi-Type Association & Product Assignment
   - 7.3 Frontend Category Landing Pages, Breadcrumbs & Faceted Filtering
8. [Dynamic Collections & Rule-Based Merchandising Engine](#8-dynamic-collections--rule-based-merchandising-engine)
   - 8.1 Manual Curation Mode (Drag-and-Drop Ordered Products)
   - 8.2 Rule-Based Dynamic Engine (JSON Query Evaluation)
   - 8.3 "Best Sellers" / "Most Selling": Real Order Aggregate Pipeline
   - 8.4 "Hot Offers": Active Discounts, Minimum Percentages & Auto-Expiry
   - 8.5 "New Arrivals", "Featured", and "Price Bracket" Rules
   - 8.6 Rule Execution, Caching, and Homepage Deployment Without Code
9. [Dynamic Products Architecture](#9-dynamic-products-architecture)
   - 9.1 Master Product Schema Specification
   - 9.2 Ready-to-Ship vs. Made-to-Order Inventory Logic
   - 9.3 Customization Prompts, Inscription Constraints & Reference Uploads
   - 9.4 Product Variations Matrix (Combinations, Overrides, Stock)
   - 9.5 Lifecycle States: Draft, Published, Sold Out, Archived
10. [CMS-Driven Frontend Layout & Component Rendering](#10-cms-driven-frontend-layout--component-rendering)
    - 10.1 Centralized Component Registry (`component-generation.tsx`)
    - 10.2 Block Mapping, Unknown Block Fallbacks & Type Guards
    - 10.3 Master Block Catalog (Hero, Banners, Quad Grid, Showcases, etc.)
    - 10.4 `HomepageLayout` Global Architecture
    - 10.5 Content Page Builder (`Pages` Collection) & Landing Page Templates
11. [Recommended Frontend Codebase Directory Structure](#11-recommended-frontend-codebase-directory-structure)
    - 11.1 Complete Production Monorepo Directory Tree
    - 11.2 Directory Responsibilities & Separation of Concerns
12. [Dynamic Routing, Rendering Paradigms & Data Fetching](#12-dynamic-routing-rendering-paradigms--data-fetching)
    - 12.1 Storefront Route Inventory & Server Component Data Fetching
    - 12.2 Next.js Data Cache, ISR, and Tag-Based Revalidation (`revalidateTag`)
    - 12.3 Pagination, Sorting, Search, and URL State Synchronization
13. [Global Site Controls: Header, Navigation, Footer & Store Settings](#13-global-site-controls-header-navigation-footer--store-settings)
    - 13.1 Dynamic Multi-Level Navigation & Mega-Menu Management
    - 13.2 Announcement Bar with Scheduling & Dismissal Logic
    - 13.3 Editorial 4-Column Footer & Social Profile Hub
    - 13.4 Store Settings Global (Currency, Tax, Contact, WhatsApp Support)
14. [Handmade E-Commerce Workflows & Workshop Fulfillment Mechanics](#14-handmade-e-commerce-workflows--workshop-fulfillment-mechanics)
    - 14.1 Custom Art Commission Pipeline & Customer Reference Ingestion
    - 14.2 Preparation Time Window Calculation for Mixed Carts
    - 14.3 Workshop Fulfillment State Machine & Kanban Dashboard
    - 14.4 Multi-Channel Customer Notifications (Email, WhatsApp, SMS)
    - 14.5 Return, Cancellation, and Refund Management
15. [Payment Gateways & Financial Settlement Strategy](#15-payment-gateways--financial-settlement-strategy)
    - 15.1 Domestic Pakistan Gateways (Safepay, Paymob, COD with OTP, Raast/IBFT)
    - 15.2 Cross-Border International Gateways (Merchant of Record / Stripe)
    - 15.3 Multi-Gateway Router & Webhook Signature Idempotency
16. [Security, Validation, and Access Control](#16-security-validation-and-access-control)
    - 16.1 Multi-Tier Role-Based Access Control (RBAC)
    - 16.2 Field-Level Access Control & Financial Mutation Immutability
    - 16.3 PCI-DSS SAQ-A Compliance & Secret Isolation
    - 16.4 Input Validation (Zod), Rate Limiting, and Bot Defense
17. [Performance, Query Optimization & Scalability Engineering](#17-performance-query-optimization--scalability-engineering)
    - 17.1 PostgreSQL Indexing Strategy & Foreign Key Constraints
    - 17.2 Relationship Depth Optimization & Payload Query Pagination
    - 17.3 Media Storage Pipeline: Cloudflare R2 + Next.js Image Optimization
    - 17.4 Disaster Recovery & Automated Encrypted Database Backups
18. [Hosting, Infrastructure & Multi-Environment Deployment](#18-hosting-infrastructure--multi-environment-deployment)
    - 18.1 Multi-Environment Architecture: Local, Staging, and Production
    - 18.2 Option 1 (Recommended): Dedicated Ubuntu VPS with PM2, Nginx, and Postgres
    - 18.3 Option 2 (Managed Serverless): Vercel Pro + Neon Postgres + Cloudflare R2
    - 18.4 Real-World Infrastructure Cost Estimation Table
19. [Complete Database & Relationship Architecture](#19-complete-database--relationship-architecture)
    - 19.1 Complete Entity Relationship Diagram (Mermaid ERD)
    - 19.2 Master Catalog of Collections & Globals
20. [Admin Dashboard User Experience: Step-by-Step Non-Technical Workflows](#20-admin-dashboard-user-experience-step-by-step-non-technical-workflows)
    - Workflow A: Create a New Product Type with Custom Attributes
    - Workflow B: Create a Made-to-Order Handmade Product
    - Workflow C: Create a Dynamic "Hot Offers" Collection
    - Workflow D: Create an Automated "Best Sellers" Collection
    - Workflow E: Reorder, Add, or Remove Homepage Sections
    - Workflow F: Create an Editorial Brand Story Page Using the Block Builder
21. [12-Phase Implementation Roadmap](#21-12-phase-implementation-roadmap)
22. [Critical Architectural Boundaries & Operational Limitations](#22-critical-architectural-boundaries--operational-limitations)
    - 22.1 What the Store Owner Can Do Autonomously vs. What Requires a Developer
    - 22.2 Architectural Safeguards Against Administrative Degradation

---

## 1. Executive Summary & V2 Architectural Vision

### 1.1 Project Mission & Handmade Commerce Dynamics

**Dania Artwork & Handmade Crafts** is a digital boutique dedicated to the presentation and sale of bespoke, artisanal creations. The product catalog spans multiple distinct creative disciplines:
- **Canvas Paintings & Fine Art:** Unique 1-of-1 original artworks, stretched canvas pieces, framed miniature prints, and custom portrait commissions.
- **Crochet Items:** Hand-knitted wearables, amigurumi plush toys, tote bags, floral crochet bouquets, and home decor throws.
- **Pipe Cleaner Crafts:** Highly delicate sculpted floral bouquets, miniature animal figurines, decorative wreaths, and festive ornaments.
- **Handmade Accessories & Resin Jewelry:** Epoxy floral bookmarks, resin jewelry, hair accessories, and hand-molded clay trinkets.
- **Personalized & Made-to-Order Gifts:** Handcrafted gift boxes featuring personalized calligraphy cards, custom color themes, and custom-inscribed keepsakes.

The operational reality of a handmade crafts business diverges sharply from industrial drop-shipping or mass retail:
1. **Hybrid Inventory:** Products alternate between **Ready-to-Ship** (physical stock on hand; often a single unique item) and **Made-to-Order** (created on demand upon receiving payment, requiring strict preparation windows).
2. **Deep Customization Requirements:** Customers frequently require personalized inscriptions, custom dimensions, specific color palette requests, or need to upload reference photographs.
3. **Dynamic Artisanal Expansion:** As the artisan develops new craft competencies (e.g., stained glass, needle felting, ceramic pottery), the platform must allow the introduction of new craft types with custom specifications **without requiring software developer intervention, database migrations, or code deployments**.

---

### 1.2 Evolution from V1 to V2 Architecture

The V1 architecture laid the high-level groundwork and compared monolithic legacy CMSs with modern decoupled engines. The **V2 Architecture** makes significant refinements:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       ARCHITECTURAL EVOLUTION: V1 -> V2                     │
├───────────────────────────────┬─────────────────────────────────────────────┤
│ Architectural Dimension       │ V2 Refinement & Deep Engineering            │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **CMS Focus**                 │ **100% Payload CMS 3.x native integration.**│
│                               │ All legacy platform comparisons removed.    │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Dynamic Product Attributes**│ Replaced flat JSON fields with a complete   │
│                               │ relational metadata model: `AttributeGroups`│
│                               │ and `ProductAttributes` with typed storage. │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Best Sellers & Metrics**    │ Eliminated manual/fake sales numbers.       │
│                               │ Engineered an automated aggregate pipeline  │
│                               │ recalculating sales from completed orders.  │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **CMS-Driven Page Builder**   │ Fully codified Centralized Component        │
│                               │ Registry (`component-generation.tsx`) with  │
│                               │ polymorphic block schemas for all pages.    │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Handmade Order Lifecycle**  │ Codified a workshop Kanban state machine    │
│                               │ with custom file uploads, prep calculations,│
│                               │ and multi-channel customer dispatch alerts. │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Dynamic Collections Engine**│ Formalized a JSON Logic rule engine with    │
│                               │ dynamic operators (`equals`, `gt`, `in`).   │
└───────────────────────────────┴─────────────────────────────────────────────┘
```

---

### 1.3 Core Engineering Principles

1. **Schema-as-Code, Data-as-Runtime:** Payload schemas are defined in strictly typed TypeScript. However, all categories, product types, attribute groupings, dynamic collections, and layout compositions are managed at runtime by the store owner as database records.
2. **Zero-HTTP Server Component Rendering:** By embedding Payload 3.x inside Next.js 15, React Server Components query the PostgreSQL database directly via Payload's **Local API**, delivering sub-15ms data access with zero serialization or HTTP network overhead.
3. **Design Fidelity:** The public storefront adheres strictly to the aesthetic, typography, and layout rhythm of the reference design ([reference-image.png](file:///d:/dania-artwork-website/reference-image.png)), avoiding arbitrary visual deviations.

---

## 2. Reference Image & Visual Design System Deconstruction

### 2.1 Visual Anatomy of the Reference Asset

A detailed spatial and typographic analysis of [reference-image.png](file:///d:/dania-artwork-website/reference-image.png) (inspired by the *Soul & Lane* aesthetic) reveals an editorial, calm, and artisanal atmosphere.

```
+-----------------------------------------------------------------------------------------+
|  TOP UTILITY / ANNOUNCEMENT BAR: Sale | Shop | Our Story | Customers | Blog   FAQ | Contact | [Cart: 0]
+-----------------------------------------------------------------------------------------+
|                                  [ soul & lane / Dania Artwork ]                        |
|                                       (Botanical Leaf Logo)                             |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|   HERO SLIDER: "IN TUNE WITH THE ARTS"                                                  |
|   - Earthy, warm neutral background with botanical/wooden craft imagery                 |
|   - Editorial serif display heading ("IN TUNE WITH THE ARTS")                           |
|   - Solid warm tan/ochre call-to-action button: [ SHOP NOW ]                            |
|   - Slider arrow navigation (left/right) + bottom pagination dots                       |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
|                                            |                                            |
|   PROMO SPLIT BANNER 1                     |   PROMO SPLIT BANNER 2                     |
|   - Image: Artisanal cards in wooden tray  |   - Image: Knitted throw in wicker basket  |
|   - Accent: Olive Green Background Box     |   - Accent: Warm Neutral Light Grey Box    |
|   - Tagline: "- NEW ARRIVALS -"            |   - Tagline: "- SALE -"                    |
|   - Headline: "SUMMER 18 COLLECTIONS"      |   - Headline: "UP TO 70% OFF"              |
|   - Button: Outlined [ SHOP NOW ]          |   - Button: Solid Charcoal [ SHOP NOW ]    |
|                                            |                                            |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|   2x2 CATEGORY QUAD GRID (Clean editorial lifestyle imagery with centered white tags)   |
|   +---------------------------------------+---------------------------------------+     |
|   | [Image: Knitted throws & pillows]     | [Image: Wooden shelves & plants]      |     |
|   | Label: [ THROWS + PILLOWS ]           | Label: [ HOME DECOR ]                 |     |
|   +---------------------------------------+---------------------------------------+     |
|   | [Image: Bedspreads & framed art]      | [Image: Wooden crates & bathroom decor|     |
|   | Label: [ QUILTS ]                     | Label: [ ORGANIZATION ]               |     |
|   +---------------------------------------+---------------------------------------+     |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|   MOST POPULAR PRODUCTS (Section Title: Centered, Tracked, Uppercase Sans-Serif)        |
|   - 4-Column Grid, 2 Rows (8 items total)                                               |
|   - Clean white product cards with ample breathing room & subtle borders                |
|   - Corner Status Badges: Top-Left "Sale" (warm coral) or "New" (olive green)           |
|   - Titles: Tracked uppercase sans-serif (e.g. "WOOD & BAMBOO GRID BASKET")             |
|   - Pricing: Strikethrough original + bold sale price (e.g., "$104  $79") or range     |
|   - Micro-interaction: Hover reveals a full-width dark charcoal [ ADD TO CART ] button  |
|   - Bottom Centered Action: Solid Dark Charcoal [ DISCOVER ALL ]                        |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|   COMMUNITY & SOCIAL: "COMMUNITY" / "SHOP OUR INSTAGRAM @SOULANDLANE"                   |
|   - 5-Column x 2-Row responsive image grid displaying real customer lifestyle photos    |
|   - Dark overlay with centered Instagram camera icon on hover                           |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
|   NEWSLETTER STRIP: "SUBSCRIBE TO GET NEWS AND UPDATES TO YOUR INBOX EVERY WEEK"        |
|   - Centered horizontal layout: Uppercase prompt + white text field + Tan [ SIGN UP ]   |
+-----------------------------------------------------------------------------------------+
|   FOOTER (4 Columns):                                                                   |
|   [1. Brand & Support]   [2. Soul & Lane / Store] [3. Customer Service] [4. Social]     |
|   - Logo & phone/email   - Home, Shop, Story, etc - Cart, Shipping, FAQ - Twitter, IG, |
|                                                                         Pinterest, etc  |
+-----------------------------------------------------------------------------------------+
```

---

### 2.2 Design System Tokens (Color, Typography, Shadows, Spacing)

These tokens map directly to Tailwind CSS variables configured in `src/styles/theme.css`:

```css
:root {
  /* Canvas & Neutral Backgrounds */
  --color-canvas-bg: #FBF9F5;          /* Warm alabaster canvas */
  --color-surface-white: #FFFFFF;      /* Clean card surface */
  --color-surface-subtle: #F3EFE6;     /* Cream background for promo boxes */
  --color-surface-overlay: #EBE6DA;    /* Divider & input field background */

  /* Text & Typographic Hierarchy */
  --color-text-primary: #2B2A27;       /* Soft charcoal (never harsh #000) */
  --color-text-secondary: #767267;     /* Warm muted grey for subtext */
  --color-text-muted: #A39E93;         /* Placeholder text & inactive dots */

  /* Artisanal Brand Accents */
  --color-accent-tan: #B89658;         /* Warm ochre gold (Hero CTA, Newsletter button) */
  --color-accent-tan-hover: #A08249;   /* Darker ochre on interaction */
  --color-accent-olive: #7B8A64;       /* Sage/Olive green ("New" badge, promo box) */
  --color-accent-coral: #C96A53;       /* Terracotta/Coral ("Sale" badge, alert banner) */
  --color-accent-charcoal: #2D2D2D;    /* Deep slate (Primary buttons, footer links) */
  --color-accent-charcoal-hover: #1A1A1A;

  /* Borders & Dividers */
  --color-border-subtle: #E8E3D7;      /* Clean 1px divider lines */
  --color-border-strong: #D1C9B8;      /* Active input border */

  /* Typography Families */
  --font-serif-display: "Cormorant Garamond", "Playfair Display", Georgia, serif;
  --font-sans-body: "Plus Jakarta Sans", "Inter", -apple-system, sans-serif;

  /* Spatial Scale */
  --spacing-section-desktop: 96px;     /* Vertical breathing room */
  --spacing-section-mobile: 56px;
  --max-content-width: 1320px;
}
```

#### Typographic Scale & Rules:
- **Hero Display Heading (`h1`):** `font-serif`, 52px–64px (`text-5xl md:text-6xl`), uppercase, tracking-widest (`tracking-[0.15em]`), line-height 1.15.
- **Section Headers (`h2`):** `font-sans`, 18px–20px (`text-lg md:text-xl`), uppercase, heavy tracking (`tracking-[0.2em]`), font-semibold. Example: `"MOST POPULAR PRODUCTS"`.
- **Card Titles (`h3`):** `font-sans`, 13px–14px (`text-xs md:text-sm`), uppercase, tracking-wider (`tracking-[0.1em]`), font-medium.
- **Price Display:** `font-sans`, 14px–15px (`text-sm`), regular weight for original price (`line-through text-stone-400`), font-semibold for active price (`text-stone-900`).
- **Pill / Button Labels:** `font-sans`, 11px–12px (`text-xs`), uppercase, tracking-widest (`tracking-[0.15em]`), font-medium.

---

### 2.3 Micro-Interactions, Aspect Ratios & Card Specifications

```
┌─────────────────────────────────────────────────────────────┐
│                      PRODUCT CARD SPEC                      │
├─────────────────────────────────────────────────────────────┤
│  [Corner Badge: "Sale" / "New"] (Padded 6px 12px, Absolute) │
│                                                             │
│                                                             │
│                    PRODUCT IMAGE (1:1 Ratio)                │
│                 Clean Neutral Studio Backdrop               │
│               Hover: Scale 103% (Duration 400ms)            │
│                                                             │
│                                                             │
│  [ADD TO CART BUTTON (Full Width, Slate #2D2D2D)]           │
│  (Hidden on mobile/idle; Slides UP 100% on desktop hover)   │
├─────────────────────────────────────────────────────────────┤
│  PRODUCT TITLE: "WOOD & BAMBOO GRID BASKET" (Tracked)      │
│  PRICING: "$104  $79" or "$30 - $40"                        │
└─────────────────────────────────────────────────────────────┘
```

1. **Card Border & Elevation:** Crisp 1px solid border (`--color-border-subtle`). On mouse hover, the card gains a soft ambient glow: `box-shadow: 0 12px 30px -8px rgba(43, 42, 39, 0.08)`.
2. **Image Aspect Ratios:**
   - Product Card Thumbnails: Strictly **1:1 square** (`aspect-square`), object-cover or object-contain on clean `#FBF9F5` backgrounds.
   - Category Quad Grid Images: **4:3 landscape** or **1:1 square**, cropped to focus on lifestyle staging.
   - Hero Slider Banners: **16:7 widescreen** desktop (`1920x840px`), **4:5 portrait** on mobile devices.
   - Promo Split Banners: **16:9** or **1:1** ratio containers.
3. **Button Hover States:**
   - Solid Buttons (`--color-accent-tan` or `--color-accent-charcoal`): Darken background by 8%, shift text up by 1px with smooth transition.
   - Outlined Buttons: Fill background on hover (`bg-white text-stone-900 transition-colors duration-300`).

---

### 2.4 Responsive Breakpoint System & Mobile Choreography

| Screen Width | Tailwind Token | Header Layout | Category Grid | Product Showcase | Instagram Grid |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `< 640px` (Mobile) | Default | Logo centered, Hamburger left, Cart right | 1 Column Stack | 2 Columns (Compact) | 2 Columns Grid |
| `640px - 1023px` (Tablet) | `md:` | Logo centered, Links collapsed | 2x2 Quad Grid | 2–3 Columns | 3–4 Columns |
| `>= 1024px` (Desktop) | `lg:` | Full 3-segment desktop navigation | 2x2 Quad Grid | 4 Columns (2 Rows = 8 items) | 5x2 Grid |
| `>= 1280px` (Wide) | `xl:` | Centered inside `max-w-[1320px]` container | 2x2 Quad Grid | 4 Columns (Spacious `gap-8`) | 5x2 Grid |

---

## 3. Payload CMS 3.x Core Architecture & Next.js Unification

### 3.1 The Embedded App Router Paradigm (`src/app/(payload)`)

In Payload CMS 3.x, Payload is not a separate application or external microservice. It is compiled directly into the Next.js App Router using route groups:

```
src/app/
├── (payload)/                         # Payload CMS Backend & Admin Engine
│   ├── admin/
│   │   └── [[...segments]]/
│   │       └── page.tsx               # Payload Single Page Admin (React SPA)
│   ├── api/
│   │   └── [slug]/
│   │       └── route.ts               # Auto-generated Payload REST endpoints
│   └── layout.tsx                     # Payload Admin Shell & CSS isolation
│
└── (storefront)/                      # Customer-Facing Storefront
    ├── layout.tsx                     # Global Header, Footer, Cart Drawer
    ├── page.tsx                       # Homepage (React Server Component)
    └── products/[slug]/page.tsx       # Product Details (Server Component)
```

Because both run in the exact same Node.js execution runtime:
- **Shared Memory Space:** Zero TCP serialization overhead between the storefront and CMS.
- **Single Build Command:** Executing `pnpm build` creates the production bundle for both the storefront and admin panel simultaneously.
- **Unified Environment Variables:** One set of database and storage credentials configured in `.env.local`.

---

### 3.2 In-Memory Local API vs. Public REST / GraphQL

The platform uses Payload's **Local API** as the primary data fetching interface for React Server Components:

```typescript
// src/lib/payload.ts
import { getPayload } from 'payload'
import config from '@payload-config'

export const getPayloadClient = async () => {
  return await getPayload({ config })
}
```

```typescript
// Example: Server Component Fetching
import { getPayloadClient } from '@/lib/payload'

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const payload = await getPayloadClient()
  
  // DIRECT IN-MEMORY DATABASE QUERY (Bypasses HTTP / Network Stack)
  const result = await payload.find({
    collection: 'products',
    where: {
      slug: { equals: params.slug },
      status: { equals: 'published' },
    },
    depth: 2, // Resolves productType, categories, media, and makers
  })

  const product = result.docs[0]
  // Render JSX directly...
}
```

#### Why the Local API is Superior:
1. **Performance:** Eliminates the HTTP overhead of JSON serialization, HTTP headers, TLS negotiation, and socket round-trips. Query latency drops from **200–600ms down to 4–15ms**.
2. **End-to-End Type Safety:** Queries return strongly typed TypeScript models generated directly from the collection configuration.
3. **Security:** Server Components run server-side only; database credentials and internal API logic are never exposed to the client browser.

---

### 3.3 Database Engine: PostgreSQL via Drizzle ORM

Payload 3.x utilizes `@payloadcms/db-postgres`, which operates on top of **Drizzle ORM**.
- **PostgreSQL 16+ Engine:** Provides rock-solid ACID transactions, relational integrity, foreign key cascading, and native JSONB indexing.
- **High Concurrency:** Node.js connection pooling via `pg-pool` supports high concurrent read volume with minimal memory footprint.
- **Drizzle Efficiency:** Drizzle compiles directly to lightweight SQL queries without the heavy memory overhead or slow startup times associated with older ORMs like Prisma or TypeORM.

---

### 3.4 Automated TypeScript Type Generation (`payload generate:types`)

Whenever collection schemas are created or modified in `src/collections/`, the Payload CLI compiles the schema definitions into a single, comprehensive TypeScript definition file: `src/types/payload-types.ts`.

```bash
pnpm payload generate:types
```

This guarantees that:
- Every field (e.g., `product.inventoryType`, `product.prepTimeMinDays`) is fully typed in autocomplete across all React Server Components.
- Block definitions, relationship objects, and media uploads are type-checked at build time, preventing runtime `undefined` crashes.

---

## 4. Dynamic CMS Records vs. Code-First Schemas: The Extensibility Paradigm

### 4.1 The Fundamental Distinction: Schema vs. Data

A frequent architectural misunderstanding in headless CMS engineering is confusing **dynamically creating database schemas** with **dynamically creating data records within an extensible schema**.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       THE ARCHITECTURAL DISTINCTION                         │
├──────────────────────────────────┬──────────────────────────────────────────┤
│ ❌ DYNAMIC SCHEMA ALTERATION     │ ✅ EXTENSIBLE RUNTIME DATA MODEL         │
│ (Anti-Pattern via Admin Dashboard)│ (V2 Production Architecture)             │
├──────────────────────────────────┼──────────────────────────────────────────┤
│ • Creating a new Craft Type      │ • Schemas are codified in TypeScript:    │
│   attempts to generate a new SQL │   `Products`, `ProductTypes`,            │
│   table or alter database columns│   `AttributeGroups`, `ProductAttributes`.│
│   at runtime.                    │ • Adding "Resin Art" simply inserts a    │
│ • Requires running raw DDL       │   record into `ProductTypes`.            │
│   (`ALTER TABLE`) without test   │ • Adding attributes assigns records into │
│   verification.                  │   `ProductAttributes`.                   │
│ • Destroys TypeScript type       │ • ZERO database migrations required.     │
│   safety; storefront crashes     │ • 100% type-safe, validated via hooks,   │
│   due to unknown dynamic fields. │   instantly rendered on the frontend.    │
└──────────────────────────────────┴──────────────────────────────────────────┘
```

---

### 4.2 Why Arbitrary Schema Generation via Admin is an Anti-Pattern

Allowing a non-technical store owner to generate arbitrary database columns or new collections from a web dashboard creates severe hazards:
1. **Broken Relational Integrity:** Accidental deletions or improper column types can corrupt foreign key constraints in PostgreSQL.
2. **TypeScript Compilation Desynchronization:** If database columns mutate dynamically at runtime, the static TypeScript types generated at build time become invalid, triggering unexpected errors in React Server Components.
3. **Deployment Fragility:** Database migrations cannot be cleanly rolled back or reviewed via Git version control.

---

### 4.3 The Meta-Data Architecture: Achieving Total Runtime Autonomy

To deliver 100% autonomy to Dania without touching code, the V2 architecture implements an **Entity-Attribute-Value (EAV) with Typed JSONB** structure:
- **`ProductTypes` Collection:** Stores craft categories (e.g., Crochet, Paintings, Pipe Cleaner Crafts, Resin Art).
- **`AttributeGroups` Collection:** Groups related specifications (e.g., "Framing & Canvas Specs", "Yarn Details").
- **`ProductAttributes` Collection:** Defines the individual attributes, their input types (text, number, select, boolean), options, validation rules, and whether they appear as shop filters.
- **`Products.attributes` Field:** A structured JSONB array that stores the actual values for each product, validated server-side by Payload lifecycle hooks.

---

## 5. Complete Payload CMS Collections & Globals Architecture

The platform architecture is codified across 20 specialized collections and 7 Globals, structured cleanly into functional domains.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                          PAYLOAD CMS MASTER ENTITY INVENTORY                           │
├──────────────────────────┬──────────────────────────┬──────────────────────────────────┤
│ Catalog Domain           │ E-Commerce Domain        │ Content & Site Controls Domain   │
├──────────────────────────┼──────────────────────────┼──────────────────────────────────┤
│ 1. `Products`            │ 11. `Customers`          │ 17. `Pages` (Block-based)        │
│ 2. `ProductTypes`        │ 12. `Orders`             │ 18. `FAQs`                       │
│ 3. `Categories`          │ 13. `OrderItems`         │ 19. `Testimonials`               │
│ 4. `Collections`         │ 14. `Discounts`          │ 20. `Banners`                    │
│ 5. `ProductAttributes`   │ 15. `Reviews`            │                                  │
│ 6. `AttributeGroups`     │ 16. `ShippingMethods`    │ **Globals (Singletons):**        │
│ 7. `ProductVariants`     │                          │ • `HomepageLayout`               │
│ 8. `Makers` (Artisans)   │                          │ • `Header`                       │
│ 9. `Media` (Uploads)     │                          │ • `Footer`                       │
│ 10. `Tags`               │                          │ • `Navigation`                   │
│                          │                          │ • `StoreSettings`                │
│                          │                          │ • `SEOSettings`                  │
│                          │                          │ • `AnnouncementBar`              │
└──────────────────────────┴──────────────────────────┴──────────────────────────────────┘
```

---

### 5.1 Product & Catalog Collections

#### 1. `ProductTypes` (Dynamic Craft Types)
- **Purpose:** Represents high-level craft disciplines (e.g., Paintings, Crochet, Pipe Cleaner Crafts, Resin Art).
- **Fields:**
  - `name` (Text, Required): Name of the craft (e.g., "Canvas Paintings").
  - `slug` (Text, Required, Unique, Indexed): URL segment (`/types/canvas-paintings`).
  - `description` (Textarea, Optional): Craft story and overview.
  - `featuredImage` (Upload -> Media, Required): Representative photo for cards and mega-menus.
  - `bannerImage` (Upload -> Media, Optional): Hero graphic for the landing page.
  - `attributeGroups` (Relationship -> `AttributeGroups`, Multi-select): Which attribute sets apply to this craft type.
  - `associatedCategories` (Relationship -> `Categories`, Multi-select): Recommended categories.
  - `displayOrder` (Number, Default 0): Sorting order in navigation menus.
  - `isActive` (Checkbox, Default true): Toggle to show/hide the craft type.
  - `seo` (Group): Meta title, description, and OG image.

#### 2. `AttributeGroups` (Attribute Groupings)
- **Purpose:** Organizes individual specifications into cohesive sections on the product details page.
- **Fields:**
  - `name` (Text, Required): e.g., "Yarn & Material Specifications", "Framing & Canvas Specs".
  - `slug` (Text, Required, Unique): Identifier.
  - `description` (Text, Optional): Explanatory note for the admin panel.
  - `displayOrder` (Number, Default 0): Sort position.

#### 3. `ProductAttributes` (Dynamic Attribute Definitions)
- **Purpose:** Defines specific fields that belong to attribute groups and craft types.
- **Fields:**
  - `name` (Text, Required): e.g., "Yarn Composition", "Painting Medium", "Stem Count".
  - `slug` (Text, Required, Unique, Indexed): Machine identifier (e.g., `yarn_composition`).
  - `group` (Relationship -> `AttributeGroups`, Required): Parent group.
  - `type` (Select, Required): `text`, `number`, `select`, `multi_select`, `boolean`.
  - `options` (Array of { label, value }): Available choices when `type` is `select` or `multi_select`.
  - `unit` (Text, Optional): e.g., "cm", "grams", "stems".
  - `isRequired` (Checkbox, Default false): Enforces input during product authoring.
  - `showOnProductPage` (Checkbox, Default true): Whether to render in the PDP specifications table.
  - `isFilterable` (Checkbox, Default false): Whether this attribute appears as a sidebar filter on `/shop`.
  - `displayOrder` (Number, Default 0): Order within the specifications table.

#### 4. `Categories` (Hierarchical Taxonomies)
- **Purpose:** Categorizes items across functional departments (e.g., Home Decor, Wearables, Gifts).
- **Fields:**
  - `name` (Text, Required): Category label.
  - `slug` (Text, Required, Unique, Indexed): URL path (`/category/home-decor`).
  - `parent` (Relationship -> `Categories`, Self-referencing, Optional): Parent category for nested hierarchies.
  - `description` (Textarea, Optional): Category overview.
  - `thumbnail` (Upload -> Media, Required): Square image for the 2x2 Category Quad Grid.
  - `coverImage` (Upload -> Media, Optional): Hero banner for the category landing page.
  - `displayOrder` (Number, Default 0): Sort order.
  - `isVisible` (Checkbox, Default true): Toggle visibility without deleting records.
  - `seo` (Group): Meta title, description, keywords.

#### 5. `Collections` (Curated & Dynamic Product Showcases)
- **Purpose:** Powers promotional hubs (e.g., "Hot Offers", "Best Sellers", "Summer Collection").
- **Fields:**
  - `title` (Text, Required): e.g., "Best Sellers", "Under PKR 2,000".
  - `slug` (Text, Required, Unique, Indexed): e.g., `/collections/best-sellers`.
  - `description` (Textarea, Optional): Editorial summary.
  - `thumbnail` (Upload -> Media, Optional): Image for homepage promo blocks.
  - `banner` (Upload -> Media, Optional): Wide banner for collection landing pages.
  - `collectionMode` (Select, Required): `manual` or `rule_based`.
  - `manualProducts` (Relationship -> `Products`, Multi-select, Drag-and-Drop Ordered): Used when mode is `manual`.
  - `ruleConfig` (Group): Used when mode is `rule_based`:
    - `matchType` (Select): `all` (AND) or `any` (OR).
    - `rules` (Array):
      - `field` (Select): `price`, `salePrice`, `discountPercentage`, `totalSales`, `isFeatured`, `isNewArrival`, `productType`, `category`.
      - `operator` (Select): `equals`, `not_equals`, `greater_than`, `less_than`, `in`.
      - `value` (Text): Target operand value.
    - `sortBy` (Select): `totalSales_desc`, `price_asc`, `price_desc`, `createdAt_desc`.
    - `limit` (Number, Default 12): Maximum number of products to return.
  - `startsAt` (Date, Optional): Scheduled activation timestamp.
  - `expiresAt` (Date, Optional): Expiration timestamp for flash campaigns.
  - `isActive` (Checkbox, Default true): Instant manual on/off toggle.
  - `displayOrder` (Number, Default 0): Sorting order on `/collections`.

#### 6. `Products` (The Central Catalog Asset)
- Fully specified in [Section 9](#9-dynamic-products-architecture).

#### 7. `ProductVariants` (SKU & Option Combinations)
- **Purpose:** Handles combinations of attributes (e.g., Color: Lavender, Size: Medium) with price/stock overrides.
- **Fields:**
  - `product` (Relationship -> `Products`, Required): Parent product.
  - `title` (Text, Required): e.g., "Lavender / Large".
  - `sku` (Text, Required, Unique): Inventory code.
  - `priceOverride` (Number, Optional): Variant-specific price.
  - `stockQuantity` (Number, Optional): Variant stock.
  - `options` (Array of { attributeSlug, value }): Selected attribute key-value pairs.
  - `image` (Upload -> Media, Optional): Image shown when this variant is selected.

#### 8. `Makers` (Artisans & Creators)
- **Purpose:** Profiles Dania and any collaborating guest craft makers.
- **Fields:**
  - `name` (Text, Required): Artisan name.
  - `slug` (Text, Required, Unique): URL segment.
  - `avatar` (Upload -> Media, Required): Artisan photo.
  - `bio` (RichText, Optional): Personal background and craft philosophy.
  - `socialLinks` (Group): Instagram, Pinterest handles.

#### 9. `Media` (Uploads & Assets)
- **Purpose:** Manages all images, artwork photography, and customer reference files with Cloudflare R2 offloading.
- **Fields:**
  - `alt` (Text, Required): Accessibility alt text.
  - `caption` (Text, Optional): Editorial caption.
  - Auto-generated: `url`, `filename`, `mimeType`, `filesize`, `width`, `height`, `sizes` (thumbnail, card, hero).

#### 10. `Tags` (Flat Search & Discovery Taxonomies)
- **Fields:** `name` (Text), `slug` (Text, Unique). Examples: "Pastel", "Gift for Mom", "Floral", "Miniature".

---

### 5.2 E-Commerce & Transactional Collections

#### 11. `Customers` (User Accounts & Profiles)
- **Purpose:** Authentication, saved delivery addresses, wishlist references, and order history.
- **Auth Enabled:** Built-in Payload authentication (Argon2 password hashing, HTTP-only JWT cookies).
- **Fields:** `fullName`, `email` (Unique), `phone`, `addresses` (Array of shipping addresses), `wishlist` (Relationship -> Products).

#### 12. `Orders` (Immutable Transactional Records)
- **Fields:**
  - `orderNumber` (Text, Required, Unique, Indexed): Human-readable code (e.g., `DAN-2026-1042`).
  - `customer` (Relationship -> `Customers`, Optional for Guest Checkout): Linked user profile.
  - `guestInfo` (Group): Name, email, phone if not logged in.
  - `shippingAddress` (Group): Street, apartment, city, province/state, postal code, country.
  - `status` (Select, Required): `pending_payment`, `in_crafting_queue`, `artisan_crafting`, `ready_to_ship`, `dispatched`, `delivered`, `cancelled`, `refunded`.
  - `paymentStatus` (Select, Required): `unpaid`, `paid`, `refunded`, `failed`.
  - `paymentMethod` (Select, Required): `safepay`, `cod`, `bank_transfer`, `stripe`.
  - `subtotal` (Number, Required): Total price of items before discounts and shipping.
  - `discountTotal` (Number, Default 0): Applied discount value.
  - `appliedDiscountCode` (Text, Optional): Code used.
  - `shippingFee` (Number, Required): Shipping fee charged.
  - `totalAmount` (Number, Required): Final amount paid.
  - `trackingNumber` (Text, Optional): Courier dispatch tracking code.
  - `courierName` (Text, Optional): e.g., "TCS", "Trax", "DHL".
  - `customerNotes` (Textarea, Optional): Delivery instructions.
  - `internalWorkshopNotes` (Textarea, Optional): Notes for the crafting artisan.
  - `items` (Relationship -> `OrderItems` or Embedded Array): Full snapshot of purchased items.

#### 13. `OrderItems` (Purchased Line Item Snapshots)
- **Architecture Decision:** Modeled as an embedded array inside `Orders` with a dedicated read-only projection for reporting.
- **Fields per item:**
  - `product` (Relationship -> `Products`, Set Null on delete): Link to original product.
  - `variant` (Relationship -> `ProductVariants`, Optional): Link to variant.
  - `productTitleSnapshot` (Text, Required): Title at moment of sale.
  - `unitPriceSnapshot` (Number, Required): Price paid per unit.
  - `quantity` (Number, Required): Quantity ordered.
  - `inventoryTypeSnapshot` (Select): `ready_to_ship` or `made_to_order`.
  - `customNotes` (Textarea, Optional): Inscription or custom instructions provided by customer.
  - `referenceImages` (Array of Upload -> Media): Images uploaded by customer.

#### 14. `Discounts` (Promotional Coupons)
- **Fields:** `code` (Text, Unique, Uppercase), `type` (`percentage` vs `fixed`), `value` (Number), `minOrderValue` (Number), `maxRedemptions` (Number), `redemptionCount` (Number), `validFrom` (Date), `validUntil` (Date), `isActive` (Checkbox).

#### 15. `Reviews` (Customer Ratings & Testimonials)
- **Fields:** `product` (Relationship -> Products), `customerName` (Text), `rating` (Number, 1–5), `title` (Text), `comment` (Textarea), `isVerifiedPurchase` (Checkbox), `status` (`pending`, `approved`, `rejected`).

#### 16. `ShippingMethods` (Delivery Zones & Tariffs)
- **Fields:** `name` (e.g., "Standard Courier Pakistan", "Express Lahore Delivery", "International Express"), `baseFee` (Number), `freeShippingThreshold` (Number, Optional), `estimatedDays` (Text), `isActive` (Checkbox).

---

### 5.3 Content, Editorial & Navigation Collections

#### 17. `Pages` (Dynamic Block-Based Content Builder)
- **Purpose:** Powers custom editorial pages (e.g., `/about`, `/workshop-story`, `/care-instructions`, `/returns`).
- **Fields:** `title` (Text), `slug` (Text, Unique, Indexed), `layout` (Blocks array: Hero, RichText, ImageText, Testimonials, FAQBlock), `seo` (Group).

#### 18. `FAQs` (Categorized Questions & Answers)
- **Fields:** `question` (Text), `answer` (RichText), `category` (Select: `General`, `Custom Orders`, `Shipping`, `Care`), `displayOrder` (Number).

#### 19. `Testimonials` (Curated Customer Quotes & Press)
- **Fields:** `quote` (Textarea), `author` (Text), `authorTitle` (Text, e.g., "Verified Collector"), `rating` (Number), `avatar` (Upload -> Media).

#### 20. `Banners` (Reusable Promotional Callouts)
- **Fields:** `title` (Text), `subtitle` (Text), `image` (Upload -> Media), `linkUrl` (Text), `buttonText` (Text), `backgroundColor` (Text).

---

### 5.4 Payload Globals (Site-Wide Singletons)

Globals represent unique singletons where only one document exists across the store:

1. **`HomepageLayout`:** Controls the dynamic sections of the homepage (detailed in [Section 10.4](#104-homepagelayout-global-architecture)).
2. **`Header`:** Manages top-level navigation layout, mobile drawer toggle, and utility links.
3. **`Footer`:** Configures 4 footer columns (Brand story, customer care links, catalog shortcuts, newsletter toggle).
4. **`Navigation`:** Master multi-level menu tree supporting nested dropdowns and badges.
5. **`AnnouncementBar`:** Top banner text, promotion link, background color, and active schedule.
6. **`StoreSettings`:** Global store contact email, WhatsApp support phone number, base currency code (`PKR` / `USD`), currency symbol, and social media URLs.
7. **`SEOSettings`:** Global fallback meta title, meta description, site favicon, and default OpenGraph social sharing graphic.

---

## 6. Dynamic Product Types & Dynamic Product Attributes Architecture

### 6.1 The Attribute Modeling Challenge

Different handmade crafts require completely different specifications:
- A **Canvas Painting** requires: *Medium* (Acrylic, Oil, Watercolor), *Surface* (Stretched Canvas, Board), *Framing* (Framed, Unframed), *Dimensions* (Width x Height), *Orientation* (Landscape, Portrait, Square).
- A **Crochet Item** requires: *Yarn Type* (Milk Cotton, Bamboo, Acrylic), *Hook Size* (3.5mm, 4.0mm), *Care Instructions* (Hand Wash Only, Dry Flat), *Primary Color*.
- A **Pipe Cleaner Craft** requires: *Stem Count* (e.g., 12 Stems), *Fragility Rating* (Delicate), *Arrangement Type* (Bouquet, Pot, Wall Decor).

If these attributes were hardcoded as columns in the `Products` table, adding a future craft like **Resin Art** or **Handmade Jewelry** would require running a database migration and rewriting the product schema.

---

### 6.2 Data Model: `ProductTypes`, `AttributeGroups`, and `ProductAttributes`

The V2 architecture solves this using a relational metadata model:

```mermaid
erDiagram
    ProductTypes ||--o{ AttributeGroups : "includes"
    AttributeGroups ||--|{ ProductAttributes : "contains"
    ProductTypes ||--o{ Products : "classifies"
    Products ||--o{ ProductAttributeValues : "stores"
    ProductAttributes ||--o{ ProductAttributeValues : "defines"

    ProductTypes {
        uuid id PK
        varchar name UK
        varchar slug UK
        uuid[] attributeGroupIds FK
    }

    AttributeGroups {
        uuid id PK
        varchar name
        varchar slug UK
        integer displayOrder
    }

    ProductAttributes {
        uuid id PK
        uuid groupId FK
        varchar name
        varchar slug UK
        varchar type "text | number | select | multi_select | boolean"
        jsonb options "label-value pairs for selects"
        varchar unit
        boolean isRequired
        boolean showOnProductPage
        boolean isFilterable
        integer displayOrder
    }

    Products {
        uuid id PK
        varchar title
        varchar slug UK
        uuid productTypeId FK
        jsonb dynamicAttributes "EAV key-value JSONB payload"
    }
```

---

### 6.3 Supported Attribute Types & Options Matrix

| Attribute Type | Supported Options & Config | Admin Input Control | Frontend Representation | Filter Capability |
| :--- | :--- | :--- | :--- | :--- |
| `text` | Max length, placeholder | Standard Text Input | Text line in Specifications table | Search query substring |
| `number` | Min value, max value, unit | Numeric Input with unit tag | Formatted number + unit (e.g., "15 cm") | Numeric range slider (`min-max`) |
| `select` | Defined list of options (`label`/`value`) | Single-choice Dropdown | Selected option badge | Faceted checkbox filter |
| `multi_select` | Defined list of options (`label`/`value`) | Multi-select Pill Picker | Comma-separated list of badges | Multi-select checkbox group |
| `boolean` | True label / False label | Toggle Switch | "Yes / No" or custom label indicator | Boolean toggle filter |

---

### 6.4 Storage Model: Structured JSONB with Type Validation Hooks

Inside the `Products` collection, values are stored in a clean, query-efficient JSONB array:

```json
// Example: Stored inside `products.dynamicAttributes`
[
  {
    "attributeSlug": "painting_medium",
    "attributeName": "Painting Medium",
    "value": "Acrylic on Heavyweight Canvas",
    "groupSlug": "framing_specs"
  },
  {
    "attributeSlug": "is_framed",
    "attributeName": "Framing Included",
    "value": true,
    "groupSlug": "framing_specs"
  },
  {
    "attributeSlug": "canvas_depth_cm",
    "attributeName": "Canvas Depth",
    "value": 3.8,
    "unit": "cm",
    "groupSlug": "dimensions"
  }
]
```

#### Why JSONB in PostgreSQL is the Optimal Choice:
1. **Indexable:** PostgreSQL supports GIN (Generalized Inverted Index) indices on JSONB columns (`CREATE INDEX idx_products_dynamic_attrs ON products USING gin (dynamicAttributes);`).
2. **Flexible & Performant:** Adding 10 new attributes to a product type does not alter the PostgreSQL physical table structure.
3. **Faceted Filtering:** PostgreSQL's `@>` containment operator executes filtered catalog queries in **under 10 milliseconds**:
   ```sql
   SELECT * FROM products 
   WHERE dynamicAttributes @> '[{"attributeSlug": "painting_medium", "value": "Acrylic on Heavyweight Canvas"}]';
   ```

---

### 6.5 Dynamic Admin UI Rendering & Field-Level Hooks

To ensure a seamless authoring experience in Payload Admin:
1. When Dania creates or edits a product, she selects the **Product Type** from a dropdown.
2. A custom Payload UI component (`DynamicAttributesField.tsx`) reads the selected `ProductType`, fetches the linked `ProductAttributes` via the Local API, and renders the exact input fields grouped by their `AttributeGroup`.
3. Before saving, a Payload `beforeValidate` hook verifies that all attributes marked with `isRequired: true` are populated and conform to their declared types.

---

### 6.6 Limitations & Developer Boundary

| Action / Capability | Store Owner (Admin UI) | Developer Required |
| :--- | :---: | :---: |
| Create a new Craft Type (e.g., "Resin Art") | **YES** | NO |
| Create a new Attribute Group (e.g., "Resin Curing Specs") | **YES** | NO |
| Add new attributes (e.g., "Resin Color", "UV Resistant") | **YES** | NO |
| Set attributes as required or filterable on `/shop` | **YES** | NO |
| Enter attribute values when editing products | **YES** | NO |
| Introduce a fundamentally new primitive data type (e.g., 3D GLTF Model Viewer) | NO | **YES** (Requires React 3D viewer code) |

---

## 7. Dynamic Product Categories & Hierarchical Taxonomies

### 7.1 Hierarchical Tree Architecture (Self-Referencing Adjacency List)

Categories support unlimited nesting via an adjacency list relationship (`parent` -> `Categories`):

```
Paintings (Parent)
├── Abstract Paintings (Child)
├── Landscape & Botanical (Child)
└── Miniature Canvases (Child)

Crochet (Parent)
├── Wearables & Cardigans (Child)
├── Plushies & Amigurumi (Child)
└── Floral Bouquets & Plants (Child)

Pipe Cleaner Crafts (Parent)
├── Floral Arrangements (Child)
└── Decorative Sculptures (Child)
```

- **Breadcrumb Generation:** A utility function traverses the `parent` relationship upward to dynamically generate Schema.org compliant breadcrumbs:
  `Home > Crochet > Floral Bouquets & Plants > Pastel Rose Bouquet`.
- **Safe Archival & Deletion:** If a parent category is deleted, child categories have their `parent` field set to `null` (`ON DELETE SET NULL`) rather than being accidentally deleted.

---

### 7.2 Multi-Type Association & Product Assignment

- **Multi-Category Assignment:** A single product can belong to multiple categories simultaneously (e.g., a "Pastel Crochet Rose Bouquet" belongs to both `Crochet > Floral Bouquets` and `Gifts > Anniversary Gifts`).
- **Product Type Association:** Categories can be associated with specific `ProductTypes` to pre-filter category selection in the admin panel when creating a product.

---

### 7.3 Frontend Category Landing Pages, Breadcrumbs & Faceted Filtering

- **Dynamic Route:** `/category/[slug]`
- **Data Flow:** Next.js Server Component queries `payload.find({ collection: 'categories', where: { slug: { equals: slug } } })`. It then executes a query for all published products where `categories` contains the category ID or any of its child IDs.
- **Faceted Filters:** The sidebar displays categories, price range sliders, ready-to-ship toggles, and any dynamic attributes marked as `isFilterable: true`.

---

## 8. Dynamic Collections & Rule-Based Merchandising Engine

The `Collections` entity allows Dania to create curated seasonal or automated product groupings without touching frontend code.

```
                          ┌────────────────────────┐
                          │   Collections Entity   │
                          └───────────┬────────────┘
                                      │
                   Mode Selector: 'manual' vs. 'rule_based'
                                      │
                 ┌────────────────────┴────────────────────┐
                 ▼                                         ▼
     ┌───────────────────────┐                 ┌───────────────────────┐
     │      Manual Mode      │                 │    Rule-Based Mode    │
     ├───────────────────────┤                 ├───────────────────────┤
     │ Admin manually picks  │                 │ Automated dynamic JSON│
     │ products via relation │                 │ query execution:      │
     │ picker & drags order  │                 │ • salePrice > 0       │
     │                       │                 │ • isFeatured == true  │
     │                       │                 │ • totalSales >= 10    │
     │                       │                 │ • createdAt >= 30days │
     └───────────────────────┘                 └───────────────────────┘
```

---

### 8.1 Manual Curation Mode (Drag-and-Drop Ordered Products)

When `collectionMode == 'manual'`:
- Dania opens the collection record in Payload Admin.
- Uses a multi-select relationship picker to search, select, and reorder products via drag-and-drop.
- The exact order selected in the admin panel is preserved on the storefront:
  ```typescript
  // Order preserved via relationship order array
  const products = collection.manualProducts
  ```

---

### 8.2 Rule-Based Dynamic Engine (JSON Query Evaluation)

When `collectionMode == 'rule_based'`, products are resolved dynamically by executing a rule engine:

```typescript
// src/services/collection-rule-engine.ts
import { getPayloadClient } from '@/lib/payload'

export async function resolveCollectionProducts(collection: any) {
  if (collection.collectionMode === 'manual') {
    return collection.manualProducts || []
  }

  const payload = await getPayloadClient()
  const { ruleConfig } = collection
  const whereClauses: any[] = [{ status: { equals: 'published' } }]

  for (const rule of ruleConfig.rules || []) {
    switch (rule.field) {
      case 'salePrice':
        if (rule.operator === 'greater_than') whereClauses.push({ salePrice: { greater_than: 0 } })
        break
      case 'isFeatured':
        whereClauses.push({ isFeatured: { equals: true } })
        break
      case 'isNewArrival':
        whereClauses.push({ isNewArrival: { equals: true } })
        break
      case 'totalSales':
        if (rule.operator === 'greater_than') whereClauses.push({ totalSales: { greater_than: Number(rule.value) } })
        break
      case 'price':
        if (rule.operator === 'less_than') whereClauses.push({ price: { less_than: Number(rule.value) } })
        break
    }
  }

  const sortOrder = ruleConfig.sortBy === 'totalSales_desc' ? '-totalSales' : '-createdAt'

  const result = await payload.find({
    collection: 'products',
    where: { [ruleConfig.matchType === 'all' ? 'and' : 'or']: whereClauses },
    sort: sortOrder,
    limit: ruleConfig.limit || 12,
  })

  return result.docs
}
```

---

### 8.3 "Best Sellers" / "Most Selling": Real Order Aggregate Pipeline

> [!IMPORTANT]
> **Engineering Rigor:** The "Best Sellers" collection does **not** rely on manually entered or fabricated sales numbers. It reflects verified, completed customer transactions.

#### The Sales Calculation Pipeline:
1. Every `Product` record contains an integer field: `totalSales` (Default 0, read-only for admin).
2. When an order transitions to `paymentStatus == 'paid'` (via Safepay/Stripe webhook), a Payload `afterChange` hook fires:
   ```typescript
   // src/collections/Orders/hooks/updateProductSalesTotals.ts
   export const updateProductSalesTotals: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
     // Fire only when transition to 'paid' happens
     if (doc.paymentStatus === 'paid' && previousDoc?.paymentStatus !== 'paid') {
       for (const item of doc.items || []) {
         if (item.product) {
           const productId = typeof item.product === 'object' ? item.product.id : item.product
           // Atomically increment totalSales counter in PostgreSQL
           await req.payload.db.drizzle.execute(
             sql`UPDATE products SET total_sales = total_sales + ${item.quantity} WHERE id = ${productId}`
           )
         }
       }
       // Invalidate cached collections
       revalidateTag('collection-best-sellers')
     }
   }
   ```
3. The **"Best Sellers"** collection is simply configured as a rule-based collection with:
   - Sort: `totalSales_desc`
   - Rule: `totalSales greater_than 0`

---

### 8.4 "Hot Offers": Active Discounts, Minimum Percentages & Auto-Expiry

- **Condition:** Automatically pulls all products where `salePrice > 0` AND `salePrice < price`.
- **Auto-Expiry:** If a collection has `expiresAt` configured (e.g., Midnight on Valentine's Day), the storefront query automatically excludes the collection if `NOW() > expiresAt`.

---

### 8.5 "New Arrivals", "Featured", and "Price Bracket" Rules

- **"New Arrivals":** Evaluates products published within the past 30 days (`createdAt >= NOW() - 30 days`) or where `isNewArrival == true`.
- **"Under PKR 2,000":** Rule: `price less_than 2000` or `salePrice less_than 2000`.

---

### 8.6 Rule Execution, Caching, and Homepage Deployment Without Code

To display the newly created "Hot Offers" collection on the homepage:
1. Dania navigates to **Collections** -> Creates "Hot Offers" (Rule-Based: `salePrice > 0`).
2. Navigates to **HomepageLayout** Global -> Clicks **Add Section** -> Selects `CollectionShowcaseBlock`.
3. Selects "Hot Offers" from the collection dropdown -> Drags the block to position 3 on the page.
4. Clicks **Save**. Next.js revalidates the homepage cache instantly via on-demand hooks. The collection is live on the storefront with zero code changes.

---

## 9. Dynamic Products Architecture

### 9.1 Master Product Schema Specification

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        MASTER PRODUCT SCHEMA STRUCTURE                      │
├───────────────────────┬─────────────────────────────────────────────────────┤
│ Field Category        │ Specific Fields Included                            │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Identification**    │ `title`, `slug`, `sku`, `status` (draft/published)  │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Classification**    │ `productType` (Rel), `categories` (Rel Array),      │
│                       │ `collections` (Rel Array), `tags` (Rel Array)       │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Financials**        │ `price`, `salePrice`, `costPrice` (Internal admin)  │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Media Gallery**     │ `images` (Upload Array with drag-and-drop reorder)  │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Handmade Ops**      │ `inventoryType` (`ready_to_ship` / `made_to_order`),│
│                       │ `stockQuantity`, `prepTimeMinDays`, `prepTimeMaxDays`│
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Customization**     │ `allowCustomNotes`, `customNotesPrompt`,            │
│                       │ `allowRefUpload`, `maxCustomChars`                  │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Dynamic Specs**     │ `dynamicAttributes` (EAV Structured JSONB Array)    │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Variations**        │ `hasVariants`, `variants` (Rel -> ProductVariants)  │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **Merchandising**     │ `isFeatured`, `isNewArrival`, `totalSales` (Auto)   │
├───────────────────────┼─────────────────────────────────────────────────────┤
│ **SEO & Metadata**    │ `metaTitle`, `metaDescription`, `ogImage`           │
└───────────────────────┴─────────────────────────────────────────────────────┘
```

---

### 9.2 Ready-to-Ship vs. Made-to-Order Inventory Logic

```
                            [Customer Selects Product]
                                       │
                         Inspect `product.inventoryType`
                                       │
                  ┌────────────────────┴────────────────────┐
                  ▼                                         ▼
      ['ready_to_ship' Mode]                    ['made_to_order' Mode]
                  │                                         │
       Check `stockQuantity`                                │
                  │                                         │
       ┌──────────┴──────────┐                              │
       ▼                     ▼                              ▼
  [Stock > 0]           [Stock == 0]            Stock Count Bypassed
       │                     │                              │
"Add to Cart"         "Sold Out" Button         Display Creation Window:
Button Active         Disabled                  "Crafted to order: 4-7 days"
       │                                                    │
Deduct 1 unit                                   Capture Custom Notes / Image
upon order payment                              Queue in Artisan Workshop
```

1. **Ready-to-Ship (1-of-1 Original Artworks / Finished Goods):**
   - Stock is strictly decremented upon order payment.
   - Database row-level locking ensures that two concurrent customers cannot purchase the same original painting.
2. **Made-to-Order (Crafted Upon Demand):**
   - Stock counter is bypassed; item is never marked "Sold Out" unless Dania toggles `acceptingCustomOrders: false`.
   - The product card displays a dedicated artisanal badge: *"Handmade to order. Ready to dispatch in 4–7 business days."*

---

### 9.3 Customization Prompts, Inscription Constraints & Reference Uploads

For products with `allowCustomNotes: true`:
- The product details page dynamically renders a clean, accessible specification form:
  - Textarea with character counter (e.g., "Enter the name or message to be painted on the canvas, max 100 characters").
  - File upload zone allowing customers to upload JPEG/PNG reference sketches or room photos directly to Cloudflare R2.
  - Custom data is validated and packaged into the cart line item payload.

---

### 9.4 Product Variations Matrix (Combinations, Overrides, Stock)

When `hasVariants == true`:
- The master product acts as the parent container.
- Individual variants (e.g., Color: Sage Green, Size: Large) are managed in the `ProductVariants` sub-collection.
- Each variant can optionally override: `priceOverride`, `sku`, `stockQuantity`, and `image`.
- On the product page, selecting a variant dynamically updates the visible price, image gallery, and inventory state without page reloading.

---

### 9.5 Lifecycle States: Draft, Published, Sold Out, Archived

- `draft`: Visible only in the admin panel and preview mode. Completely excluded from storefront queries.
- `published`: Live on the storefront, indexed by search engines.
- `sold_out`: Automatically triggered when `inventoryType == 'ready_to_ship'` and `stockQuantity == 0`. Cart addition disabled; customer can register for a restock notification.
- `archived`: Retired product. Preserved in database to maintain historical order integrity, but hidden from the catalog and sitemap.

---

## 10. CMS-Driven Frontend Layout & Component Rendering

### 10.1 Centralized Component Registry (`component-generation.tsx`)

To fulfill the core requirement that the store owner controls page layout and section order from the CMS without hardcoded frontend page layouts, the platform implements a **Centralized Component Registry**:

```typescript
// src/components/cms/component-generation.tsx
import React from 'react'
import { HeroSlider } from '@/components/cms/blocks/HeroSlider'
import { HeroBanner } from '@/components/cms/blocks/HeroBanner'
import { CategoryQuadGrid } from '@/components/cms/blocks/CategoryQuadGrid'
import { ProductShowcase } from '@/components/cms/blocks/ProductShowcase'
import { CollectionShowcase } from '@/components/cms/blocks/CollectionShowcase'
import { PromoSplitBanners } from '@/components/cms/blocks/PromoSplitBanners'
import { ImageTextSection } from '@/components/cms/blocks/ImageTextSection'
import { RichTextSection } from '@/components/cms/blocks/RichTextSection'
import { TestimonialsSection } from '@/components/cms/blocks/TestimonialsSection'
import { InstagramCommunity } from '@/components/cms/blocks/InstagramCommunity'
import { NewsletterBar } from '@/components/cms/blocks/NewsletterBar'

// TYPE-SAFE REGISTRY MAPPING PAYLOAD BLOCK SLUGS TO REACT COMPONENTS
export const COMPONENT_REGISTRY: Record<string, React.ComponentType<any>> = {
  heroSlider: HeroSlider,
  heroBanner: HeroBanner,
  categoryQuadGrid: CategoryQuadGrid,
  productShowcase: ProductShowcase,
  collectionShowcase: CollectionShowcase,
  promoSplitBanners: PromoSplitBanners,
  imageTextSection: ImageTextSection,
  richText: RichTextSection,
  testimonials: TestimonialsSection,
  instagramCommunity: InstagramCommunity,
  newsletterBar: NewsletterBar,
}

export function renderComponentBlock(block: { blockType: string; id: string; [key: string]: any }) {
  const Component = COMPONENT_REGISTRY[block.blockType]

  if (!Component) {
    if (process.env.NODE_ENV === 'development') {
      return (
        <div className="p-8 my-4 border border-red-300 bg-red-50 text-red-700 rounded-md">
          <p className="font-semibold">Unrecognized Component Block: {block.blockType}</p>
          <p className="text-xs">Ensure this block is registered in component-generation.tsx</p>
        </div>
      )
    }
    return null // Fails safely in production
  }

  return <Component key={block.id || Math.random().toString()} data={block} />
}
```

---

### 10.2 Block Mapping, Unknown Block Fallbacks & Type Guards

- **Safe Failure:** If an unknown block slug is encountered in production, it logs a warning to Sentry and renders `null` rather than throwing an unhandled exception that crashes the page.
- **Type Guards:** Each block component receives its strictly typed props inferred directly from the auto-generated Payload schema types.

---

### 10.3 Master Block Catalog

The table below catalogs every available layout block, its purpose, and its configurable fields:

| Block Identifier | Visual Representation | Configurable Fields in Admin |
| :--- | :--- | :--- |
| `heroSlider` | Full-width editorial carousel matching reference | Array of slides (headline, subhead, image, button label, link URL, active dates). |
| `promoSplitBanners`| 2-column split banner (Olive & Neutral tone) | 2 banners (tagline, title, discount text, button text, link URL, image, tone). |
| `categoryQuadGrid` | 2x2 grid of lifestyle photos with floating white pills | 4 category slots (linked Category relation, custom title override, image). |
| `productShowcase` | 4-column product grid with badges & hover cart | Title, subtitle, query mode (Featured, New, Category, Manual), limit. |
| `collectionShowcase`| Dynamic collection showcase strip | Title, subtitle, linked Collection relation, display style (Grid vs Carousel). |
| `instagramCommunity`| 5x2 responsive Instagram lifestyle photo grid | Heading, Instagram handle link, 10 photo uploads with hover overlays. |
| `newsletterBar` | Clean horizontal newsletter subscription strip | Heading text, placeholder text, button label, provider integration endpoint. |
| `imageTextSection` | 50/50 editorial split of artisan photo + story | Heading, body text, image, layout orientation (Image Left vs Right), CTA button. |
| `richText` | Formatted editorial typography container | Full Lexical rich text editor for policy, legal, or editorial storytelling. |
| `testimonials` | Customer quote carousel with star ratings | Selected Testimonial relations, background theme (Alabaster vs Cream). |

---

### 10.4 `HomepageLayout` Global Architecture

The homepage is entirely constructed through the `HomepageLayout` Global. Dania can:
- **Add Sections:** Click "Add Block" and choose any block from the catalog.
- **Reorder Sections:** Drag-and-drop blocks up or down to change the page flow.
- **Toggle Sections:** Temporarily disable a seasonal banner without deleting it.
- **Configure Content:** Update headlines, swap images, or change which collection is featured.

```typescript
// src/globals/HomepageLayout.ts
import { GlobalConfig } from 'payload'
import { HeroSliderBlock } from '@/blocks/HeroSlider'
import { PromoSplitBannersBlock } from '@/blocks/PromoSplitBanners'
import { CategoryQuadGridBlock } from '@/blocks/CategoryQuadGrid'
import { ProductShowcaseBlock } from '@/blocks/ProductShowcase'
import { CollectionShowcaseBlock } from '@/blocks/CollectionShowcase'
import { InstagramCommunityBlock } from '@/blocks/InstagramCommunity'
import { NewsletterBarBlock } from '@/blocks/NewsletterBar'
import { TestimonialsBlock } from '@/blocks/Testimonials'

export const HomepageLayout: GlobalConfig = {
  slug: 'homepage-layout',
  label: 'Homepage Layout & Sections',
  access: { read: () => true },
  fields: [
    {
      name: 'sections',
      type: 'blocks',
      required: true,
      blocks: [
        HeroSliderBlock,
        PromoSplitBannersBlock,
        CategoryQuadGridBlock,
        ProductShowcaseBlock,
        CollectionShowcaseBlock,
        InstagramCommunityBlock,
        NewsletterBarBlock,
        TestimonialsBlock,
      ],
    },
  ],
}
```

---

### 10.5 Content Page Builder (`Pages` Collection) & Landing Page Templates

For general pages (`/about`, `/our-story`, `/care-instructions`):
- Instead of creating individual React page files, the dynamic route `src/app/(storefront)/[slug]/page.tsx` fetches the matching document from the `Pages` collection.
- The page's `layout` field uses the exact same `renderComponentBlock` registry, providing Dania with a visual page builder for all editorial content.

---

## 11. Recommended Frontend Codebase Directory Structure

### 11.1 Complete Production Monorepo Directory Tree

```text
dania-artwork-website/
├── .env.example
├── .env.local
├── next.config.mjs                  # Wrapped with @payloadcms/next withPayload()
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── payload.config.ts                # Master Payload 3.x Configuration
│
├── public/
│   ├── favicon.ico
│   ├── images/
│   │   ├── logo.svg                 # Botanical Dania Artwork vector logo
│   │   └── placeholders/
│   └── fonts/                       # Self-hosted Cormorant Garamond & Jakarta Sans
│
├── src/
│   ├── app/                         # Next.js 15 App Router
│   │   ├── (payload)/               # Payload CMS Admin & API routes
│   │   │   ├── admin/
│   │   │   │   └── [[...segments]]/
│   │   │   │       └── page.tsx     # Admin Single Page App
│   │   │   ├── api/
│   │   │   │   └── [slug]/
│   │   │   │       └── route.ts     # Auto-generated REST endpoints
│   │   │   └── layout.tsx           # Admin layout shell
│   │   │
│   │   ├── (storefront)/            # Public Customer Storefront
│   │   │   ├── layout.tsx           # Global Header, Footer, AnnouncementBar
│   │   │   ├── page.tsx             # Dynamic Homepage (Server Component)
│   │   │   ├── shop/
│   │   │   │   └── page.tsx         # Catalog with Faceted Sidebar
│   │   │   ├── products/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx     # Product Details Page (RSC + Client Form)
│   │   │   ├── categories/
│   │   │   │   └── page.tsx         # Category Directory
│   │   │   ├── category/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx     # Category Landing Page
│   │   │   ├── types/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx     # Craft Type Landing Page (Crochet, Paintings)
│   │   │   ├── collections/
│   │   │   │   ├── page.tsx         # Collections Index
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx     # Curated / Rule-based Collection Page
│   │   │   ├── cart/
│   │   │   │   └── page.tsx         # Shopping Cart Review Page
│   │   │   ├── checkout/
│   │   │   │   └── page.tsx         # Secure Multi-Gateway Checkout Page
│   │   │   ├── order-success/
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx     # Order Confirmation & Crafting Status
│   │   │   ├── account/
│   │   │   │   ├── page.tsx         # Customer Profile
│   │   │   │   └── orders/
│   │   │   │       └── page.tsx     # Customer Order History
│   │   │   ├── search/
│   │   │   │   └── page.tsx         # Dynamic Instant Search Results
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Dynamic CMS Pages (About, Returns, etc.)
│   │   │
│   │   └── api/                     # Storefront API Routes & Webhooks
│   │       ├── checkout/
│   │       │   └── create-order/
│   │       │       └── route.ts     # Order creation & inventory reservation
│   │       ├── webhooks/
│   │       │   ├── safepay/
│   │       │   │   └── route.ts     # Safepay payment confirmation
│   │       │   └── stripe/
│   │       │       └── route.ts     # Stripe payment confirmation
│   │       └── revalidate/
│   │           └── route.ts         # On-demand ISR tag revalidation
│   │
│   ├── collections/                 # Payload Schema Definitions (Code-First)
│   │   ├── Products/
│   │   │   ├── index.ts
│   │   │   └── hooks/
│   │   │       ├── revalidateProduct.ts
│   │   │       └── validateAttributes.ts
│   │   ├── ProductTypes.ts
│   │   ├── Categories.ts
│   │   ├── Collections.ts
│   │   ├── ProductAttributes.ts
│   │   ├── AttributeGroups.ts
│   │   ├── ProductVariants.ts
│   │   ├── Makers.ts
│   │   ├── Media.ts
│   │   ├── Tags.ts
│   │   ├── Customers.ts
│   │   ├── Orders/
│   │   │   ├── index.ts
│   │   │   └── hooks/
│   │   │       ├── updateProductSalesTotals.ts
│   │   │       └── sendOrderNotifications.ts
│   │   ├── Discounts.ts
│   │   ├── Reviews.ts
│   │   ├── ShippingMethods.ts
│   │   ├── Pages.ts
│   │   ├── FAQs.ts
│   │   └── Testimonials.ts
│   │
│   ├── globals/                     # Payload Singleton Definitions
│   │   ├── HomepageLayout.ts
│   │   ├── Header.ts
│   │   ├── Footer.ts
│   │   ├── Navigation.ts
│   │   ├── StoreSettings.ts
│   │   ├── SEOSettings.ts
│   │   └── AnnouncementBar.ts
│   │
│   ├── blocks/                      # Block Schema Definitions for CMS Builder
│   │   ├── HeroSlider.ts
│   │   ├── PromoSplitBanners.ts
│   │   ├── CategoryQuadGrid.ts
│   │   ├── ProductShowcase.ts
│   │   ├── CollectionShowcase.ts
│   │   ├── InstagramCommunity.ts
│   │   └── NewsletterBar.ts
│   │
│   ├── components/                  # React UI Components
│   │   ├── cms/                     # Dynamic CMS Block Renderers
│   │   │   ├── component-generation.tsx # Centralized Registry
│   │   │   └── blocks/
│   │   │       ├── HeroSlider.tsx
│   │   │       ├── PromoSplitBanners.tsx
│   │   │       ├── CategoryQuadGrid.tsx
│   │   │       ├── ProductShowcase.tsx
│   │   │       ├── CollectionShowcase.tsx
│   │   │       ├── InstagramCommunity.tsx
│   │   │       └── NewsletterBar.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx           # Sticky nav with cart badge
│   │   │   ├── Footer.tsx           # 4-Column editorial footer
│   │   │   ├── AnnouncementBar.tsx  # Dynamic announcement strip
│   │   │   ├── NavigationMenu.tsx   # Multi-level dropdowns
│   │   │   └── CartDrawer.tsx       # Slide-out mini-cart
│   │   ├── product/
│   │   │   ├── ProductCard.tsx      # Matching reference image styling
│   │   │   ├── ProductGrid.tsx      # Responsive CSS Grid
│   │   │   ├── ProductGallery.tsx   # Square image viewer with thumbnails
│   │   │   ├── CustomOrderForm.tsx  # Inscription & photo uploader
│   │   │   ├── VariantSelector.tsx  # Option pill selector
│   │   │   └── SpecificationsTable.tsx # Dynamic attributes table
│   │   └── ui/                      # Base Atoms (Buttons, Inputs, Badges, Modals)
│   │
│   ├── lib/                         # Core Utilities & Singletons
│   │   ├── payload.ts               # Payload Local API client singleton
│   │   ├── safe-action.ts           # Type-safe server actions wrapper
│   │   ├── utils.ts                 # ClassName merger (clsx + twMerge)
│   │   └── formatters.ts            # Currency (PKR/USD) & date formatters
│   │
│   ├── services/                    # Business Logic Subsystems
│   │   ├── collection-rule-engine.ts# Dynamic rule evaluator
│   │   ├── cart-service.ts          # Server-side cart verification
│   │   ├── order-service.ts         # Order creation & inventory locking
│   │   └── notification-service.ts  # Resend email & WhatsApp triggers
│   │
│   ├── store/                       # Client State Stores
│   │   └── useCartStore.ts          # Zustand cart store with localStorage sync
│   │
│   └── types/                       # TypeScript Interfaces
│       ├── payload-types.ts         # Auto-generated by Payload CLI
│       └── storefront.ts            # Client-specific interfaces
```

---

### 11.2 Directory Responsibilities & Separation of Concerns

1. **`src/collections/` & `src/globals/`:** Strictly define database schemas, validation rules, and lifecycle hooks. They have zero client React dependencies.
2. **`src/components/cms/`:** Bridge between Payload block data and React presentation components.
3. **`src/services/`:** Encapsulates business logic (rule evaluation, inventory checks, payment processing) away from React view templates.
4. **`src/app/(storefront)/`:** Pure React Server Components handling data fetching via the Local API, route parameters, and rendering.

---

## 12. Dynamic Routing, Rendering Paradigms & Data Fetching

### 12.1 Storefront Route Inventory & Server Component Data Fetching

| Route Pattern | Next.js Page File | Data Fetching Pattern | Cache Strategy |
| :--- | :--- | :--- | :--- |
| `/` | `(storefront)/page.tsx` | `payload.findGlobal({ slug: 'homepage-layout' })` | Cached, tag: `'homepage'` |
| `/shop` | `(storefront)/shop/page.tsx` | Dynamic query with searchParams filters | Cached, tag: `'products'` |
| `/products/[slug]` | `(storefront)/products/[slug]/page.tsx` | `payload.find({ where: { slug: params.slug } })` | Cached, tag: `'product-[slug]'` |
| `/category/[slug]` | `(storefront)/category/[slug]/page.tsx` | Category doc + associated products query | Cached, tag: `'category-[slug]'` |
| `/types/[slug]` | `(storefront)/types/[slug]/page.tsx` | ProductType doc + craft-filtered products | Cached, tag: `'type-[slug]'` |
| `/collections/[slug]`| `(storefront)/collections/[slug]/page.tsx`| Rule engine evaluation or manual products | Cached, tag: `'collection-[slug]'`|
| `/cart` | `(storefront)/cart/page.tsx` | Client hydration from Zustand store | Dynamic (Client-rendered) |
| `/checkout` | `(storefront)/checkout/page.tsx` | Dynamic Server Action for live stock check | Zero-cache dynamic route |
| `/order-success/[id]`| `(storefront)/order-success/[id]/page.tsx`| Fetch order by UUID + verification token | Dynamic SSR |
| `/[slug]` | `(storefront)/[slug]/page.tsx` | `payload.find({ collection: 'pages', where: { slug } })` | Cached, tag: `'page-[slug]'` |

---

### 12.2 Next.js Data Cache, ISR, and Tag-Based Revalidation (`revalidateTag`)

The storefront achieves sub-100ms page loads globally by combining Next.js Server-Side Caching with **On-Demand Tag Revalidation**:
- When a product is updated in Payload Admin, the `afterChange` hook calls:
  ```typescript
  revalidateTag('products')
  revalidateTag(`product-${doc.slug}`)
  revalidateTag('homepage')
  ```
- The Next.js data cache for those specific pages is immediately purged. The next visitor receives freshly rendered HTML directly from PostgreSQL without a site rebuild.

---

### 12.3 Pagination, Sorting, Search, and URL State Synchronization

- **URL as Single Source of Truth:** On catalog pages (`/shop`, `/category/[slug]`), active filters, sort orders, and page numbers are synchronized to URL query parameters:
  `https://daniaartwork.com/shop?type=crochet&price_max=5000&sort=price_asc&page=2`
- **Streaming Suspense:** Catalog product grids are wrapped in React `<Suspense>`, allowing the page frame and sidebar to render instantly while products stream in asynchronously.

---

## 13. Global Site Controls: Header, Navigation, Footer & Store Settings

### 13.1 Dynamic Multi-Level Navigation & Mega-Menu Management

Managed via the `Navigation` Global:
- Supports multi-level hierarchical items: Top Link -> Nested Dropdown Columns -> Direct Links.
- Dania can add promotional badges (e.g., `"HOT"`, `"NEW"`) directly beside menu items from the admin panel.
- Category links and Product Type links are selected via relationship pickers rather than typing raw URLs.

---

### 13.2 Announcement Bar with Scheduling & Dismissal Logic

Managed via the `AnnouncementBar` Global:
- **Fields:** `messageText`, `linkUrl`, `backgroundColor`, `textColor`, `startsAt`, `expiresAt`, `isActive`.
- **Client Storage:** Visitors can click an "X" button to dismiss the banner, storing a timestamp in `localStorage` to prevent re-displaying it during the same session.

---

### 13.3 Editorial 4-Column Footer & Social Profile Hub

Configured in `Footer` Global to replicate [reference-image.png](file:///d:/dania-artwork-website/reference-image.png):
- **Column 1 (Brand & Contact):** Botanical logo, studio phone, support email.
- **Column 2 (Store Links):** Dynamic link list (Home, Shop, Story, Blog).
- **Column 3 (Customer Service):** My Cart, Shipping & Delivery, Return Policy, FAQs, Contact.
- **Column 4 (Social Community):** Dynamic social media icon links (Instagram, Pinterest, Facebook, YouTube).

---

### 13.4 Store Settings Global (Currency, Tax, Contact, WhatsApp Support)

- Base currency configuration: `PKR` (Rs.) or `USD` ($).
- **Floating WhatsApp Support Button:** Toggle to enable/disable a persistent floating WhatsApp contact pill on the storefront, pre-populating a message:
  *"Hi Dania! I have a question about the [Product Name] on your store."*

---

## 14. Handmade E-Commerce Workflows & Workshop Fulfillment Mechanics

### 14.1 Custom Art Commission Pipeline & Customer Reference Ingestion

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Store as Next.js Storefront
    participant Storage as Cloudflare R2
    participant DB as Payload & Postgres
    actor Dania as Artisan Workshop

    Customer->>Store: Fills Custom Form (Notes + Chooses Reference Photo)
    Store->>Storage: Generates Pre-Signed Upload URL
    Store->>Storage: Uploads Image Directly (Bypasses Serverless Body Limit)
    Storage-->>Store: Returns Public Secure Media URL
    Customer->>Store: Submits Order & Executes Payment
    Store->>DB: Creates Order with status: "in_crafting_queue"
    DB->>Dania: Workshop Dashboard Notification + Email Alert
    Note over Dania: Dania inspects reference image & begins crafting
    Dania->>DB: Updates Status -> "artisan_crafting"
    DB-->>Customer: WhatsApp/Email: "Dania has begun crafting your artwork!"
    Dania->>DB: Updates Status -> "ready_to_ship" (Attaches photo of finished item)
    Dania->>DB: Dispatches via Courier & Enters Tracking Number -> "dispatched"
    DB-->>Customer: Shipping Confirmation + Courier Tracking Link
```

---

### 14.2 Preparation Time Window Calculation for Mixed Carts

When an order contains both a ready-to-ship painting and a made-to-order crochet bouquet:
$$\text{Order Prep Days} = \max(\text{Item}_1.\text{prepDays}, \text{Item}_2.\text{prepDays}, \dots)$$
The cart drawer and checkout confirmation explicitly notify the customer:
*"Your order contains handcrafted made-to-order items. The entire package will ship together in 5–7 business days."*

---

### 14.3 Workshop Fulfillment State Machine & Kanban Dashboard

The `Orders` collection in Payload Admin features a custom React Kanban view allowing Dania to visually drag orders across fulfillment stages:
1. `pending_payment` -> Awaiting gateway confirmation.
2. `in_crafting_queue` -> Paid order queued for workshop materials.
3. `artisan_crafting` -> Currently on the easel / crochet hook.
4. `ready_to_ship` -> Crafting complete; packaged in studio.
5. `dispatched` -> Handed to courier (TCS/Trax/DHL); tracking code logged.
6. `delivered` -> Confirmed delivered to recipient.

---

### 14.4 Multi-Channel Customer Notifications (Email, WhatsApp, SMS)

Triggered automatically by order status transitions:
- **Transactional Emails:** Delivered via **Resend** using clean, responsive HTML email templates styled with the store's brand colors.
- **WhatsApp Updates:** Integrated via WhatsApp Cloud API to deliver instant notifications in Pakistan when orders are dispatched.

---

### 14.5 Return, Cancellation, and Refund Management

- **Custom Order Policy:** Made-to-order items display a clear policy notice: *"Because this item is crafted specifically to your personal specifications, custom orders cannot be cancelled once crafting has commenced."*
- **Damaged Goods Protection:** If an item is damaged in transit, the customer submits photo proof through the contact form, allowing Dania to initiate an internal exchange or partial refund.

---

## 15. Payment Gateways & Financial Settlement Strategy

### 15.1 Domestic Pakistan Gateways (Safepay, Paymob, COD with OTP, Raast/IBFT)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                       PAKISTAN PAYMENT GATEWAYS: ENGINEERING AUDIT                          │
├──────────────────┬─────────────────┬─────────────────┬──────────────────────────────────────┤
│ Provider         │ Regulatory State│ Settlement Time │ Technical Evaluation & Suitability   │
├──────────────────┼─────────────────┼─────────────────┼──────────────────────────────────────┤
│ **Safepay**      │ SBP PSO/PSP     │ T + 2 / T + 3   │ **TOP RECOMMENDATION FOR CARDS.**    │
│                  │ Pilot Approval  │ Business Days   │ Modern developer API, hosted iframe, │
│                  │                 │                 │ Visa, Mastercard, PayPak, EasyPaisa. │
├──────────────────┼─────────────────┼─────────────────┼──────────────────────────────────────┤
│ **Paymob PK**    │ SBP PSO/PSP     │ T + 2           │ Robust enterprise alternative.       │
│                  │ Licensed        │ Business Days   │ Cards, wallets, bank direct debit.   │
├──────────────────┼─────────────────┼─────────────────┼──────────────────────────────────────┤
│ **Cash on**      │ Courier Handled │ Weekly Courier  │ **ESSENTIAL IN PAKISTAN (60-70% vol)│
│ **Delivery (COD)│ (TCS/Trax/CallC)│ Remittance      │ Zero gateway friction; high RTO risk.│
├──────────────────┼─────────────────┼─────────────────┼──────────────────────────────────────┤
│ **Manual Bank**  │ Direct Bank     │ Instant         │ **IDEAL FOR HIGH-VALUE ARTWORKS.**   │
│ **Transfer/1Bill**│ (Raast/IBFT)    │ Verification    │ Zero fees. Customer uploads receipt. │
└──────────────────┴─────────────────┴─────────────────┴──────────────────────────────────────┘
```

#### Detailed Domestic Payment Workflows:
1. **Safepay (Primary Card Gateway):**
   - Regulated by the State Bank of Pakistan.
   - Requires: Pakistani NTN, business bank account, CNIC.
   - Customer completes checkout -> Redirected to Safepay secure checkout -> Safepay dispatches an HMAC SHA-256 signed webhook to `/api/webhooks/safepay` -> Payload marks order as `paid`.
2. **Cash on Delivery (COD) with Anti-Fraud OTP:**
   - Essential for local Pakistani e-commerce conversion.
   - When selected, a 4-digit SMS OTP is sent to the customer's phone before the order is confirmed, minimizing Return-to-Origin (RTO) courier losses.
3. **Direct Bank Transfer (Raast / IBFT):**
   - For high-ticket artwork (e.g., PKR 25,000+), customers can transfer directly to Dania's bank account via Raast ID and upload their screenshot receipt during checkout.

---

### 15.2 Cross-Border International Gateways (Merchant of Record / Stripe)

- **The Pakistan Stripe Limitation:** Stripe cannot be directly registered with a local Pakistani bank account.
- **Recommended International Solution:** **Merchant of Record (Lemon Squeezy / Paddle)**:
  - Handles international credit cards, Apple Pay, Google Pay, and global VAT/sales taxes.
  - Pays out directly to a local Payoneer or Wise account in Pakistan without requiring foreign company formation.
  - If a foreign entity (e.g., US LLC formed via Stripe Atlas) is available, native **Stripe Checkout** is integrated directly.

---

### 15.3 Multi-Gateway Router & Webhook Signature Idempotency

- **Smart Payment Router:** The checkout interface inspects the selected delivery country and currency, automatically rendering Safepay/COD for Pakistan and Stripe/Lemon Squeezy for international customers.
- **Webhook Idempotency:** Webhooks store the gateway's unique transaction ID (`transactionId`) with a SQL unique constraint, ensuring duplicate webhook retries cannot trigger double order processing.

---

## 16. Security, Validation, and Access Control

### 16.1 Multi-Tier Role-Based Access Control (RBAC)

Payload collections enforce strict access control callbacks:
- **`admin` (Dania):** Unrestricted access to all collections, financials, user roles, and global configurations.
- **`artisan_assistant`:** Can view orders, update crafting statuses, and manage product inventory, but cannot access store settings, delete orders, or alter payment keys.
- **`customer`:** Can only access their personal profile, view their own order history, and submit reviews.
- **Public:** Can read published products, categories, collections, and content blocks. All mutation endpoints are locked.

---

### 16.2 Field-Level Access Control & Financial Mutation Immutability

Critical financial fields on the `Orders` collection (`totalAmount`, `subtotal`, `paymentStatus`) use field-level access control:
```typescript
access: {
  update: ({ req: { user } }) => user?.role === 'admin', // Customers cannot alter order totals
}
```

---

### 16.3 PCI-DSS SAQ-A Compliance & Secret Isolation

- **SAQ-A Eligibility:** The platform never stores, processes, or transmits raw credit card numbers. All card collection is handled via hosted iframes or checkout redirects provided by Safepay and Stripe.
- **Secret Isolation:** Payment API secret keys and webhook signing secrets are stored strictly in server-side environment variables (`.env.local`), never exposed to client-side bundles via `NEXT_PUBLIC_` prefixes.

---

### 16.4 Input Validation (Zod), Rate Limiting, and Bot Defense

- **Zod Validation:** All Server Actions and checkout endpoints validate input payloads against strict Zod schemas before processing.
- **Rate Limiting:** Public checkout endpoints and contact forms are rate-limited via **Upstash Redis** (e.g., max 5 checkout attempts per IP per 10 minutes) to prevent card-testing attacks and spam.

---

## 17. Performance, Query Optimization & Scalability Engineering

### 17.1 PostgreSQL Indexing Strategy & Foreign Key Constraints

To maintain instant query performance as the product catalog grows to thousands of items:
```sql
-- Core performance indices in PostgreSQL
CREATE INDEX idx_products_slug ON products (slug);
CREATE INDEX idx_products_status ON products (status);
CREATE INDEX idx_products_type ON products (product_type_id);
CREATE INDEX idx_products_sales ON products (total_sales DESC);
CREATE INDEX idx_products_created ON products (created_at DESC);
CREATE INDEX idx_products_dynamic_attrs ON products USING gin (dynamic_attributes);

-- Foreign key constraints with explicit cascading policies
ALTER TABLE products 
  ADD CONSTRAINT fk_products_type 
  FOREIGN KEY (product_type_id) REFERENCES product_types(id) 
  ON DELETE RESTRICT;
```

---

### 17.2 Relationship Depth Optimization & Payload Query Pagination

- **Depth Control:** By default, Payload queries use `depth: 0` or `depth: 1` to prevent fetching circular relationship trees. Only specific routes (e.g., PDP) selectively request `depth: 2` to resolve makers and gallery media.
- **Cursor/Page Pagination:** All catalog endpoints enforce a strict default limit of 12 items per page (`limit: 12`), preventing large database payloads.

---

### 17.3 Media Storage Pipeline: Cloudflare R2 + Next.js Image Optimization

1. **Storage:** All media uploads are offloaded directly to **Cloudflare R2** via `@payloadcms/storage-s3`. Local server disks store zero user uploads.
2. **Zero Egress Bandwidth:** Unlike AWS S3, Cloudflare R2 charges **\$0.00 for egress bandwidth**, eliminating unexpected traffic bills.
3. **Next.js Image CDN:** Storefront images utilize `<Image>` from `next/image`, which converts assets into next-generation **AVIF** and **WebP** formats with responsive resolution downscaling.

---

### 17.4 Disaster Recovery & Automated Encrypted Database Backups

- Automated nightly PostgreSQL dumps (`pg_dump`) executed via cron.
- Backup files are GPG-encrypted and synchronized to an isolated, geographically distinct backup storage bucket with a 30-day retention cycle.

---

## 18. Hosting, Infrastructure & Multi-Environment Deployment

### 18.1 Multi-Environment Architecture: Local, Staging, and Production

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       MULTI-ENVIRONMENT LIFECYCLE                          │
├─────────────────────┬──────────────────────────┬────────────────────────────┤
│ Environment         │ Hosting Platform         │ Database & Storage         │
├─────────────────────┼──────────────────────────┼────────────────────────────┤
│ **1. Local Dev**    │ Developer Machine        │ Local Docker Postgres +    │
│                     │ (`localhost:3000`)       │ Local Filesystem Uploads   │
├─────────────────────┼──────────────────────────┼────────────────────────────┤
│ **2. Staging**      │ Vercel (Hobby/Preview)   │ Neon Serverless Postgres + │
│                     │ or Staging Subdomain     │ Cloudflare R2 Staging      │
├─────────────────────┼──────────────────────────┼────────────────────────────┤
│ **3. Production**   │ Hetzner Linux VPS        │ Dedicated PostgreSQL 16 +  │
│                     │ (`daniaartwork.com`)     │ Cloudflare R2 Production   │
└─────────────────────┴──────────────────────────┴────────────────────────────┘
```

---

### 18.2 Option 1 (Recommended): Dedicated Ubuntu VPS with PM2, Nginx, and Postgres

The most performant and cost-effective production deployment:
- **Server:** Hetzner Cloud CPX21 (3 vCPU AMD, 4GB RAM, 80GB NVMe) located in Germany/Finland.
- **Reverse Proxy:** Nginx with HTTP/2 and Let's Encrypt SSL (`certbot`).
- **Process Manager:** PM2 running a cluster of Next.js instances on port 3000.
- **Database:** PostgreSQL 16 running locally on the VPS with unix domain socket connections for maximum throughput.

---

### 18.3 Option 2 (Managed Serverless): Vercel Pro + Neon Postgres + Cloudflare R2

The zero-DevOps alternative:
- **Compute:** Vercel Pro (\$20/seat/month).
- **Database:** Neon Serverless PostgreSQL Scale Plan (\$19/month).
- **Media:** Cloudflare R2 (Free tier up to 10GB, \$0.015/GB thereafter).
- **Advantage:** Automated Git deployments with zero server management.

---

### 18.4 Real-World Infrastructure Cost Estimation Table

| Infrastructure Component | Option 1: Dedicated Linux VPS (Recommended) | Option 2: Managed Serverless (Vercel Pro) |
| :--- | :--- | :--- |
| **Compute / Application Server** | Hetzner CPX21 (3 vCPU / 4GB RAM): **~\$7.50 / month** | Vercel Pro: **\$20.00 / month** |
| **Database Engine** | PostgreSQL 16 (Included on VPS): **\$0.00** | Neon Postgres Scale Plan: **\$19.00 / month** |
| **Media & File Storage** | Cloudflare R2 (10GB Free, \$0 Egress): **\$0.00** | Cloudflare R2: **\$0.00** |
| **SSL & CDN Acceleration** | Cloudflare Free Plan + Let's Encrypt: **\$0.00** | Vercel Edge Network: **Included** |
| **Transactional Email (Resend)**| Free Tier (3,000 emails/month): **\$0.00** | Free Tier: **\$0.00** |
| **Domain Registration (.com)** | Yearly \$12 (\$1.00/month): **\$1.00 / month** | Yearly \$12: **\$1.00 / month** |
| **TOTAL ESTIMATED MONTHLY RUNNING COST** | **~\$8.50 / month** | **~\$40.00 / month** |

*Note: All pricing estimates reflect current market rates and are subject to third-party provider terms.*

---

## 19. Complete Database & Relationship Architecture

### 19.1 Complete Entity Relationship Diagram (Mermaid ERD)

```mermaid
erDiagram
    ProductTypes ||--o{ AttributeGroups : "has"
    AttributeGroups ||--|{ ProductAttributes : "contains"
    ProductTypes ||--o{ Products : "classifies"
    Makers ||--o{ Products : "crafts"
    Products ||--o{ ProductVariants : "has"
    Products }o--o{ Categories : "categorized in"
    Products }o--o{ Collections : "grouped in"
    Products }o--o{ Tags : "tagged with"
    Products ||--o{ Reviews : "receives"
    
    Customers ||--o{ Orders : "places"
    Customers ||--o{ Reviews : "submits"
    
    Orders ||--|{ OrderItems : "contains"
    Orders ||--o| Discounts : "applies"
    Orders ||--o| ShippingMethods : "uses"

    Products {
        uuid id PK
        varchar title
        varchar slug UK
        varchar sku UK
        varchar status
        varchar inventoryType
        numeric price
        numeric salePrice
        integer stockQuantity
        integer prepTimeMinDays
        integer prepTimeMaxDays
        boolean allowCustomNotes
        boolean allowRefUpload
        uuid productTypeId FK
        uuid makerId FK
        jsonb dynamicAttributes "EAV values"
        boolean isFeatured
        boolean isNewArrival
        integer totalSales
        timestamp createdAt
    }

    ProductTypes {
        uuid id PK
        varchar name UK
        varchar slug UK
        uuid[] attributeGroupIds FK
        text description
        uuid featuredImageId FK
        boolean isActive
    }

    AttributeGroups {
        uuid id PK
        varchar name
        varchar slug UK
        integer displayOrder
    }

    ProductAttributes {
        uuid id PK
        uuid groupId FK
        varchar name
        varchar slug UK
        varchar type
        jsonb options
        varchar unit
        boolean isRequired
        boolean showOnProductPage
        boolean isFilterable
        integer displayOrder
    }

    Categories {
        uuid id PK
        varchar name
        varchar slug UK
        uuid parentId FK
        uuid thumbnailId FK
        boolean isVisible
        integer displayOrder
    }

    Collections {
        uuid id PK
        varchar title
        varchar slug UK
        varchar collectionMode "manual | rule_based"
        jsonb ruleConfig
        uuid bannerId FK
        timestamp startsAt
        timestamp expiresAt
        boolean isActive
    }

    Orders {
        uuid id PK
        varchar orderNumber UK
        uuid customerId FK
        varchar status
        varchar paymentStatus
        varchar paymentMethod
        numeric subtotal
        numeric shippingFee
        numeric discountTotal
        numeric totalAmount
        jsonb shippingAddress
        varchar trackingNumber
        timestamp createdAt
    }

    OrderItems {
        uuid id PK
        uuid orderId FK
        uuid productId FK
        varchar productTitleSnapshot
        numeric unitPriceSnapshot
        integer quantity
        text customNotes
        jsonb referenceImageUrls
    }

    Customers {
        uuid id PK
        varchar email UK
        varchar passwordHash
        varchar fullName
        varchar phone
    }

    Reviews {
        uuid id PK
        uuid productId FK
        uuid customerId FK
        integer rating
        varchar title
        text comment
        varchar status
    }

    Discounts {
        uuid id PK
        varchar code UK
        varchar type
        numeric value
        timestamp validUntil
        boolean isActive
    }
```

---

### 19.2 Master Catalog of Collections & Globals

| Name | Type | Primary Purpose | Key Relationships |
| :--- | :--- | :--- | :--- |
| `Products` | Collection | Core physical & made-to-order catalog items | `ProductTypes`, `Categories`, `Makers`, `Variants`, `Media` |
| `ProductTypes` | Collection | High-level craft disciplines (Crochet, Paintings) | `AttributeGroups`, `Categories`, `Media` |
| `AttributeGroups` | Collection | Organizes attributes into logical sections | `ProductAttributes` |
| `ProductAttributes` | Collection | Field definitions for dynamic specifications | `AttributeGroups` |
| `Categories` | Collection | Hierarchical organizational taxonomy | `Categories` (Self-parent), `Media` |
| `Collections` | Collection | Curated & dynamic merchandising showcases | `Products` (Manual mode), `Media` |
| `ProductVariants` | Collection | SKU combinations (Color, Size) | `Products`, `Media` |
| `Makers` | Collection | Artisan creator biographies | `Media` |
| `Media` | Collection | Cloudflare R2 uploaded image assets | S3 Storage Adapter |
| `Tags` | Collection | Search & keyword tagging | `Products` |
| `Customers` | Collection | Authenticated user profiles & addresses | `Orders`, `Reviews` |
| `Orders` | Collection | Customer purchase records | `Customers`, `OrderItems`, `Discounts` |
| `OrderItems` | Embedded/Rel | Snapshot of purchased line items | `Products`, `ProductVariants` |
| `Discounts` | Collection | Promotional coupon codes | `Orders` |
| `Reviews` | Collection | Customer product ratings & moderation | `Products`, `Customers` |
| `ShippingMethods` | Collection | Delivery zones, fees & free shipping rules | `Orders` |
| `Pages` | Collection | Dynamic block-based editorial pages | Layout Blocks |
| `FAQs` | Collection | Structured questions & answers | None |
| `Testimonials` | Collection | Customer feedback & press quotes | `Media` |
| `Banners` | Collection | Reusable promotional strips | `Media` |
| `HomepageLayout` | Global | Configures homepage block order & content | Layout Blocks |
| `Header` | Global | Top navigation links & mobile menu | `Navigation` |
| `Footer` | Global | 4-column footer links & contact info | `Navigation` |
| `Navigation` | Global | Multi-level menu tree & mega-menus | `Categories`, `Collections` |
| `StoreSettings` | Global | Currency, contact info, WhatsApp support | None |
| `SEOSettings` | Global | Site-wide fallback meta tags & OG image | `Media` |
| `AnnouncementBar` | Global | Header announcement message & active dates | None |

---

## 20. Admin Dashboard User Experience: Step-by-Step Non-Technical Workflows

### Workflow A: Create a New Product Type with Custom Attributes
1. Dania logs into `/admin` -> Navigates to **Catalog** -> **Product Types** -> Clicks **Create New**.
2. Enters Name: `Resin Art`, Slug: `resin-art`, uploads a banner image, and selects associated categories.
3. Navigates to **Attribute Groups** -> Clicks **Create New**: `Resin Specifications`.
4. Navigates to **Product Attributes** -> Adds:
   - `Resin Type` (Type: `select`, Options: *Epoxy, UV Resin, Polyurethane*).
   - `Curing Time` (Type: `number`, Unit: *hours*).
5. Links these attributes to the `Resin Specifications` group.
6. Saves and publishes. The new craft type is immediately available for product creation and navigation assignment.

### Workflow B: Create a Made-to-Order Handmade Product
1. Navigates to **Products** -> Clicks **Create New**.
2. Enters Title: `Hand-Poured Ocean Waves Resin Tray`, Price: `4,500 PKR`.
3. Selects Product Type: `Resin Art`. The custom `Resin Type` and `Curing Time` fields appear instantly in the form.
4. Selects Inventory Type: `Made to Order`.
5. Sets Preparation Time: Min: `4 days`, Max: `7 days`.
6. Checks `Allow Custom Notes` and enters prompt: *"Enter custom beach name to be engraved on the wood border"*.
7. Uploads 4 square photos to the gallery.
8. Clicks **Publish**. Item goes live on the storefront with made-to-order badges and customization inputs.

### Workflow C: Create a Dynamic "Hot Offers" Collection
1. Navigates to **Collections** -> Clicks **Create New**.
2. Enters Title: `Hot Offers`, Slug: `hot-offers`.
3. Selects Collection Mode: `Rule-Based`.
4. Sets Rule: `salePrice` -> `greater_than` -> `0`.
5. Sets Sort: `salePrice_desc`, Limit: `12`.
6. Clicks **Save**. Any product with an active sale price is automatically included.

### Workflow D: Create an Automated "Best Sellers" Collection
1. Navigates to **Collections** -> Clicks **Create New**.
2. Enters Title: `Best Sellers`, Slug: `best-sellers`.
3. Selects Collection Mode: `Rule-Based`.
4. Sets Rule: `totalSales` -> `greater_than` -> `0`.
5. Sets Sort: `totalSales_desc` (Orders products by verified completed purchases).
6. Uploads a collection banner and clicks **Publish**.

### Workflow E: Reorder, Add, or Remove Homepage Sections
1. Navigates to **Globals** -> **Homepage Layout**.
2. Dania sees the list of active sections: Hero Slider, Category Quad Grid, Promo Split Banners, Product Showcase.
3. To feature the new "Hot Offers" collection: Clicks **Add Block** -> Selects `CollectionShowcase`.
4. Selects `Hot Offers` from the dropdown, enters Title: `"LIMITED TIME DEALS"`.
5. Drags the block up between the Category Quad Grid and Promo Banners.
6. Clicks **Save**. The live homepage updates within 1 second.

### Workflow F: Create an Editorial Brand Story Page Using the Block Builder
1. Navigates to **Pages** -> Clicks **Create New**.
2. Enters Title: `Our Workshop Story`, Slug: `workshop-story`.
3. Under Layout, clicks **Add Block** -> Selects `ImageTextSection` (Uploads photo of Dania crafting crochet, writes studio background).
4. Clicks **Add Block** -> Selects `RichText` (Writes artisan manifesto).
5. Clicks **Add Block** -> Selects `InstagramCommunity` (Embeds live studio gallery).
6. Clicks **Publish**. Page is instantly accessible at `daniaartwork.com/workshop-story`.

---

## 21. 12-Phase Implementation Roadmap

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       12-PHASE IMPLEMENTATION MASTER PLAN                   │
├─────────────────────────────────────────────────────────────────────────────┤
│ [Phase 1: Project Foundation, Next.js 15 & Payload 3.x Bootstrapping]      │
│ [Phase 2: Database Provisioning, Drizzle ORM & Cloudflare R2 Pipeline]     │
│ [Phase 3: Core Relational Collections (Products, Types, Categories)]        │
│ [Phase 4: Dynamic Attributes EAV Engine & JSONB Validation Hooks]           │
│ [Phase 5: Dynamic Collections & Automated Rule Engine]                      │
│ [Phase 6: Visual Design System & Atomic UI Components (Reference Asset)]    │
│ [Phase 7: Centralized Component Registry & Dynamic Block Renderer]          │
│ [Phase 8: Storefront Pages, App Router Layouts & Streaming Suspense]        │
│ [Phase 9: Shopping Cart, Custom Inscription Forms & S3 Direct Uploads]      │
│ [Phase 10: Payment Gateways (Safepay, COD OTP, Raast) & Workshop Orders]    │
│ [Phase 11: Security Hardening, SEO (JSON-LD), and Performance Tuning]       │
│ [Phase 12: Production Deployment, Monitoring, and Client Handover]          │
└─────────────────────────────────────────────────────────────────────────────┘
```

| Phase | Core Objective | Key Deliverables | Testing & Verification Requirement |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Monorepo Setup | Next.js 15 App Router + Payload 3.x embedded in `src/app/(payload)` | Local boot of `/admin` and storefront on port 3000. |
| **Phase 2** | Database & Storage | PostgreSQL connection pool + Cloudflare R2 storage adapter | Verify image upload to R2 and database write via Drizzle. |
| **Phase 3** | Core Catalog | `Products`, `ProductTypes`, `Categories`, `Makers`, `Media` | Seed initial test products and verify relationship depth. |
| **Phase 4** | Dynamic Attributes | `AttributeGroups`, `ProductAttributes`, JSONB hooks | Test creating a new attribute in Admin and saving to product. |
| **Phase 5** | Rule Engine | `Collections` schema + JSON Logic dynamic query evaluator | Verify "Best Sellers" sorts by `totalSales` automatically. |
| **Phase 6** | Design System | Codify CSS tokens, typography, and card specs from reference image | Visual comparison against `reference-image.png`. |
| **Phase 7** | Block Registry | `component-generation.tsx` + 10 polymorphic block renderers | Test rendering blocks from `HomepageLayout` Global. |
| **Phase 8** | Storefront Pages | Dynamic SSR/ISR routes (`/`, `/shop`, `/products/[slug]`, etc.) | Verify sub-100ms TTFB and on-demand cache revalidation. |
| **Phase 9** | Cart & Customization | Zustand cart drawer + inscription & customer photo uploader | Test client-to-R2 direct upload of reference photos. |
| **Phase 10**| Payments & Orders | Safepay checkout + COD SMS OTP + Admin Kanban Order View | Execute test sandbox transaction and verify webhook signature. |
| **Phase 11**| Hardening & SEO | Zod validation + Rate limiting + Schema.org JSON-LD | Verify 95+ Google Lighthouse score across mobile & desktop. |
| **Phase 12**| Launch & Handover | Linux VPS production deployment + domain SSL + client training | Live end-to-end purchase on production with real card. |

---

## 22. Critical Architectural Boundaries & Operational Limitations

### 22.1 What the Store Owner Can Do Autonomously vs. What Requires a Developer

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          OPERATIONAL BOUNDARY MATRIX                        │
├──────────────────────────────────────────┬──────────────────────────────────┤
│ 100% STORE OWNER AUTONOMY (NO CODE)      │ REQUIRES DEVELOPER INTERVENTION  │
├──────────────────────────────────────────┼──────────────────────────────────┤
│ • Add new Craft Types (e.g. Resin Art)   │ • Building an entirely new React │
│ • Add new Attribute Groups & Attributes  │   Component not in the registry  │
│ • Create new Categories & Subcategories  │ • Integrating a brand-new        │
│ • Create Dynamic Collections (e.g. Sale) │   payment gateway (e.g., ApplePay│
│ • Reorder/Add/Remove Homepage Sections   │   Direct)                        │
│ • Toggle Ready-to-Ship vs Made-to-Order  │ • Changing the physical          │
│ • Create new Editorial Pages & FAQs      │   PostgreSQL database engine     │
│ • Update Pricing, Discounts, and Stock   │ • Modifying core CSS framework   │
│ • Manage Orders in Workshop Kanban       │   tokens or responsive grid logic│
└──────────────────────────────────────────┴──────────────────────────────────┘
```

---

### 22.2 Architectural Safeguards Against Administrative Degradation

1. **Input Sanitation & Boundaries:** All text fields enforce sensible length constraints to prevent database bloat.
2. **Safe Deletions:** Products referenced in historical orders cannot be deleted (`ON DELETE RESTRICT`). They can only be archived.
3. **Automated Slug Normalization:** URL slugs automatically strip special characters and lowercase text, maintaining SEO integrity.
4. **Fallback Renders:** If Dania configures a block with missing imagery or text, the component renders clean, graceful fallbacks without throwing runtime errors.

---

*End of Architecture Specification V2.*  
*Compiled & Validated for Dania Artwork & Handmade Crafts Platform.*  
*Ready for Phase 1 Implementation upon Client Authorization.*
