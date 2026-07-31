# e-Mart by Sufyan

A premium fashion e-commerce frontend built with React, Vite, Framer Motion, and Bootstrap 5.

## What's included (Phase 1)

- **Home** — hero with parallax/mouse interaction, categories, featured products, new-arrivals slider, flash sale with live countdown, trending, best sellers, brand marquee, why-choose-us, customer reviews, Instagram-style gallery, newsletter, blog preview, FAQ accordion, contact preview
- **Shop** — category/brand/colour/price/rating filters, sorting, grid & list view, load-more pagination, quick view modal
- **Product Details** — image gallery with hover-zoom, colour/size selection, tabs (description/specs/reviews), related products, recently viewed
- **Cart** — quantity controls, coupon codes (`SUFYAN10`, `WELCOME15`), save-for-later, tax/shipping calculation
- **Checkout** — multi-step flow (shipping → billing → payment → review) with order confirmation page
- **Wishlist**, **Login/Register** (UI only), **Account Dashboard** (orders, wishlist, addresses, coupons, settings), **Track Order**
- **About, Contact, Blog + Blog Details, FAQ, Privacy/Refund/Shipping/Terms pages, 404**
- Dark/light theme toggle, toast notifications, scroll-to-top, floating WhatsApp button, page loader, fully responsive

All product data lives in `src/data/products.js` with placeholder images (picsum.photos) — swap in real product photography and copy whenever you're ready.

Cart and wishlist persist to `localStorage`. There is no backend yet — checkout, login, and the admin panel are UI-only and don't call a real API.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build (outputs to dist/)
npm run preview    # preview the production build locally
```

## Not yet built (next phases)

- Admin dashboard (analytics, order/inventory/customer management)
- Real backend (Node.js/Express/MongoDB) for auth, orders, and inventory
- Payment gateway integration
- Product compare page
- Live search backed by a real index (currently searches the local mock data)

## Stack

React 19 · Vite · React Router DOM · Framer Motion · Bootstrap 5 · Lucide React · React Helmet Async
