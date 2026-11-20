# SHOP.CO — E-commerce Storefront

A modern, responsive e-commerce front end built with the Next.js App Router. It
browses a product catalogue sourced from the [Fake Store API](https://fakestoreapi.com),
lets customers filter and search products, view detailed product pages, and
manage a persistent shopping cart — all without a backend of its own.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [Data Layer](#data-layer)
- [State Management (Cart)](#state-management-cart)
- [Styling & Design System](#styling--design-system)
- [Next.js Configuration](#nextjs-configuration)
- [Assets](#assets)
- [Notes](#notes)

---

## Features

- **Landing page** — hero section, brand strip, "browse by dress style" cards,
  new arrivals grid, and customer testimonials.
- **Catalog** (`/category`) — full product listing with:
  - Text search across title, description, and category.
  - Multi-select category filter with live product counts.
  - Maximum-price slider and minimum-rating filter.
  - Sorting (featured, price ascending/descending, top rated, name A–Z).
  - Responsive filter drawer on mobile; persistent sidebar on desktop.
  - Search and category filters are initializable from URL query parameters.
- **Product details** (`/productDetails/[slug]`) — statically generated pages
  with an image gallery (zoom views), color/size selectors, quantity picker,
  add-to-cart / buy-now actions, tabbed product info, reviews, and related
  products.
- **Shopping cart** (`/cart`) — add, remove, and update quantities; clear cart;
  live item count in the navbar; order summary with shipping calculation and a
  demo promo code; persists across reloads via `localStorage`.
- **Polished UX** — sticky announcement bar and navigation, breadcrumbs,
  accessible labels/ARIA attributes, custom 404 page, smooth scrolling, and a
  responsive layout from mobile to wide desktop.
- **Resilient data loading** — the live API is used when available; a bundled
  snapshot of the catalogue and local product images keep the storefront fully
  functional offline or if the API is down.

---

## Tech Stack

| Area        | Technology                                                     |
| ----------- | -------------------------------------------------------------- |
| Framework   | Next.js `16.4.6` (App Router, React Server Components, Turbopack) |
| UI          | React `19.3.0`, React DOM `19.3.0`                              |
| Language    | TypeScript `5.x` (strict mode, `@/*` path alias)                |
| Styling     | Tailwind CSS `4.3.3` via `@tailwindcss/turbopack`               |
| Icons       | `react-feather`, `@fortawesome/*` (React FontAwesome + brands)  |
| Fonts       | Self-hosted Satoshi (`next/font/local`)                         |
| Linting     | ESLint `9` with `eslint-config-next`                            |
| Data source | Fake Store REST API (with local fallback snapshot)              |

> This project targets a **recent Next.js 16** release. It uses newer APIs such
> as `"use cache"`, `cacheLife`, `cacheComponents`, `partialPrefetching`, and the
> generated `LayoutProps<"/">` type. See `AGENTS.md` and the bundled docs in
> `node_modules/next/dist/docs/` before making framework-level changes.

---

## Getting Started

### Prerequisites

- **Node.js** (20.9+ recommended) and **npm**.

### Install and run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (Turbopack)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

No environment variables or `.env` files are required. If the Fake Store API is
unreachable, the app automatically falls back to bundled data, so the site works
out of the box.

---

## Scripts

| Command       | Description                                             |
| ------------- | ------------------------------------------------------- |
| `npm run dev` | Start the Next.js development server with Turbopack.    |
| `npm run build` | Create an optimized production build.                 |
| `npm run start` | Serve the production build (run `build` first).        |
| `npm run lint` | Lint the project with ESLint (`eslint-config-next`).   |

---

## Project Structure

```
e-commerce/
├── app/                              # App Router routes and global UI
│   ├── globals.css                   # Tailwind import, theme tokens, utilities
│   ├── layout.tsx                    # Root layout: fonts, metadata, providers, shell
│   ├── page.tsx                      # "/" — landing page
│   ├── not-found.tsx                 # Custom 404 page
│   ├── favicon.ico
│   ├── components/                   # Shared components used across routes
│   │   ├── Breadcrumb.tsx            # Reusable breadcrumb navigation
│   │   ├── CartProvider.tsx          # Cart context + localStorage persistence
│   │   ├── Footer.tsx                # Site footer (links, socials, payments)
│   │   ├── Navbar.tsx                # Sticky header, search, cart badge, mobile menu
│   │   ├── ProductCard.tsx           # Product grid tile with wishlist + quick add
│   │   ├── QuantitySelector.tsx      # Reusable +/- quantity control
│   │   └── RatingStars.tsx           # Star rating display
│   ├── cart/                         # "/cart" route
│   │   ├── page.tsx                  # Cart page + metadata
│   │   └── components/
│   │       ├── CartView.tsx          # Cart contents / empty state
│   │       ├── CartRow.tsx           # Single line item
│   │       └── OrderSummary.tsx      # Promo code, shipping, totals, checkout CTA
│   ├── category/                     # "/category" route
│   │   ├── page.tsx                  # Server page: fetches data, suspends catalog
│   │   └── components/
│   │       ├── Catalog.tsx           # Client filtering / sorting / search logic
│   │       └── FilterSidebar.tsx     # Category, price, and rating filters
│   └── productDetails/[slug]/        # "/productDetails/[slug]" dynamic route
│       ├── page.tsx                  # Static params, metadata, product data
│       └── components/
│           ├── ProductGallery.tsx    # Thumbnail + zoom views
│           ├── ProductPurchase.tsx   # Options, quantity, add-to-cart, benefits
│           └── ProductTabs.tsx       # Details / additional info / reviews tabs
├── lib/                              # Data access and pure helpers
│   ├── products.ts                   # Cached API fetches + fallback catalogue
│   ├── product-utils.ts              # Product types, slugify, image/price helpers
│   └── reviews.ts                    # Static sample reviews
├── public/                           # Static assets
│   ├── fonts/                        # Satoshi woff2 weights
│   ├── images/products/              # Local mirrors of product images (1–20.png)
│   └── *.svg                         # Default Next.js starter SVGs
├── next.config.ts                    # Cache/image/Turbopack configuration
├── tsconfig.json                     # TypeScript configuration (@/* alias)
├── eslint.config.mjs                 # ESLint flat config
├── AGENTS.md                         # Next.js agent guidance (auto-generated)
└── package.json                      # Dependencies and scripts
```

---

## Routes

| Route                       | Type                         | Description                                                   |
| --------------------------- | ---------------------------- | ------------------------------------------------------------- |
| `/`                         | Server Component             | Marketing landing page with featured products and reviews.    |
| `/category`                 | Server + Client (Suspense)   | Full catalog with filtering, search, and sorting.              |
| `/category?search=...`      | Server + Client              | Catalog pre-filtered by a search query (used by the navbar).   |
| `/category?category=...`    | Server + Client              | Catalog pre-filtered by a single category slug.                |
| `/productDetails/[slug]`    | Statically generated         | Product detail page; slugs come from product titles.           |
| `/cart`                     | Server + Client              | Shopping cart and order summary.                               |
| *(any unknown path)*        | 404                          | Custom `not-found.tsx` page.                                   |

Product URLs use a slug derived from the product title (e.g.
`/productDetails/mens-casual-premium-slim-fit-t-shirts`). Product detail pages
are pre-rendered at build time via `generateStaticParams`, with per-page metadata
generated by `generateMetadata`.

---

## Data Layer

All catalogue access lives in `lib/`:

- **`lib/products.ts`**
  - `getProducts()` — fetches `/products` from the Fake Store API. Uses
    `"use cache"` + `cacheLife("hours")` for caching; falls back to a bundled
    snapshot of 20 products if the request fails (4-second timeout via
    `AbortSignal.timeout`).
  - `getCategories()` — fetches `/products/categories`, falling back to the four
    built-in categories: `electronics`, `jewelery`, `men's clothing`,
    `women's clothing`.
  - `getProductBySlug(slug)` — finds a product by comparing slugs.
  - All functions re-export the `Product` / `ProductRating` types.
- **`lib/product-utils.ts`**
  - `Product` / `ProductRating` types.
  - `slugify` / `getProductSlug` — URL-safe slugs from product titles.
  - `productImage` — maps a product ID to its local image (`/images/products/{id}.png`),
    so images load without the remote API.
  - `formatPrice` — USD currency formatting via `Intl.NumberFormat`.
  - `formatCategory` — human-readable category labels (e.g. `jewelery` → `Jewelry`).
- **`lib/reviews.ts`** — a small static set of sample customer reviews and
  `getReviews(count)` for the landing page and product tabs.

Remote images from `fakestoreapi.com` are allowed in `next.config.ts`, but the UI
primarily renders the local mirrors for reliability.

---

## State Management (Cart)

The cart is implemented in `app/components/CartProvider.tsx` with React Context
and `useSyncExternalStore` — no third-party state library:

- A module-level `snapshot` of `CartItem[]` is the single source of truth;
  components subscribe via `subscribe` / `readSnapshot`.
- State is persisted to `localStorage` under the key **`shopco-cart-v1`** and
  safely ignored during SSR (server snapshot is always empty), avoiding hydration
  mismatches.
- Cart items are keyed by **`id::size`**, so the same product in different sizes
  is stored as separate lines. `addItem` merges quantities for matching keys.
- `CartItem` supports optional `size` and `color` (set from the product detail
  page); `ProductCard` quick-add uses no variant.
- Exposed API via `useCart()`: `items`, `count`, `subtotal`, `addItem`,
  `updateQuantity`, `removeItem`, `clearCart`.
- `OrderSummary` computes shipping: **free over $150**, otherwise **$15**, and
  accepts the demo promo code **`SHOP10`** (message-only in this demo). Checkout
  is a UI-only button — there is no payment integration.

---

## Styling & Design System

- **Tailwind CSS 4** is imported in `app/globals.css` and processed by the
  `@tailwindcss/turbopack` loader configured in `next.config.ts`.
- Custom theme tokens are defined with `@theme inline`:
  - `--color-ink: #050505` (primary text / dark surfaces)
  - `--color-muted: #6b7280` (secondary text)
  - `--color-line: #e5e7eb` (borders)
  - `--color-surface: #f5f5f5` (light surfaces)
  - `--color-accent: #f33f3f` (highlights)
- Custom utilities: `.container-shop` (max-width 1280px + responsive padding),
  `.heading-display` (bold uppercase display headings), and
  `.line-clamp-2-shop` (two-line text truncation).
- The Satoshi font is self-hosted and exposed as the `--font-satoshi` CSS
  variable via `next/font/local`; the body uses `font-satoshi` by default.
- Color palette and a light `color-scheme` are set in `@layer base`; number-input
  spinners are hidden for quantity fields.

---

## Next.js Configuration

`next.config.ts` enables:

- `experimental.agentFeedback` — emits guidance for coding agents.
- `cacheComponents: true` and `partialPrefetching: true` — newer Next.js caching
  and prefetch behavior used together with `"use cache"` in the data layer.
- `images.remotePatterns` — allows remote `https://fakestoreapi.com/img/**` images.
- `turbopack.rules` — applies the Tailwind CSS loader to `*.css` files.

TypeScript is configured with `strict: true`, `moduleResolution: "bundler"`, the
Next.js plugin, and the `@/*` → project-root path alias. ESLint uses the flat
config from `eslint-config-next` (`core-web-vitals` + TypeScript) and ignores
build output.

---

## Assets

- `public/images/products/1.png`–`20.png` — local mirrors of the Fake Store
  product images, referenced by product ID through `productImage()`.
- `public/fonts/Satoshi-{Regular,Medium,Bold,Black}.woff2` — self-hosted font
  weights (400 / 500 / 700 / 900).
- `public/*.svg` — default starter SVGs (decorative; not core to the UI).

---

## Notes

- This is a **front-end demo**: there is no authentication, backend, database, or
  real payment/checkout flow. "Buy it now", promo codes, wishlist hearts, and
  footer links are presentational.
- Product data is a snapshot of the Fake Store catalogue; the app stays usable
  if the live API is unavailable.
- Because of the Next.js version used here, consult `AGENTS.md` and
  `node_modules/next/dist/docs/` before changing framework APIs, caching, or
  routing conventions.
