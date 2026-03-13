# ✦ AkishMarketPlace

A professional Angular 17 e-commerce website with a luxury dark-gold aesthetic.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
# → Open http://localhost:4200
```

## 📦 Build for Production

```bash
npm run build
# Output in /dist/akish-marketplace
```

## 🗂️ Project Structure

```
src/app/
├── components/
│   ├── navbar/         # Sticky transparent navbar with search & cart
│   ├── hero/           # Full-screen hero with floating cards
│   ├── products/       # Product grid with category filters & sort
│   ├── product-card/   # Hover effects, wishlist, quick-add
│   ├── promo-banner/   # Editorial promo cards section
│   └── footer/         # Full footer with newsletter signup
├── pages/
│   ├── home/           # Home page (hero + promos + products)
│   ├── product-detail/ # Image gallery, features, add-to-cart
│   ├── cart-page/      # Cart management with order summary
│   └── checkout/       # 3-step checkout (shipping → payment → review)
├── services/
│   ├── product.service.ts  # Product data & filtering
│   └── cart.service.ts     # Cart state management
└── models/
    └── product.model.ts    # TypeScript interfaces
```

## ✨ Features

- 🎨 **Luxury dark-gold design** — Playfair Display serif + DM Sans
- 🛒 **Full cart management** — Add, remove, update quantities
- 🔍 **Search & filter** — By category, sort by price/rating/newest
- 📱 **Fully responsive** — Mobile-first with hamburger menu
- ⚡ **Angular 17** — Standalone components, signals-ready
- 🎞️ **Smooth animations** — Page transitions, hover effects, floating cards
- 🔔 **Toast notifications** — Cart feedback
- 💳 **3-step checkout** — Shipping → Payment → Review → Confirmation

## 🛠️ Tech Stack

- **Framework**: Angular 17 (Standalone Components)
- **Styling**: SCSS with CSS custom properties
- **Routing**: Angular Router with lazy loading ready
- **State**: RxJS BehaviorSubject for cart
- **Fonts**: Playfair Display + DM Sans (Google Fonts)

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--accent-gold` | `#c9a84c` |
| `--bg-primary` | `#0a0a0f` |
| `--text-primary` | `#f0ede8` |
| `--radius-lg` | `16px` |

## 📝 Extending

### Add a new product
Edit `src/app/services/product.service.ts` and add to the `PRODUCTS` array.

### Add a new category  
Products auto-categorize — just set the `category` field on a product.

### Connect a real API
Replace `of(this.products)` in `ProductService` with `this.http.get<Product[]>('/api/products')`.
