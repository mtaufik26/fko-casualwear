# FKO — Effortless Casual Refinement

A bilingual (`id` / `en`) minimalist menswear e-commerce portfolio demonstration built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **next-intl**.

> **Portfolio Simulation Notice**
> FKO is a fictional casualwear concept created solely for portfolio and technical demonstration. There is no backend server, no real payment gateway, no real courier integration, and no real order fulfillment. All mutable state (bag, wishlist, local inventory, demo customer profile/addresses, orders, and reviews) is persisted locally in browser `localStorage`.

---

## Core Features

- **Bilingual Experience (`/id` & `/en`):** Powered by `next-intl` with Indonesian as default locale (`/id`), full localized copy, IDR pricing (`Intl.NumberFormat`), and approximate USD helper display for international reference.
- **Catalog Discovery & Filtering:** 30 curated menswear items across 6 categories (`t-shirts`, `shirts`, `hoodies-sweatshirts`, `pants`, `outerwear`, `accessories`) and 3 seasonal collections (`collection-01`, `collection-02`, `collection-03`), price-band filters, in-stock filter, sort options, 12-per-page load more, and header search suggestions (`combobox`).
- **Product Detail & Quick View:** Multi-image gallery with hover switch & zoom lightbox, size/color variant matrix with hydration-safe stock skeletons, Size & Care Guides, Quick View modal, Related Products, Recently Viewed history, and demo customer reviews.
- **Shopping Bag & Wishlist:** Persistent bag and wishlist with per-product quantity cap (`max 5` across variants), stock ceiling validation, automatic quantity adjustments if stock drops, slide-over cart drawer, and multi-tab `storage` synchronization.
- **Simulated Checkout & Payment Flows:** Buy Now & Bag checkout modes, RHF + Zod validation, simulated domestic & international shipping methods, simulated Bank Transfer, E-Wallet (with failure & retry simulation), QR Payment, and Cash on Delivery (COD) with atomic stock deduction and confirmation receipts.
- **Account, Order History & Demo Controls:** Passwordless demo authentication (`demo@example.com` + guest checkout lookup), address book, realistic order lifecycle (`Pending Payment` → `Paid` → `Processing` → `Shipped` → `Delivered` / `Cancelled`), eligible order cancellation with one-time stock restoration, Demo Controls status stepper, optional Auto-Progress Simulation, and Reset Demo Data recovery.
- **Navigation, SEO & Accessibility Hardening:** Context-aware and hierarchical breadcrumbs (`src/lib/navigation.ts`), dynamic OpenGraph/Twitter/canonical/`hreflang` metadata (`src/lib/seo.ts`), `WebSite` & `BreadcrumbList` JSON-LD only, `robots.txt` + `sitemap.xml` gated by `NEXT_PUBLIC_ALLOW_INDEXING`, skip-to-content landmark, Escape-key handling across modals/drawers, and `prefers-reduced-motion` CSS support.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v3 + CSS enter utilities + `lucide-react` icons + `sonner` toasts
- **Internationalization:** `next-intl` (`/id`, `/en`)
- **Forms & Validation:** `react-hook-form` + `zod`
- **Testing:** Vitest (unit & domain invariants) + Playwright (critical E2E flows)

---

## Getting Started

### Prerequisites

- Node.js 18+ (recommended Node 20 LTS)
- npm

### Installation & Local Development

```bash
npm install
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
| `npm run test:e2e` | Run Playwright end-to-end tests *(requires Playwright browsers)* |

---

## Environment Variables

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Base canonical URL for metadata, `robots.txt`, `sitemap.xml`, and JSON-LD |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | Must be `"true"` to allow indexing of public catalog/editorial routes; local-data routes (`/bag`, `/wishlist`, `/checkout`, `/orders`, `/account`, `/sign-in`, `/register`, `/search`) always remain `noindex` |

---

## Simulation & Scope Boundaries

- **Authentication:** Demo sign-in/register stores profile data in `localStorage` without passwords or real session tokens.
- **Payments & Shipping:** All payment confirmations, failures, and shipping numbers (`FKO-*`) are simulated in the browser; no real money or carrier API calls are performed.
- **Placeholder Assets & TBD Copy:** Product photography, collection themes, and wordmark visuals use structured SVG placeholders (`public/images/`) until licensed photography and final brand assets are supplied.

