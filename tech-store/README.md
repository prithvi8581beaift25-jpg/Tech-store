# NEXORA — Tech Store

A responsive e-commerce front end for premium technology products, built with React, Redux Toolkit and React Router.

**Live site:** https://nexoratechstore1.netlify.app/

## Features

- **Product catalogue** of 56 products across 10 categories, loaded from a REST endpoint with loading, error (with retry) and empty states
- **Search, filters and sorting** by category, brand, price range and rating
- **Product details** pages with specifications, stock status and related products
- **Cart** with quantity controls, discounts and free-shipping threshold
- **Wishlist** with move-to-cart
- **Checkout** with shipping and payment forms (card, UPI, cash on delivery) and full validation
- **Contact form** with validation
- Cart and wishlist saved in `localStorage`
- Responsive layout, scroll animations, toast notifications and accessible forms (labels, `aria-invalid`, `aria-describedby`)

## Tech stack

| Area | Used |
|---|---|
| UI | React 19, functional components and hooks |
| State | Redux Toolkit (cart, wishlist, products), Context API (toasts) |
| Routing | React Router 7 with nested routes, dynamic `/products/:id` and query parameters |
| Data | `fetch` + `async/await` through a `createAsyncThunk` |
| Styling | CSS3 with custom properties, Flexbox and Grid |
| Build | Vite, with lazy-loaded pages (code splitting) |
| Testing | Vitest (unit tests for the cart and form validation) |
| Deployment | Netlify |

## Project structure

```
tech-store/
├── public/
│   ├── api/products.json   # product data served as a REST endpoint
│   └── products/           # product images
└── src/
    ├── api/                # fetch functions
    ├── components/         # reusable UI (ProductCard, FormField, Layout, …)
    ├── context/            # toast context
    ├── hooks/              # useCart, useProducts, useWishlist, …
    ├── pages/              # one component per route
    ├── store/              # Redux slices and store
    ├── styles/             # global styles and design tokens
    └── utils/              # validation, pricing and other helpers
```

## Getting started

Requires Node.js 20 or later.

```bash
cd tech-store
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run the tests once |
| `npm run test:watch` | Run the tests in watch mode |
| `npm run lint` | Check the code with ESLint |

### Using a different API

Products are fetched from `/api/products.json` by default. To use another REST API that returns the same product shape, set `VITE_PRODUCTS_API_URL` in a `.env` file:

```
VITE_PRODUCTS_API_URL=https://example.com/api/products
```
