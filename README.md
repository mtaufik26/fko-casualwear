# FKO Casualwear — Effortless Casual Refinement

A bilingual (`id` / `en`) minimalist menswear e-commerce storefront built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **next-intl**.

Designed around a *Minimalist Editorial Commerce* aesthetic, FKO pairs clean monochrome typography (`Manrope` & `Inter`) with a full client-side shopping experience—from catalog discovery and variant selection to slide-over cart reconciliation, checkout, and order lifecycle management.

---

## Preview

![FKO Casualwear Home](docs/home-preview.png)

---

## Key Features

- **Bilingual Storefront (`/id` & `/en`):** Powered by `next-intl` with Indonesian as the default locale, localized UI copy, IDR currency formatting (`Intl.NumberFormat`), and approximate USD reference pricing.
- **Catalog Discovery & Filtering:** 30 curated menswear items across 6 categories (`t-shirts`, `shirts`, `hoodies-sweatshirts`, `pants`, `outerwear`, `accessories`) and 3 seasonal editions (`collection-01`, `collection-02`, `collection-03`), with category/price-band filters, in-stock toggle, sorting, 12-per-page pagination, and live search suggestions.
- **Product Detail & Quick View:** 4:5 studio gallery with color-synced image switching, zoom lightbox, size/color variant matrix with stock tracking, Size & Care Guide modals, Quick View modal, Related Products, Recently Viewed history, and local customer reviews.
- **Shopping Bag & Slide-Over Cart:** Persistent bag and wishlist with per-product quantity cap (`max 5` across variants), stock ceiling validation, automatic quantity reconciliation, slide-over cart drawer, and multi-tab `localStorage` synchronization.
- **Checkout & Order Management:** Bag and Buy Now checkout flows with `zod` schema validation, domestic & international shipping rates, simulated payment methods (Credit Card, PayPal, Bank Transfer, QRIS, E-Wallet with retry flow, and COD) with atomic stock deduction, order confirmation, and eligible order cancellation with stock restoration.
- **SEO & Accessibility Hardening:** Context-aware breadcrumbs (`src/lib/navigation.ts`), dynamic OpenGraph/Twitter/`hreflang` metadata (`src/lib/seo.ts`), `WebSite` & `BreadcrumbList` JSON-LD, `robots.txt` + `sitemap.xml` gated by `NEXT_PUBLIC_ALLOW_INDEXING`, skip-to-content landmark, `Escape`-key modal dismissal, and `prefers-reduced-motion` support.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router) + React 19 |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS v3 + `lucide-react` + `sonner` |
| **Internationalization** | `next-intl` (`/id`, `/en`) |
| **Validation** | `zod` |
| **Testing** | Vitest + Playwright |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended Node 20 LTS)
- **npm**

### Installation

```bash
git clone https://github.com/<your-username>/fko-casualwear.git
cd fko-casualwear
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000/id](http://localhost:3000/id) or [http://localhost:3000/en](http://localhost:3000/en) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle (SSG + App Router) |
| `npm run start` | Start production server (run after `npm run build`) |
| `npm run lint` | Run ESLint checks (`next lint`) |
| `npm test` | Run Vitest unit & integration test suite |
| `npm run test:e2e` | Run Playwright end-to-end tests |

---

## Environment Variables

Copy `.env.example` to `.env.local` if you want to customize site metadata or indexing behavior:

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://fkobran.com` | Base canonical URL for metadata, `robots.txt`, `sitemap.xml`, and JSON-LD |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | Set `"true"` to allow indexing on public catalog/editorial routes; transactional routes (`/bag`, `/wishlist`, `/checkout`, `/orders`, `/account`, `/sign-in`, `/register`, `/search`) remain `noindex` |

---

## Project Structure

```text
├── public/
│   └── images/           # Brand logos, category/collection visuals, product & fallback SVGs
├── src/
│   ├── app/              # Next.js App Router pages, layouts, robots.ts, sitemap.ts
│   ├── components/       # UI components (layout, product, cart, orders, shared)
│   ├── contexts/         # Client state providers (Auth, Cart, Wishlist, Orders)
│   ├── data/             # Catalog, categories, collections, shipping, and seed inventory
│   ├── features/         # Feature modules (e.g., ShopCatalog)
│   ├── i18n/             # next-intl routing and request config
│   ├── lib/              # Navigation, SEO, storage, validations, and domain services
│   ├── messages/         # Localized copy (id.json, en.json)
│   └── types/            # Shared TypeScript interfaces
├── .env.example          # Environment variable template
└── tailwind.config.ts    # FKO monochrome design tokens and Tailwind configuration
```

---

## Scope & Simulation Notes

- **Client-Side Persistence:** All mutable storefront state (shopping bag, wishlist, local inventory, customer profile/addresses, orders, and reviews) is persisted in browser `localStorage` without a backend server.
- **Simulated Transactions:** Payment gateways, shipping rate calculations, and order tracking numbers (`FKO-*`) are simulated in the browser; no real charges or physical shipments occur.
- **Visual Assets:** Product, category, and collection visuals currently use structured SVG placeholders alongside official FKO logo WebP assets.
