> **Historical planning document.** It describes the original plan, not the built site. Several planned features do not exist (the collections rule engine, the attribute engine, Meilisearch, Neon hosting, a newsletter block) and the database is PostgreSQL 18 in Docker. For how the project really works, read `CLAUDE.md`; for the current state of open issues, `docs/SITE_REVIEW_2026-12-29.md`.

# Comprehensive Architecture & Engineering Blueprint (V3)
## Production-Grade Headless E-Commerce Platform for Handmade Artwork, Crafts & Bespoke Commissions

- **Project Identifier:** Dania Artwork & Handmade Crafts Store
- **Document Identifier:** `HANDMADE_ECOMMERCE_ARCHITECTURE_V3.md`
- **Revision:** Version 3.0 (Master Engineering Blueprint)
- **Target Tech Stack:** Next.js 15 (App Router, Server Components, TypeScript) + Payload CMS 3.x (Native Embedded Engine, PostgreSQL / Drizzle ORM) + Tailwind CSS + Lenis Smooth Scrolling
- **Version Control & Repository Identity:** GitHub Account: `AsharTasneem`
- **Status:** Approved Production Architecture Plan — Ready for Phased Git-Branch Implementation

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [V2 Review and V3 Improvements](#2-v2-review-and-v3-improvements)
3. [Project Vision and Requirements](#3-project-vision-and-requirements)
4. [Reference Image and UI Design System](#4-reference-image-and-ui-design-system)
5. [Technology Stack & Compatibility Matrix](#5-technology-stack--compatibility-matrix)
6. [Payload CMS 3.x and Next.js 15 Architecture](#6-payload-cms-3x-and-nextjs-15-architecture)
7. [Dynamic CMS Schema Architecture (Records vs. Code)](#7-dynamic-cms-schema-architecture-records-vs-code)
8. [Complete Collections and Globals Specification](#8-complete-collections-and-globals-specification)
9. [Dynamic Product Types](#9-dynamic-product-types)
10. [Dynamic Product Attributes (EAV + Typed JSONB Engine)](#10-dynamic-product-attributes-eav--typed-jsonb-engine)
11. [Dynamic Categories & Hierarchies](#11-dynamic-categories--hierarchies)
12. [Dynamic Collections & Rule Engine](#12-dynamic-collections--rule-engine)
13. [Dynamic Product Architecture](#13-dynamic-product-architecture)
14. [CMS Block Architecture & Schema Definitions](#14-cms-block-architecture--schema-definitions)
15. [Centralized Component Generation System (`component-generation.tsx`)](#15-centralized-component-generation-system-component-generationtsx)
16. [Individual Component File Structure](#16-individual-component-file-structure)
17. [Reusable Page Builder Architecture](#17-reusable-page-builder-architecture)
18. [Homepage Layout Management (`HomepageLayout` Global)](#18-homepage-layout-management-homepagelayout-global)
19. [Payload Lexical Rich Text Rendering](#19-payload-lexical-rich-text-rendering)
20. [Lenis Smooth Scrolling & GSAP Integration](#20-lenis-smooth-scrolling--gsap-integration)
21. [Frontend Folder Structure](#21-frontend-folder-structure)
22. [Payload CMS Folder Structure & Code Organization](#22-payload-cms-folder-structure--code-organization)
23. [Dynamic Routes and Data Fetching](#23-dynamic-routes-and-data-fetching)
24. [E-commerce Workflows (Handmade & Made-to-Order)](#24-e-commerce-workflows-handmade--made-to-order)
25. [Payment Gateways & Shipping Architecture](#25-payment-gateways--shipping-architecture)
26. [Security, Validation & Access Control](#26-security-validation--access-control)
27. [SEO Architecture & Structured Data](#27-seo-architecture--structured-data)
28. [Performance and Scalability](#28-performance-and-scalability)
29. [Vercel Deployment Feasibility Study](#29-vercel-deployment-feasibility-study)
30. [VPS Deployment Alternative](#30-vps-deployment-alternative)
31. [Database Relationship Architecture & Mermaid ERD](#31-database-relationship-architecture--mermaid-erd)
32. [Complete CMS Admin Workflows (A through K)](#32-complete-cms-admin-workflows-a-through-k)
33. [GitHub Branching Strategy (`AsharTasneem`)](#33-github-branching-strategy-ashartasneem)
34. [Phased Implementation Roadmap Mapped to Git Branches](#34-phased-implementation-roadmap-mapped-to-git-branches)
35. [Comprehensive Testing Strategy](#35-comprehensive-testing-strategy)
36. [Technical Limitations and Developer Responsibilities](#36-technical-limitations-and-developer-responsibilities)
37. [Final Architecture Decisions & Verdict](#37-final-architecture-decisions--verdict)

---

## 1. Executive Summary

This document establishes the definitive **V3 Production Engineering Architecture** for **Dania Artwork & Handmade Crafts**, a high-performance e-commerce platform engineered to showcase and sell bespoke paintings, crochet items, pipe cleaner floral sculptures, customized gifts, and future artisanal craft lines.

The platform unites **Next.js 15 (App Router, React Server Components, TypeScript)** with **Payload CMS 3.x (native in-process headless engine, Drizzle ORM, PostgreSQL)**. It achieves a dual objective:
1. **100% Administrative Autonomy:** The store owner can create craft types, define product specifications, organize categories, execute dynamic marketing campaigns ("Hot Offers", "Best Sellers"), reorder homepage sections, and publish editorial stories entirely through the Payload Admin UI without code modifications.
2. **Strict Engineering Rigor:** Zero hardcoded content, a strict no-fallback/no-placeholder policy, a single centralized component registry (`component-generation.tsx`), modular per-block React files, Lenis smooth scrolling with motion accessibility, and a structured multi-branch Git workflow managed under the GitHub identity **`AsharTasneem`**.

---

## 2. V2 Review and V3 Improvements

While the V2 architecture established a solid unified Next.js + Payload 3.x foundation, V3 introduces critical architectural refinements and resolves specific technical gaps:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       ARCHITECTURAL EVOLUTION: V2 -> V3                     │
├───────────────────────────────┬─────────────────────────────────────────────┤
│ Architectural Dimension       │ V3 Refinement & Technical Additions         │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Content Purity**            │ **Strict Zero-Hardcoding Policy:** No       │
│                               │ placeholder text, default strings, or dummy │
│                               │ fallback arrays in production components.   │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Rendering Policy**          │ **Strict No-Fallback Policy:** If CMS data  │
│                               │ exists, render it. If it does not exist, omit│
│                               │ the element gracefully; never render empty  │
│                               │ containers or dummy fallback assets.        │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Component Architecture**    │ Codified **One Central Component Registry**  │
│                               │ (`component-generation.tsx`) with 100%      │
│                               │ isolated, per-file block implementations.    │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Smooth Scrolling**          │ Dedicated **Lenis v1.x** architecture for   │
│                               │ Next.js App Router, with GSAP ticker sync,  │
│                               │ route lifecycle management, and reduced-    │
│                               │ motion preference safeguards.               │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Editorial Engine**          │ Reusable **Payload Lexical Rich Text**      │
│                               │ serialization component (`rich-text-section`│
│                               │ `.tsx`) supporting typed AST node rendering.│
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Deployment Audit**          │ Exhaustive **Vercel Feasibility Study**     │
│                               │ documenting serverless body limits (4.5 MB),│
│                               │ connection pooling, and direct R2 uploads.  │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Version Control**           │ Comprehensive multi-branch Git strategy     │
│                               │ tailored for GitHub account `AsharTasneem`. │
├───────────────────────────────┼─────────────────────────────────────────────┤
│ **Operational Workflows**     │ Expanded non-technical workflows from 6 to  │
│                               │ **11 practical step-by-step guides (A–K)**. │
└───────────────────────────────┴─────────────────────────────────────────────┘
```

---

## 3. Project Vision and Requirements

Dania Artwork operates at the intersection of fine art and handcrafted physical items. The business model combines:
- **Ready-to-Ship Original Art:** One-of-a-kind canvas paintings, resin coasters, framed sketches. Once sold, inventory hits 0.
- **Made-to-Order Crafts:** Crochet plushies, customized pipe cleaner floral bouquets, anniversary keepsakes. Inventory is not artificially constrained by stock counts; instead, orders depend on **crafting lead times** (e.g., "Ready to dispatch in 5–7 business days").
- **Client Commissions:** Highly personalized requests where customers provide custom text inscriptions, choose color palettes, or upload reference photos.
- **Dynamic Growth:** The artisan will introduce new product types (e.g., Stained Glass, Ceramic Pottery) over time. The platform must accommodate these without schema alterations or developer billable hours.

---

## 4. Reference Image and UI Design System

The visual identity is derived directly from [reference-image.png](file:///d:/dania-artwork-website/reference-image.png) (the *Soul & Lane* aesthetic), an editorial, tranquil, and artisanal layout.

```
+-----------------------------------------------------------------------------------------+
|  TOP UTILITY / ANNOUNCEMENT BAR: Sale | Shop | Our Story | Customers | Blog   FAQ | Contact | [Cart: 0]
+-----------------------------------------------------------------------------------------+
|                                  [ soul & lane / Dania Artwork ]                        |
|                                       (Botanical Leaf Logo)                             |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|   HERO SLIDER: "IN TUNE WITH THE ARTS"                                                  |
|   - Earthy lifestyle product showcase (Wall planter / Handmade Art)                     |
|   - Editorial serif display typography                                                  |
|   - Warm Tan / Ochre CTA Button: [ SHOP NOW ]                                           |
|   - Left/Right slider controls & bottom pagination dots                                 |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
|                                            |                                            |
|   PROMO SPLIT BANNER 1                     |   PROMO SPLIT BANNER 2                     |
|   - Image: Artisanal cards in wooden tray  |   - Image: Knitted throw in wicker basket  |
|   - Accent: Olive Green Background Box     |   - Accent: Warm Neutral Light Grey Box    |
|   - Tagline: "- NEW ARRIVALS -"            |   - Tagline: "- SALE -"                    |
|   - Headline: "SUMMER 18 COLLECTIONS"      |   - Headline: "UP TO 70% OFF"              |
|   - Button: Outlined [ SHOP NOW ]          |   - Button: Solid Slate [ SHOP NOW ]       |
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

### Design System Tokens (Tailwind CSS Variables)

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

---

## 5. Technology Stack & Compatibility Matrix

Every dependency in the V3 architecture is verified for compatibility with Next.js 15 (App Router, React 19) and Payload CMS 3.x:

| Layer | Verified Package & Version | Role & Architectural Purpose | Compatibility Notes |
| :--- | :--- | :--- | :--- |
| **Framework** | `next@15.0.3+` | React App Router, Server Components, Streaming | React 19 support, Server Actions |
| **CMS Engine**| `payload@3.1.0+` | Native embedded headless CMS | Compiled directly into `(payload)` route |
| **Database Adapter** | `@payloadcms/db-postgres@3.1.0+` | PostgreSQL adapter using Drizzle ORM | High-concurrency SQL pooling |
| **Rich Text** | `@payloadcms/richtext-lexical@3.1.0+`| Payload Lexical Editor & AST generator | Headless JSON AST serialization |
| **Storage** | `@payloadcms/storage-s3@3.1.0+` | Cloudflare R2 / AWS S3 media adapter | Zero-egress media streaming |
| **Styling** | `tailwindcss@3.4.15` / `v4` | CSS utility framework with custom design tokens | Theme tokens in CSS variables |
| **Smooth Scroll** | `lenis@1.1.18` (or `@studio-freight/lenis`) | Inertial smooth scrolling engine | Compatible with App Router route changes |
| **Animation** | `gsap@3.12.5` | Targeted micro-interactions & ticker sync | Integrated with Lenis requestAnimationFrame |
| **State** | `zustand@5.0.1` | Lightweight client state for cart & drawer | LocalStorage persistence, zero re-renders |
| **Validation**| `zod@3.23.8` | Schema validation for checkout & forms | Safe Server Actions payload parsing |
| **Icons** | `lucide-react@0.460.0` | Clean, lightweight SVG iconography | Zero bundle bloat, tree-shakeable |

---

## 6. Payload CMS 3.x and Next.js 15 Architecture

Payload 3.x is compiled directly within the Next.js App Router, executing inside the exact same Node.js runtime process:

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

### In-Memory Local API (`payload.find()`)
Because the storefront and CMS engine share memory space, React Server Components do not execute HTTP fetch requests to query data. They call Payload's **Local API** directly:

```typescript
// Direct, zero-HTTP in-memory query inside Next.js Server Component
import { getPayload } from 'payload'
import config from '@payload-config'

export async function getProductBySlug(slug: string) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'products',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    depth: 2, // Resolves productType, categories, media, and makers
  })
  return docs[0] || null
}
```
**Latency:** Direct SQL query executed via Drizzle ORM takes **4–15ms**, eliminating the 200–600ms latency overhead of traditional REST/GraphQL network calls.

---

## 7. Dynamic CMS Schema Architecture (Records vs. Code)

A core tenet of this architecture is the distinction between **Code-First Schemas** and **Runtime CMS Records**:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       THE ARCHITECTURAL DISTINCTION                         │
├──────────────────────────────────┬──────────────────────────────────────────┤
│ ❌ DYNAMIC SCHEMA ALTERATION     │ ✅ EXTENSIBLE RUNTIME DATA MODEL         │
│ (Anti-Pattern via Admin Dashboard)│ (V3 Production Architecture)             │
├──────────────────────────────────┼──────────────────────────────────────────┤
│ • Attempting to create new SQL   │ • Schemas are codified in TypeScript:    │
│   tables or alter columns at     │   `Products`, `ProductTypes`,            │
│   runtime via web dashboard.     │   `AttributeGroups`, `ProductAttributes`.│
│ • Breaks static TypeScript types │ • Adding "Resin Art" simply inserts a    │
│   and risks runtime crashes in   │   record into `ProductTypes`.            │
│   Server Components.             │ • Adding attributes assigns records into │
│ • Fails Git version control.     │   `ProductAttributes`.                   │
│                                  │ • ZERO database migrations required.     │
└──────────────────────────────────┴──────────────────────────────────────────┘
```

The store owner has 100% operational autonomy to introduce new craft types, attributes, collections, and layouts without modifying TypeScript schemas or running database migrations.

---

## 8. Complete Collections and Globals Specification

The platform models all data across **19 specialized collections** and **7 Globals**:

### 8.1 Catalog Collections
1. **`Products`:** Core catalog entity. Supports ready-to-ship vs. made-to-order, custom instructions, dynamic attribute values (JSONB), media galleries, pricing, and variants.
2. **`ProductTypes`:** High-level craft disciplines (e.g., Paintings, Crochet, Pipe Cleaner Crafts, Resin Art). Holds associated categories and attribute groups.
3. **`AttributeGroups`:** Logical clusters of specifications (e.g., "Canvas & Framing Specs", "Yarn Details").
4. **`ProductAttributes`:** Specification definitions (type, options, unit, required toggle, PDP display toggle, shop filter toggle).
5. **`Categories`:** Hierarchical taxonomies with self-referencing `parent` relationship, slugs, cover images, and visibility toggles.
6. **`Collections`:** Merchandising groupings supporting both manual drag-and-drop curation and rule-based dynamic queries.
7. **`ProductVariants`:** SKU and attribute option combinations (e.g., Color: Lilac, Size: Medium) with price and stock overrides.
8. **`Makers`:** Artisan profiles (Dania and collaborating makers), avatars, artist statements, and social links.
9. **`Media`:** Uploaded imagery with Cloudflare R2 offload, metadata extraction, and responsive thumbnail sizing.
10. **`Tags`:** Flat tagging taxonomy for search enhancement (e.g., "Mother's Day", "Pastel", "Miniature").

### 8.2 E-Commerce Collections
11. **`Customers`:** Built-in Payload authentication, saved delivery addresses, wishlist references, and order histories.
12. **`Orders`:** Immutable transactional records. Captures order numbers, customer snapshots, line items, fulfillment stages, payment statuses, and courier tracking details.
13. **`OrderItems`:** Line item snapshot records preserving unit price, title, custom customer notes, and reference image URLs at the moment of purchase.
14. **`Discounts`:** Promotional coupon engine supporting percentage or fixed discounts, minimum cart values, usage caps, and scheduling.
15. **`Reviews`:** Customer ratings (1–5 stars), photo attachments, verified buyer verification, and admin approval moderation.
16. **`ShippingMethods`:** Delivery tariffs, flat rates, regional rules, and free-shipping thresholds.

### 8.3 Content & Editorial Collections
17. **`Pages`:** Dynamic editorial page builder powered by the shared block registry. Powers `/about`, `/our-workshop`, etc.
18. **`FAQs`:** Categorized questions and answers with Lexical rich text support.
19. **`Testimonials`:** Customer reviews, collector quotes, and press features with avatar imagery.

### 8.4 Globals (Site-Wide Singletons)
1. **`HomepageLayout`:** Authoritative block array governing the sections, order, and configuration of the homepage.
2. **`Header`:** Logo media, utility links, and top navigation structure.
3. **`Footer`:** 4-column footer content, brand story summary, customer care links, and social profile links.
4. **`Navigation`:** Multi-level navigation tree supporting mega-menus, category shortcuts, and promotional badges.
5. **`AnnouncementBar`:** Top banner announcement text, link, background theme, and scheduling window.
6. **`StoreSettings`:** Global currency (`PKR` / `USD`), contact email, studio phone, and floating WhatsApp support widget configuration.
7. **`SEOSettings`:** Default meta titles, fallback descriptions, site favicon, and default OpenGraph social sharing images.

---

## 9. Dynamic Product Types

The `ProductTypes` collection represents craft disciplines. It is completely dynamic at runtime:
- **Fields:**
  - `name` (Text, Required): e.g., "Canvas Paintings", "Crochet Items", "Resin Art".
  - `slug` (Text, Required, Unique, Indexed): URL segment (`/types/canvas-paintings`).
  - `description` (Textarea, Optional): Craft background story.
  - `featuredImage` (Upload -> Media, Required): Representative lifestyle photo.
  - `bannerImage` (Upload -> Media, Optional): Hero graphic for type landing page.
  - `attributeGroups` (Relationship -> `AttributeGroups`, Multi-select): Specification groups assigned to this craft type.
  - `associatedCategories` (Relationship -> `Categories`, Multi-select): Recommended categories.
  - `displayOrder` (Number, Default 0): Sorting priority in navigation.
  - `isActive` (Checkbox, Default true): Visibility toggle.
  - `seo` (Group): Dynamic meta title and description.

When Dania creates a new craft type (e.g., "Resin Art"), the frontend automatically generates its landing page at `/types/resin-art` without code changes.

---

## 10. Dynamic Product Attributes (EAV + Typed JSONB Engine)

To allow different crafts to possess distinct specifications without altering database columns, V3 implements an **Entity-Attribute-Value (EAV) with Typed JSONB** model:

```mermaid
erDiagram
    ProductTypes ||--o{ AttributeGroups : "groups"
    AttributeGroups ||--|{ ProductAttributes : "defines"
    ProductTypes ||--o{ Products : "classifies"
    Products ||--o{ ProductAttributes : "populates via JSONB"

    ProductAttributes {
        uuid id PK
        varchar name
        varchar slug UK
        varchar type "text | number | select | multi_select | boolean"
        jsonb options "label-value array"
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
        jsonb dynamicAttributes "Validated key-value array"
    }
```

### Stored JSONB Payload Structure
Inside `products.dynamicAttributes`, values are stored cleanly and indexed with a PostgreSQL GIN index:

```json
[
  {
    "attributeSlug": "painting_medium",
    "attributeName": "Painting Medium",
    "value": "Acrylic on Heavyweight Stretched Canvas",
    "groupSlug": "canvas_specs"
  },
  {
    "attributeSlug": "canvas_depth_cm",
    "attributeName": "Canvas Depth",
    "value": 3.8,
    "unit": "cm",
    "groupSlug": "dimensions"
  },
  {
    "attributeSlug": "is_framed",
    "attributeName": "Framing Included",
    "value": true,
    "groupSlug": "canvas_specs"
  }
]
```

### Validation & Faceted Querying
- A Payload `beforeValidate` hook checks the product's assigned `ProductType`, retrieves all required `ProductAttributes`, and validates that the JSONB payload satisfies all required fields and type constraints.
- In PostgreSQL, faceted queries on `/shop` execute via JSONB containment operators (`@>`) in **sub-10ms**:
  ```sql
  SELECT * FROM products 
  WHERE dynamic_attributes @> '[{"attributeSlug": "painting_medium", "value": "Acrylic on Heavyweight Stretched Canvas"}]';
  ```

---

## 11. Dynamic Categories & Hierarchies

Categories support unlimited practical parent-child nesting via a self-referencing `parent` relationship:

```
Paintings (Parent)
├── Abstract Paintings (Child)
├── Landscapes & Botanicals (Child)
└── Miniature Canvases (Child)

Crochet (Parent)
├── Wearables & Cardigans (Child)
├── Plushies & Amigurumi (Child)
└── Floral Bouquets & Plants (Child)
```

- **Safe Archiving:** If a parent category is deleted, child categories have their `parent` field set to `null` (`ON DELETE SET NULL`) rather than triggering recursive deletions.
- **Dynamic Breadcrumbs:** Next.js Server Components recursively resolve the category hierarchy to construct Schema.org compliant breadcrumbs: `Home > Crochet > Floral Bouquets > Pastel Rose Bouquet`.

---

## 12. Dynamic Collections & Rule Engine

The `Collections` entity powers both manual and automated merchandising:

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

### Automated "Best Sellers" via Verified Sales
> [!IMPORTANT]
> The "Best Sellers" collection does **not** rely on fabricated sales figures. It reflects verified, completed transactions.

1. Every `Product` record contains an integer field: `totalSales` (Default 0, read-only for admin).
2. When an order transitions to `paymentStatus == 'paid'`, a Payload `afterChange` hook executes an atomic SQL increment:
   ```typescript
   // src/collections/Orders/hooks/updateProductSalesTotals.ts
   import { CollectionAfterChangeHook } from 'payload'
   import { sql } from 'drizzle-orm'
   import { revalidateTag } from 'next/cache'

   export const updateProductSalesTotals: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
     if (doc.paymentStatus === 'paid' && previousDoc?.paymentStatus !== 'paid') {
       for (const item of doc.items || []) {
         const productId = typeof item.product === 'object' ? item.product.id : item.product
         if (productId) {
           await req.payload.db.drizzle.execute(
             sql`UPDATE products SET total_sales = total_sales + ${item.quantity} WHERE id = ${productId}`
           )
         }
       }
       revalidateTag('collection-best-sellers')
     }
   }
   ```
3. The **"Best Sellers"** collection simply applies the rule: `totalSales greater_than 0`, sorted by `totalSales_desc`.

---

## 13. Dynamic Product Architecture

### Master Product Schema Rules
- **Identification:** `title` (Text, Req), `slug` (Text, Unique, Req), `sku` (Text, Unique, Req), `status` (`draft` / `published` / `archived`).
- **Inventory Classification:** `inventoryType` (`ready_to_ship` vs. `made_to_order`).
  - If `ready_to_ship`: `stockQuantity` (Number, Req).
  - If `made_to_order`: `prepTimeMinDays` (Number, Req), `prepTimeMaxDays` (Number, Req).
- **Customization Options:**
  - `allowCustomNotes` (Boolean): Enables inscription form on PDP.
  - `customNotesPrompt` (Text): e.g., *"Enter custom name to paint on canvas"*.
  - `allowRefUpload` (Boolean): Enables direct customer photo uploader.
- **Financials:** `price` (Number, Req), `salePrice` (Number, Optional, must be `< price`), `costPrice` (Number, Admin only).
- **Gallery:** `images` (Upload Array -> Media, Req, min 1 image).
- **Dynamic Specifications:** `dynamicAttributes` (JSONB Array validated against `ProductType`).
- **Variations:** `hasVariants` (Boolean), `variants` (Relationship -> `ProductVariants`).

---

## 14. CMS Block Architecture & Schema Definitions

Every visual section on the storefront corresponds to an isolated Payload Block definition located in `src/blocks/`:

```
src/blocks/
├── HeroSlider/config.ts
├── PromoSplitBanners/config.ts
├── CategoryQuadGrid/config.ts
├── ProductShowcase/config.ts
├── CollectionShowcase/config.ts
├── InstagramCommunity/config.ts
├── NewsletterBar/config.ts
├── ImageTextSection/config.ts
├── RichTextSection/config.ts
└── Testimonials/config.ts
```

### Example Block Schema: `PromoSplitBanners`
```typescript
// src/blocks/PromoSplitBanners/config.ts
import { Block } from 'payload'

export const PromoSplitBannersBlock: Block = {
  slug: 'promoSplitBanners',
  labels: { singular: 'Promo Split Banners', plural: 'Promo Split Banners' },
  fields: [
    {
      name: 'bannerLeft',
      type: 'group',
      fields: [
        { name: 'tagline', type: 'text' },
        { name: 'headline', type: 'text', required: true },
        { name: 'buttonLabel', type: 'text', required: true },
        { name: 'buttonUrl', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'accentColor', type: 'select', options: ['olive', 'neutral', 'tan'], defaultValue: 'olive' },
      ],
    },
    {
      name: 'bannerRight',
      type: 'group',
      fields: [
        { name: 'tagline', type: 'text' },
        { name: 'headline', type: 'text', required: true },
        { name: 'buttonLabel', type: 'text', required: true },
        { name: 'buttonUrl', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'accentColor', type: 'select', options: ['olive', 'neutral', 'tan'], defaultValue: 'neutral' },
      ],
    },
  ],
}
```

---

## 15. Centralized Component Generation System (`component-generation.tsx`)

A core requirement of V3 is that **all component mapping is centralized in a single registry file**.

```typescript
// src/components/cms/component-generation.tsx
import React from 'react'
import { HeroSlider } from '@/components/cms/blocks/hero-slider'
import { PromoSplitBanners } from '@/components/cms/blocks/promo-split-banner'
import { CategoryQuadGrid } from '@/components/cms/blocks/category-grid'
import { ProductShowcase } from '@/components/cms/blocks/product-showcase'
import { CollectionShowcase } from '@/components/cms/blocks/collection-showcase'
import { InstagramCommunity } from '@/components/cms/blocks/instagram-section'
import { NewsletterBar } from '@/components/cms/blocks/newsletter-section'
import { ImageTextSection } from '@/components/cms/blocks/image-text-section'
import { RichTextSection } from '@/components/cms/blocks/rich-text-section'
import { TestimonialsSection } from '@/components/cms/blocks/testimonials'

// SINGLE SOURCE OF TRUTH: MAPPING PAYLOAD BLOCK SLUGS TO REACT COMPONENTS
export const COMPONENT_REGISTRY: Record<string, React.ComponentType<any>> = {
  heroSlider: HeroSlider,
  promoSplitBanners: PromoSplitBanners,
  categoryQuadGrid: CategoryQuadGrid,
  productShowcase: ProductShowcase,
  collectionShowcase: CollectionShowcase,
  instagramCommunity: InstagramCommunity,
  newsletterBar: NewsletterBar,
  imageTextSection: ImageTextSection,
  richText: RichTextSection,
  testimonials: TestimonialsSection,
}

interface BlockData {
  blockType: string
  id: string
  [key: string]: any
}

interface ComponentGeneratorProps {
  blocks?: BlockData[] | null
}

export function ComponentGenerator({ blocks }: ComponentGeneratorProps) {
  // STRICT NO-FALLBACK: If blocks array is empty or undefined, render nothing
  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) {
    return null
  }

  return (
    <>
      {blocks.map((block) => {
        const Component = COMPONENT_REGISTRY[block.blockType]

        if (!Component) {
          // Development warning; gracefully omitted in production
          if (process.env.NODE_ENV === 'development') {
            return (
              <div key={block.id} className="p-4 my-2 border border-amber-300 bg-amber-50 text-amber-800 text-xs rounded">
                Unregistered block type: <strong>{block.blockType}</strong>
              </div>
            )
          }
          return null
        }

        // Render component in the exact order received from Payload
        return <Component key={block.id} data={block} />
      })}
    </>
  )
}
```

---

## 16. Individual Component File Structure

Every section implementation lives in its own dedicated file inside `src/components/cms/blocks/`. 

### Strict No-Fallback & Zero Hardcoding Rules:
1. **Zero Hardcoded Strings:** Titles, button labels, and descriptions must come from `data.*`.
2. **Conditional Rendering:** If an optional image or text field is missing, it is not rendered.
3. **No Dummy Content:** Never render placeholder `"Lorem ipsum"` or fake fallback images.

### Example Implementation: `promo-split-banner.tsx`
```tsx
// src/components/cms/blocks/promo-split-banner.tsx
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface BannerItem {
  tagline?: string | null
  headline?: string | null
  buttonLabel?: string | null
  buttonUrl?: string | null
  image?: { url: string; alt?: string | null } | null
  accentColor?: 'olive' | 'neutral' | 'tan'
}

interface PromoSplitBannersProps {
  data: {
    bannerLeft?: BannerItem | null
    bannerRight?: BannerItem | null
  }
}

export function PromoSplitBanners({ data }: PromoSplitBannersProps) {
  const { bannerLeft, bannerRight } = data
  // Strict No-Fallback: If neither banner exists, render nothing
  if (!bannerLeft && !bannerRight) return null

  const renderBanner = (banner: BannerItem | null | undefined) => {
    if (!banner || !banner.headline || !banner.image?.url) return null

    const bgMap = {
      olive: 'bg-[var(--color-accent-olive)] text-white',
      neutral: 'bg-[var(--color-surface-subtle)] text-[var(--color-text-primary)]',
      tan: 'bg-[var(--color-accent-tan)] text-white',
    }

    return (
      <div className="relative overflow-hidden group flex flex-col md:flex-row h-full min-h-[380px]">
        {/* Banner Media */}
        <div className="relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
          <Image
            src={banner.image.url}
            alt={banner.image.alt || ''}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Content Box */}
        <div className={`w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-start ${bgMap[banner.accentColor || 'neutral']}`}>
          {banner.tagline && (
            <span className="text-xs uppercase tracking-[0.2em] mb-2 font-medium">
              {banner.tagline}
            </span>
          )}
          <h3 className="font-serif text-2xl md:text-3xl uppercase tracking-wider mb-6">
            {banner.headline}
          </h3>
          {banner.buttonLabel && banner.buttonUrl && (
            <Link
              href={banner.buttonUrl}
              className="px-6 py-2.5 text-xs uppercase tracking-widest font-medium border border-current hover:bg-white hover:text-stone-900 transition-colors duration-300"
            >
              {banner.buttonLabel}
            </Link>
          )}
        </div>
      </div>
    )
  }

  return (
    <section className="py-8 md:py-12 bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {renderBanner(bannerLeft)}
          {renderBanner(bannerRight)}
        </div>
      </div>
    </section>
  )
}
```

---

## 17. Reusable Page Builder Architecture

The `ComponentGenerator` is not confined to the homepage. It powers all editorial pages across the application:

```tsx
// src/app/(storefront)/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ComponentGenerator } from '@/components/cms/component-generation'

export default async function CMSPage({ params }: { params: { slug: string } }) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: params.slug } },
    depth: 2,
  })

  const page = docs[0]
  if (!page) notFound()

  return (
    <main className="min-h-screen bg-[var(--color-canvas-bg)]">
      {/* Renders the ordered blocks configured in Payload Admin */}
      <ComponentGenerator blocks={page.layout} />
    </main>
  )
}
```

This single route handles `/about`, `/our-story`, `/care-guide`, `/terms`, and `/shipping-policy` with complete layout flexibility.

---

## 18. Homepage Layout Management (`HomepageLayout` Global)

The homepage layout is controlled by the `HomepageLayout` Global in Payload.

### Authoritative Drag-and-Drop Ordering
1. Dania opens **Globals** -> **Homepage Layout**.
2. She can add, delete, configure, or drag-and-drop sections:
   - 1. `heroSlider`
   - 2. `categoryQuadGrid`
   - 3. `promoSplitBanners`
   - 4. `productShowcase`
   - 5. `collectionShowcase` ("Hot Offers")
   - 6. `instagramCommunity`
   - 7. `newsletterBar`
3. If she moves `collectionShowcase` above `productShowcase`, the `ComponentGenerator` renders it in that exact order on the live website. The frontend never enforces a hardcoded block sort order.

---

## 19. Payload Lexical Rich Text Rendering

Long-form editorial copy (About story, product care instructions, legal terms) is authored using Payload's Lexical Rich Text editor and parsed via a dedicated, safe renderer:

```tsx
// src/components/cms/blocks/rich-text-section.tsx
import React from 'react'

interface RichTextProps {
  data: {
    content?: any
    containerWidth?: 'narrow' | 'standard' | 'wide'
  }
}

export function RichTextSection({ data }: RichTextProps) {
  if (!data.content) return null

  const widthClass = {
    narrow: 'max-w-2xl',
    standard: 'max-w-4xl',
    wide: 'max-w-6xl',
  }[data.containerWidth || 'standard']

  return (
    <section className="py-12 md:py-16 bg-[var(--color-canvas-bg)]">
      <div className={`${widthClass} mx-auto px-4 prose prose-stone prose-headings:font-serif prose-headings:uppercase prose-headings:tracking-wider`}>
        {/* Render serialized Lexical AST nodes safely */}
        <LexicalNodeRenderer nodes={data.content.root?.children || []} />
      </div>
    </section>
  )
}

function LexicalNodeRenderer({ nodes }: { nodes: any[] }) {
  if (!nodes || nodes.length === 0) return null

  return (
    <>
      {nodes.map((node, index) => {
        switch (node.type) {
          case 'heading': {
            const Tag = node.tag as keyof JSX.IntrinsicElements
            return <Tag key={index}><LexicalNodeRenderer nodes={node.children} /></Tag>
          }
          case 'paragraph':
            return <p key={index}><LexicalNodeRenderer nodes={node.children} /></p>
          case 'list': {
            const ListTag = node.listType === 'number' ? 'ol' : 'ul'
            return <ListTag key={index}><LexicalNodeRenderer nodes={node.children} /></ListTag>
          }
          case 'listitem':
            return <li key={index}><LexicalNodeRenderer nodes={node.children} /></li>
          case 'quote':
            return <blockquote key={index}><LexicalNodeRenderer nodes={node.children} /></blockquote>
          case 'text': {
            let textElement = <>{node.text}</>
            if (node.format & 1) textElement = <strong>{textElement}</strong>
            if (node.format & 2) textElement = <em>{textElement}</em>
            return <React.Fragment key={index}>{textElement}</React.Fragment>
          }
          default:
            return null
        }
      })}
    </>
  )
}
```

---

## 20. Lenis Smooth Scrolling & GSAP Integration

To impart a luxurious, editorial glide to the storefront, **Lenis** is integrated at the root storefront layout boundary.

```
[Browser Window]
       │
       ▼
[LenisProvider.tsx (Storefront Root Layout Only)]
       │
       ├── Smooth Scroll Loop (requestAnimationFrame)
       ├── Ticker Synchronization with GSAP
       ├── Route Navigation Reset (`lenis.scrollTo(0, { immediate: true })`)
       └── Accessibility Check (`prefers-reduced-motion: reduce`)
       │
       ▼
(Payload Admin /admin is completely isolated from Lenis)
```

### Next.js App Router Lenis Provider Implementation
```tsx
// src/providers/LenisProvider.tsx
'use client'

import React, { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    // 1. Accessibility: Check user's reduced-motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      return // Disable smooth scrolling for sensitive users
    }

    // 2. Initialize Single Shared Lenis Instance
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    })
    lenisRef.current = lenis

    // 3. Synchronize Lenis with GSAP Ticker for buttery smooth animations
    function update(time: number) {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    // 4. Cleanup on Unmount
    return () => {
      gsap.ticker.remove(update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // 5. Route Change Management: Reset scroll position to top
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [pathname])

  return <>{children}</>
}
```

#### Key Integration Safeguards:
- **Isolation from Admin:** The provider wraps `src/app/(storefront)/layout.tsx` only. The Payload Admin dashboard in `src/app/(payload)` is completely unaffected.
- **Sticky Header & Modals:** Slide-out cart drawers and modals apply `data-lenis-prevent` to prevent background page scrolling while the drawer is open.

---

## 21. Frontend Folder Structure

```text
dania-artwork-website/
├── src/
│   ├── app/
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
│   │   │   ├── layout.tsx           # Global Header, Footer, LenisProvider
│   │   │   ├── page.tsx             # Dynamic Homepage
│   │   │   ├── shop/
│   │   │   │   └── page.tsx         # Catalog with Faceted Sidebar
│   │   │   ├── products/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx     # Product Details Page
│   │   │   ├── categories/
│   │   │   │   └── page.tsx         # Category Directory
│   │   │   ├── category/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx     # Category Landing Page
│   │   │   ├── types/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx     # Craft Type Landing Page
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
│   │   │   │       └── page.tsx     # Order Confirmation & Status
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Dynamic CMS Pages (About, Returns, etc.)
│   │   │
│   │   └── api/                     # Storefront API Routes & Webhooks
│   │       ├── checkout/create-order/route.ts
│   │       ├── webhooks/safepay/route.ts
│   │       ├── webhooks/stripe/route.ts
│   │       └── revalidate/route.ts
│   │
│   ├── components/
│   │   ├── cms/
│   │   │   ├── component-generation.tsx # Centralized Registry
│   │   │   └── blocks/                  # Isolated Section Components
│   │   │       ├── hero-slider.tsx
│   │   │       ├── promo-split-banner.tsx
│   │   │       ├── category-grid.tsx
│   │   │       ├── product-showcase.tsx
│   │   │       ├── collection-showcase.tsx
│   │   │       ├── instagram-section.tsx
│   │   │       ├── newsletter-section.tsx
│   │   │       ├── image-text-section.tsx
│   │   │       ├── rich-text-section.tsx
│   │   │       └── testimonials.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── AnnouncementBar.tsx
│   │   │   └── CartDrawer.tsx
│   │   ├── product/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   ├── ProductGallery.tsx
│   │   │   ├── CustomOrderForm.tsx
│   │   │   └── VariantSelector.tsx
│   │   └── ui/                      # Reusable UI Atoms
│   │
│   ├── providers/
│   │   └── LenisProvider.tsx        # Smooth scroll provider
│   ├── store/
│   │   └── useCartStore.ts          # Zustand cart store
│   └── types/
│       ├── payload-types.ts         # Generated via payload generate:types
│       └── storefront.ts
```

---

## 22. Payload CMS Folder Structure & Code Organization

To avoid a monolithic, unmaintainable `payload.config.ts`, configuration is split modularly into collections, globals, and blocks:

```text
src/
├── collections/
│   ├── Products/
│   │   ├── index.ts                 # Collection schema
│   │   └── hooks/
│   │       ├── revalidateProduct.ts # Cache revalidation hook
│   │       └── validateAttributes.ts# JSONB attribute verification
│   ├── ProductTypes.ts
│   ├── Categories.ts
│   ├── Collections.ts
│   ├── ProductAttributes.ts
│   ├── AttributeGroups.ts
│   ├── ProductVariants.ts
│   ├── Makers.ts
│   ├── Media.ts
│   ├── Tags.ts
│   ├── Customers.ts
│   ├── Orders/
│   │   ├── index.ts
│   │   └── hooks/
│   │       ├── updateProductSalesTotals.ts
│   │       └── sendOrderNotifications.ts
│   ├── Discounts.ts
│   ├── Reviews.ts
│   ├── ShippingMethods.ts
│   └── Pages.ts
│
├── globals/
│   ├── HomepageLayout.ts
│   ├── Header.ts
│   ├── Footer.ts
│   ├── Navigation.ts
│   ├── StoreSettings.ts
│   ├── SEOSettings.ts
│   └── AnnouncementBar.ts
│
├── blocks/                          # Payload Block Schemas for Builder
│   ├── HeroSlider/config.ts
│   ├── PromoSplitBanners/config.ts
│   ├── CategoryQuadGrid/config.ts
│   ├── ProductShowcase/config.ts
│   ├── CollectionShowcase/config.ts
│   ├── InstagramCommunity/config.ts
│   ├── NewsletterBar/config.ts
│   ├── ImageTextSection/config.ts
│   ├── RichTextSection/config.ts
│   └── Testimonials/config.ts
│
└── payload.config.ts                # Master Config (Aggregates imports only)
```

---

## 23. Dynamic Routes and Data Fetching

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

## 24. E-commerce Workflows (Handmade & Made-to-Order)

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

### Lead Time Calculation for Mixed Orders:
$$\text{Total Prep Days} = \max(\text{Item}_1.\text{prepDays}, \text{Item}_2.\text{prepDays}, \dots)$$
The cart drawer and checkout confirmation explicitly notify the customer:
*"Your order contains handcrafted made-to-order items. Entire package will ship together in 5–7 business days."*

---

## 25. Payment Gateways & Shipping Architecture

### Pakistan Domestic Strategy
- **Safepay (Primary Card & Wallet Gateway):** SBP regulated PSO/PSP. Provides hosted iframe modal for Visa, Mastercard, PayPak, and EasyPaisa. HMAC SHA-256 webhook confirmation.
- **Cash on Delivery (COD) with SMS OTP:** Mitigates courier Return-to-Origin (RTO) costs by sending an automated 4-digit verification code before confirming the order.
- **Direct Bank Transfer (Raast / IBFT):** Zero transaction fees for high-ticket original paintings (e.g., PKR 30,000+). Customers upload bank transfer receipts via pre-signed upload URLs.

### Cross-Border International Strategy
- **Merchant of Record (Lemon Squeezy / Paddle):** Recommended for international sales. Eliminates the requirement of setting up an offshore US LLC or UK LTD while handling international sales tax, VAT, and card payments globally.
- **Stripe Checkout:** Enabled if Dania registers an offshore entity (e.g., US LLC via Stripe Atlas).

---

## 26. Security, Validation & Access Control

- **Role-Based Access Control (RBAC):**
  - `admin`: Full unrestricted system access.
  - `artisan_assistant`: Access to orders, fulfillment status updates, and stock counts. Blocked from store settings, payment keys, or product deletions.
  - `customer`: Access restricted strictly to own profile and order history.
- **PCI-DSS SAQ-A Compliance:** Zero credit card data touches our database or server memory. All payment forms are hosted by Safepay/Stripe.
- **Webhook Idempotency:** Payment webhooks log the gateway's unique transaction ID with a SQL unique constraint to prevent duplicate processing.
- **Rate Limiting:** Public checkout endpoints and contact forms are rate-limited via Upstash Redis to prevent automated card-testing bots.

---

## 27. SEO Architecture & Structured Data

- **Code vs. Content Separation:** Technical generation logic (canonical URLs, XML sitemaps, OpenGraph image generation, JSON-LD builders) is implemented in code. All actual titles, descriptions, keywords, and social share graphics are configured by Dania in Payload.
- **Rich Snippets (Schema.org `Product`):** Every product page dynamically injects rich structured data:
  ```json
  {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": "Pastel Meadow Crochet Cardigan",
    "image": ["https://media.daniaartwork.com/cardigan-1.webp"],
    "description": "Handmade cardigan crafted from 100% milk cotton yarn.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "PKR",
      "price": "7200",
      "availability": "https://schema.org/InStock"
    }
  }
  ```

---

## 28. Performance and Scalability

- **PostgreSQL Indexing:** Indexed on `slug`, `status`, `product_type_id`, `total_sales`, and a GIN index on `dynamic_attributes`.
- **Relationship Depth Management:** Default queries use `depth: 1` to avoid fetching bloated circular trees.
- **Next.js Image CDN:** All images served via `next/image` are converted to modern AVIF/WebP formats with responsive width srcset attributes.
- **Zero Egress Bandwidth:** Media stored on Cloudflare R2 incurs \$0.00 in egress bandwidth costs.

---

## 29. Vercel Deployment Feasibility Study

Deploying a unified Next.js 15 + Payload 3.x application on Vercel is completely feasible, provided external infrastructure constraints are properly addressed:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       VERCEL DEPLOYMENT AUDIT MATRIX                        │
├───────────────────────┬──────────────────────┬──────────────────────────────┤
│ Operational Factor    │ Vercel Serverless    │ Required Architecture        │
├───────────────────────┼──────────────────────┼──────────────────────────────┤
│ **App Router & Admin**│ Supported Natively   │ Runs via @payloadcms/next    │
├───────────────────────┼──────────────────────┼──────────────────────────────┤
│ **Database Engine**   │ External Required    │ Neon Serverless PostgreSQL   │
│                       │                      │ with connection pooling      │
├───────────────────────┼──────────────────────┼──────────────────────────────┤
│ **Media Storage**     │ External Required    │ Cloudflare R2 bucket with    │
│                       │ (Ephemeral disk)     │ @payloadcms/storage-s3       │
├───────────────────────┼──────────────────────┼──────────────────────────────┤
│ **Request Body Cap**  │ **4.5 MB Limit**     │ **Direct Client Uploads:**   │
│                       │                      │ Pre-signed R2 upload URLs    │
│                       │                      │ bypass Vercel function cap   │
├───────────────────────┼──────────────────────┼──────────────────────────────┤
│ **Function Timeout**  │ 15s (Hobby) /        │ Optimized Drizzle SQL queries│
│                       │ 60s–300s (Pro)       │ execute in < 20ms            │
├───────────────────────┼──────────────────────┼──────────────────────────────┤
│ **Commercial TOS**    │ Restricted on Hobby  │ **Vercel Pro ($20/mo)** is   │
│                       │                      │ mandatory for live store     │
└───────────────────────┴──────────────────────┴──────────────────────────────┘
```

---

## 30. VPS Deployment Alternative

For maximum cost efficiency and full hardware control:
- **Server:** Hetzner Cloud CPX21 (3 vCPU AMD, 4GB RAM, 80GB NVMe) @ **€7.00/month (~$7.50/mo)**.
- **Stack:** Ubuntu 24.04 LTS + Nginx (Reverse Proxy & Free Let's Encrypt SSL) + PM2 Cluster (Node.js on port 3000) + PostgreSQL 16 (Local Unix socket).
- **Advantage:** Uncapped request body limits, zero serverless cold starts, and total monthly operating cost under **\$10/month**.

---

## 31. Database Relationship Architecture & Mermaid ERD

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

## 32. Complete CMS Admin Workflows (A through K)

### Workflow A — Create a Product Type
1. Log into `/admin` -> Navigate to **Catalog** -> **Product Types** -> Click **Create New**.
2. Enter Name: `Resin Art`, Slug: `resin-art`, upload featured and banner images.
3. Select associated categories and click **Save**. The route `/types/resin-art` is automatically generated on the frontend.

### Workflow B — Create Attribute Groups and Attributes
1. Navigate to **Attribute Groups** -> Create `Resin Specifications`.
2. Navigate to **Product Attributes** -> Create:
   - `Resin Type` (Type: `select`, Options: *Epoxy, UV Resin, Polyurethane*).
   - `Curing Time` (Type: `number`, Unit: *hours*).
3. Assign both to the `Resin Specifications` group.

### Workflow C — Create a Product with Dynamic Attributes
1. Navigate to **Products** -> Click **Create New**.
2. Enter Title: `Ocean Wave Epoxy Cutting Board`, Price: `5,500 PKR`.
3. Select Product Type: `Resin Art`. The custom `Resin Type` and `Curing Time` fields appear instantly.
4. Select `Made to Order`, set prep window (3–5 days), check `Allow Custom Notes`, and upload photos.
5. Click **Publish**.

### Workflow D — Create Hierarchical Categories
1. Navigate to **Categories** -> Create parent category `Home Decor`.
2. Create child category `Wall Art`, set `parent` to `Home Decor`.
3. Assign products to `Wall Art`. Breadcrumbs display: `Home > Home Decor > Wall Art`.

### Workflow E — Create a Dynamic "Hot Offers" Collection
1. Navigate to **Collections** -> Click **Create New** -> Title: `Hot Offers`.
2. Set Collection Mode to `Rule-Based`.
3. Configure rule: `salePrice` -> `greater_than` -> `0`.
4. Upload thumbnail and banner, set `isActive` to `true`, and click **Publish**.

### Workflow F — Create an Automated "Best Sellers" Collection
1. Navigate to **Collections** -> Create `Best Sellers`.
2. Set Collection Mode to `Rule-Based`.
3. Configure rule: `totalSales` -> `greater_than` -> `0`, Sort: `totalSales_desc`.
4. The system automatically populates this using verified customer order data.

### Workflow G — Create & Configure a Homepage Section
1. Navigate to **Globals** -> **Homepage Layout**.
2. Click **Add Block** -> Select `PromoSplitBanners`.
3. Configure Left Banner (Headline, Button Label, Target URL, Image, Olive theme) and Right Banner (Neutral theme).
4. Click **Save**.

### Workflow H — Reorder Homepage Sections via Drag-and-Drop
1. In **Homepage Layout**, grab the grab-handle icon on `CollectionShowcase` ("Hot Offers").
2. Drag it upward to position 2 (directly beneath `HeroSlider`).
3. Click **Save**. The live storefront reflects this reordered layout instantly.

### Workflow I — Create a New CMS Page with Blocks
1. Navigate to **Pages** -> Click **Create New** -> Title: `Our Workshop Story`, Slug: `workshop-story`.
2. Add blocks: `ImageTextSection` (Artisan studio photo + bio) -> `RichTextSection` (Artisan manifesto) -> `InstagramCommunity`.
3. Click **Publish**. Accessible immediately at `/workshop-story`.

### Workflow J — Reuse a Component across Multiple Pages
1. Use `ProductShowcase` on the Homepage to display featured items.
2. In the `Pages` collection, open `/about` and add another `ProductShowcase` block displaying "Artisan's Favorite Picks" with a different title and query configuration.

### Workflow K — Create & Format a Rich Text Section
1. Open any Page -> Add `RichTextSection` block.
2. Write headings, bullet lists, bold text, and blockquotes using the Lexical editor.
3. Save and view on frontend; parsed cleanly via `rich-text-section.tsx`.

---

## 33. GitHub Branching Strategy (`AsharTasneem`)

All future development must be managed under the GitHub account **`AsharTasneem`** using a structured Git-flow model:

```text
main (Production: Protected, zero direct commits)
  │
  └── develop (Integration & Staging branch)
        │
        ├── feature/project-foundation
        ├── feature/payload-cms
        ├── feature/cms-collections
        ├── feature/dynamic-products
        ├── feature/dynamic-collections
        ├── feature/component-system
        ├── feature/lenis-smooth-scroll
        ├── feature/storefront-pages
        ├── feature/cart-checkout
        └── feature/deployment
```

### Git Branch Policies & Protection Rules:
1. **`main` Protection:** Direct pushes are disabled. Merges require a Pull Request originating from `release/*` or `hotfix/*`, passing CI checks, and at least one review.
2. **`develop` Integration:** All feature branches branch from and merge back into `develop` via Pull Requests with squash-and-merge.
3. **Commit Convention:** Conventional Commits (e.g., `feat(catalog): implement dynamic attribute validation hook`, `fix(cart): resolve quantity decrement bounds`).
4. **No Secrets in Repo:** All database passwords, Stripe/Safepay private keys, and R2 credentials reside in `.env.local`, strictly excluded via `.gitignore`.

---

## 34. Phased Implementation Roadmap Mapped to Git Branches

| Phase | Branch Name | Core Objective & Deliverables | Merge Destination |
| :--- | :--- | :--- | :--- |
| **Phase 1** | `feature/project-foundation` | Initialize Next.js 15 App Router, TypeScript, Tailwind design tokens, and ESLint. | `develop` |
| **Phase 2** | `feature/payload-cms` | Embed Payload 3.x in `(payload)`, configure PostgreSQL via Drizzle and Cloudflare R2 storage. | `develop` |
| **Phase 3** | `feature/cms-collections` | Implement `Products`, `ProductTypes`, `Categories`, `Makers`, `Media`, and Globals. | `develop` |
| **Phase 4** | `feature/dynamic-products` | Build `AttributeGroups`, `ProductAttributes`, and JSONB `beforeValidate` hooks. | `develop` |
| **Phase 5** | `feature/dynamic-collections` | Implement manual and rule-based `Collections` with dynamic query evaluator. | `develop` |
| **Phase 6** | `feature/component-system` | Build `component-generation.tsx` and all 10 isolated block components matching reference. | `develop` |
| **Phase 7** | `feature/lenis-smooth-scroll` | Integrate Lenis smooth scrolling provider with GSAP ticker sync and reduced-motion check. | `develop` |
| **Phase 8** | `feature/storefront-pages` | Build dynamic App Router pages (`/`, `/shop`, `/products/[slug]`, `/category/[slug]`, etc.). | `develop` |
| **Phase 9** | `feature/cart-checkout` | Zustand cart drawer + custom inscription forms + pre-signed R2 reference uploads. | `develop` |
| **Phase 10**| `feature/orders-payments` | Safepay checkout, COD OTP verification, Raast receipt upload, and Admin Kanban view. | `develop` |
| **Phase 11**| `feature/seo-performance` | Schema.org JSON-LD structured data, dynamic OpenGraph cards, and Next.js tag revalidation. | `develop` |
| **Phase 12**| `feature/deployment` | Production deployment to VPS or Vercel Pro + SSL + domain DNS + client handover. | `main` |

---

## 35. Comprehensive Testing Strategy

1. **Static Analysis & Type Checking:** `tsc --noEmit` and ESLint executed on every PR via GitHub Actions.
2. **Schema & Hook Unit Tests:** Vitest tests verifying:
   - Dynamic attribute JSONB validation rules.
   - Atomic sales increment hooks on completed orders.
   - Slug normalization.
3. **End-to-End User Journeys (Playwright):**
   - Customer customizes made-to-order item and uploads reference sketch.
   - Successful checkout with mock Safepay payment.
   - Admin drags homepage blocks in Payload; verifies frontend reflects updated order.
4. **Performance Auditing:** Google Lighthouse CI asserting 95+ scores on mobile and desktop for performance, accessibility, best practices, and SEO.

---

## 36. Technical Limitations and Developer Responsibilities

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          OPERATIONAL BOUNDARY MATRIX                        │
├──────────────────────────────────────────┬──────────────────────────────────┤
│ 100% STORE OWNER AUTONOMY (NO CODE)      │ REQUIRES DEVELOPER INTERVENTION  │
├──────────────────────────────────────────┼──────────────────────────────────┤
│ • Add new Craft Types (e.g. Resin Art)   │ • Authoring a brand-new React    │
│ • Add new Attribute Groups & Attributes  │   Component not in the registry  │
│ • Create new Categories & Subcategories  │ • Integrating a new payment      │
│ • Create Dynamic Collections (e.g. Sale) │   gateway API (e.g., Apple Pay)  │
│ • Reorder/Add/Remove Homepage Sections   │ • Altering physical database     │
│ • Toggle Ready-to-Ship vs Made-to-Order  │   connection configurations      │
│ • Create new Editorial Pages & FAQs      │ • Modifying core design tokens   │
│ • Update Pricing, Discounts, and Stock   │   or CSS grid container math     │
│ • Manage Orders in Workshop Kanban       │ • Upgrading core npm packages    │
└──────────────────────────────────────────┴──────────────────────────────────┘
```

---

## 37. Final Architecture Decisions & Verdict

1. **Stack Decision:** **Next.js 15 (App Router) + Payload CMS 3.x (PostgreSQL via Drizzle ORM).** The embedded architecture delivers unified TypeScript typing, zero-HTTP in-memory database queries (4–15ms), and complete administrative freedom.
2. **Component Architecture:** Exactly **one centralized component registry** (`component-generation.tsx`), rendering isolated, per-block React components in the authoritative order configured in Payload.
3. **Content Integrity:** **Strict zero-hardcoding and zero-fallback policy.** No dummy data or placeholder assets in production components.
4. **Smooth Scrolling:** **Lenis v1.x** integrated at the storefront root layout with GSAP ticker synchronization and reduced-motion accessibility compliance.
5. **Deployment:** Verified for **Vercel Pro (Serverless with Neon Postgres and Cloudflare R2)** for zero-DevOps hosting, with a **Dedicated Ubuntu VPS (Hetzner @ ~$7.50/mo)** as the optimal cost-performance alternative.
6. **Development Execution:** Structured Git branching workflow under GitHub account **`AsharTasneem`**, transitioning into Phase 1 upon client authorization.

---
*End of Master Architecture Specification V3.*  
*Compiled & Validated for Dania Artwork & Handmade Crafts Platform.*  
*Ready for Phase 1 Branch Creation & Implementation.*
