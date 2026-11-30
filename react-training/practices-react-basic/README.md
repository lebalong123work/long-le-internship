# mangcoding Store

A responsive e-commerce **frontend** for a clothing store, built with React 18, TypeScript and Vite.

The backend is a **mock REST API** (json-server). All server calls go through one service layer, so the mock can be replaced by a real API without changing the UI.

---

## Table of Contents

- [Live Demo](#live-demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Testing](#testing)
- [Deployment](#deployment)
- [Known Limitations](#known-limitations)

---

## Live Demo

| | URL |
|---|---|
| App (Vercel) | https://mangcoding-store-seven.vercel.app |
| Mock API (Render) | https://long-le-internship.onrender.com/products |

**Demo account** (mock data only — do not use a real password):

| Email | Password |
|---|---|
| `user@store.com` | `user123` |

Open the login modal from the user icon in the header, or go to https://mangcoding-store-seven.vercel.app/?auth=login

> The mock API runs on Render's free plan. After ~15 minutes without traffic it goes to sleep, so the **first request can take 30–60 seconds**.

---

## Features

### Shopping

| Feature | Description |
|---|---|
| Home | Hero banner carousel and a "Best Seller" section with category tabs (T-Shirt · Jacket · Shirt · Jeans) |
| Shop `/shop` | 40 products, category filter and pagination (12 per page). Filter and page are kept in the URL |
| Product detail `/shop/:id` | Image gallery, color / size / quantity pickers (quantity limited by stock), add to cart, wishlist, related products |
| Search | Suggestions while typing; results page `/search?q=` with pagination (full-screen search on mobile) |
| Cart `/cart` | Change quantity, remove items, live order summary. Works for guests and customers |
| Checkout `/checkout` | Shipping address (Province / City → Ward / Commune), payment method (mock — no card data is collected), order summary |
| Order success | Order number, items, address, payment method and totals |
| Order lookup `/order-lookup` | A guest finds an order by email + order number |

### Account (customer)

| Feature | Description |
|---|---|
| Log In / Sign Up | One **modal** with two tabs, opened through the URL (`?auth=login` / `?auth=register`) — there are no separate login pages |
| Profile | Edit name, phone, address, date of birth and avatar (preview before saving) |
| Change password | Current password check and confirmation |
| Order history | Paginated order list, status badge, order details with status steps |
| Wishlist | Saved products, saved on the server per user |

### Guest vs. customer

- A **guest** can browse, search, use the cart, check out and look up an order.
- Wishlist and account pages require login. When a guest clicks the wishlist heart, the login modal opens and the action runs after login.
- Guest and customer carts are separate: logging in shows the account's cart; the guest cart returns after logout.

### Across the app

- Responsive layout from 320 px to 1440 px (desktop from Figma, mobile layout designed for this project).
- Loading (skeleton), error ("Try again") and empty states on every page that loads data.
- Toast notifications for action results.
- Accessibility: keyboard navigation, skip link, focus return after dialogs.
- 404 page for unknown URLs and an app error page for unexpected crashes.
- Route-level code splitting (each page is loaded on demand).

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 18, TypeScript 5.9 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 3 + class-variance-authority, `clsx` + `tailwind-merge` |
| Routing | React Router 6 (`createBrowserRouter`, lazy routes) |
| Server state | TanStack Query 5 |
| Client state | Zustand 4 (auth session, toasts, pending action) |
| Forms | React Hook Form + Zod 3 |
| Mock backend | json-server 1.0.0-beta.15 (pinned) |
| Testing | Vitest 4 + React Testing Library, `@vitest/coverage-v8`, Playwright (Chromium, Firefox, WebKit) |
| Code quality | ESLint 10 (flat config) + typescript-eslint, Prettier |

---

## Getting Started

### Prerequisites

- **Node.js** 22.12 or later (required by json-server 1.x)
- **npm** 11.21 or later recommended

### Install and run

```bash
npm install
npm run dev
```

This starts:

- the app (Vite) at http://localhost:5173
- the mock API (json-server) at http://localhost:3001

### Environment variables

Copy `.env.example` to `.env` to change the defaults:

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3001` | Base URL of the API |
| `VITE_API_DELAY_MS` | `300` | Simulated network delay in development (`0` = off; ignored in production builds) |

### Mock data

| File | Purpose |
|---|---|
| `server/db.seed.json` | Seed data (committed) |
| `server/db.json` | Working copy used by json-server (created automatically, git-ignored) |

Reset the working copy to the seed with `npm run db:reset`.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the app and the mock API together |
| `npm run dev:client` | Start the app only |
| `npm run dev:server` | Start the mock API only |
| `npm run start:server` | Start the mock API as on Render (JSON body limit 2 MB, needed for avatars) |
| `npm run db:reset` | Reset the mock data to the seed |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run type-check` | Type-check the app and config files |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit and component tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with a coverage report in `coverage/` |
| `npm run test:e2e` | Run end-to-end tests in Chromium, Firefox and WebKit |

Quality gate before every change: `type-check`, `lint`, `test`, `build`.

---

## Project Structure

```
server/                 json-server: seed data, start script, body-limit setup
public/                 icons, images, robots.txt, sitemap.xml
src/
├── components/
│   ├── ui/             base UI atoms grouped by kind: button · form · dialog · tabs · feedback · navigation · styles
│   ├── layout/         RootLayout, AccountLayout, header/ (incl. search), footer/
│   ├── auth/           login / sign-up modal
│   ├── product/        ProductCard, ProductGrid, thumbnails, rating
│   ├── order/          order page, order details, status timeline and badge
│   ├── feedback/       empty / error states, toaster
│   └── page/           page banner, pagination, shared page layout classes
├── pages/              one folder per route (Home, Shop, ProductDetail, Search, Cart, Checkout,
│                       OrderSuccess, OrderLookup, Account/*, Static/*, NotFound, AppError)
├── hooks/              custom hooks + TanStack Query hooks, by part (auth · product · cart · wishlist · order · account · query · app)
├── services/           apiClient + services by part — the ONLY layer that calls the backend
├── stores/             Zustand stores (auth session, pending action, toasts)
├── schemas/            Zod form schemas
├── types/              TypeScript data shapes
├── constants/          routes, texts, limits, enums — by part
├── utils/              pure helper functions — by part
└── router/             route config + ProtectedRoute
```

**Placement rule:** choose the layer by what the file is (component, hook, service, constant, helper), then the folder of the part it serves (`auth`, `product`, `cart`, `wishlist`, `order`, `account`, `layout`). Code shared by several parts goes to `app/`. Imports use the `@/` alias with full paths (no barrel files).

---

## Architecture

### Data flow

```
Page / Component  →  Hook (TanStack Query)  →  Service  →  apiClient  →  json-server
```

### Layer rules

| Layer | May import | Must not import |
|---|---|---|
| `components/ui` | `utils`, `constants` | stores, services, pages, other component folders |
| `components/*` (part folders), `pages` | components, hooks, stores, constants, utils | `services` |
| `hooks` | `services`, stores, constants, utils | — (the only UI-side layer that uses services) |

### Key decisions

| Decision | Reason |
|---|---|
| Service layer between UI and backend | Moving to a real API only changes `services/` and `VITE_API_URL` |
| Server data in TanStack Query, client state in Zustand | One source of truth for cart, wishlist and orders — no copies to keep in sync |
| Login modal state in the URL (`?auth=login&redirect=…`) | Shareable links, Back closes the modal, survives a refresh |
| Pending action after login | A guest's wishlist click is completed after they log in |
| Design tokens only in `tailwind.config.ts` | Values come from Figma; components use named tokens, no arbitrary values |
| Shared state and feedback components | Every page shows loading, error and empty states the same way |

---

## Testing

| Type | Tools | Scope |
|---|---|---|
| Unit / component | Vitest, React Testing Library, jsdom | services, hooks, stores, utils, schemas, components, pages |
| End-to-end | Playwright (Chromium, Firefox, WebKit) | user journeys: guest shopping and checkout, order lookup, sign up, log in / out, wishlist, profile, change password, search, order history, cart |

`npm run test:e2e` starts its own app (port 5181) and mock API (port 3101) on a fresh copy of the seed, so local data is not changed. First run: `npx playwright install chromium firefox webkit`.

> **Note:** test files live in a local `tests/` folder that is git-ignored (solo project decision). On a fresh clone, `test`, `test:watch`, `test:coverage`, `test:e2e` and `lint` need that folder; `dev`, `build`, `preview` and `type-check` work without it.

---

## Deployment

| Part | Host | Settings |
|---|---|---|
| App | Vercel | Root Directory `react-training/practices-react-basic`, preset Vite, Node 22.x, env `VITE_API_URL=https://long-le-internship.onrender.com` |
| Mock API (demo only) | Render (Free) | Build `npm install`, Start `npm run start:server -- --host 0.0.0.0 --port $PORT`, env `NODE_VERSION=22` |

- Both hosts deploy automatically from the `practices-react-basic` branch.
- `vercel.json` provides the SPA rewrite (direct links such as `/shop` work), long-term caching for hashed assets and basic security headers.
- `VITE_API_URL` is read at build time — redeploy on Vercel after changing it.

---

## Known Limitations

- **Mock authentication.** Login is a UI simulation on an open mock API. Passwords are stored in plain text in the mock data. It is not a security mechanism.
- **Demo data resets.** The Render API restores the seed on every restart, so new accounts, orders and profile changes are not kept.
- **Mock payments.** No real payment is processed and no card details are collected.
- **Client-side totals.** Order totals are calculated in the browser (a real backend would calculate them on the server).
- **Order lookup** is not real privacy protection, because the mock API is open.
- Users are **Guest** and **Customer** only — there is no admin or seller panel.
