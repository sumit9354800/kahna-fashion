# Kanha Fashion – Website

Sarees & ladies suits shop in **Punjabi Basti, Nangloi, Delhi**.
Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, Zustand and lucide-react.

Mobile-first (designed at 360 px), fast on budget Android phones, with **Order on WhatsApp** on every product and in the cart.

---

## 1. Setup

You need **Node.js 18.18+** (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Deploying: push to GitHub and import into **Vercel** (free tier is fine). No environment variables are needed until you add Razorpay.

> Fonts (Playfair Display, Poppins, Noto Sans Devanagari) are downloaded from Google Fonts at **build time** by `next/font` and then self-hosted, so the build machine needs internet access.

---

## 2. Before going live – fill the placeholders

Open **`data/business.ts`**. Everything in `[SQUARE BRACKETS]` is a placeholder:

| Field | Example |
|---|---|
| `phone`, `whatsapp` | `"+91 98765 43210"` |
| `timings` | `"10:30 AM – 9:00 PM · All days"` |
| `openingHours` | keep in sync with `timings` (used by Google) |
| `address.postalCode` | confirm `110041` |
| `geo`, `googleMapsQuery` | exact map pin / Google Business name |
| `yearsInBusiness`, `happyCustomers` | `"15+"`, `"10,000+"` |
| `wholesale` | `true` / `false` (hides the Wholesale page & links) |
| `freeDeliveryAbove`, `deliveryCharge`, `exchangeDays` | numbers |
| `siteUrl`, `social`, `instagramHandle`, `email` | your real links |

While running `npm run dev`, the browser console lists every placeholder that is still unfilled.

Other copy you will want to personalise:
- `data/content.ts` – hero slides, **testimonials** (replace with real ones), FAQs, policies
- `app/about/page.tsx` – the family story

---

## 3. Replacing images with the shop's own photos

All image URLs live in **one file: `data/images.ts`**. Products refer to images by key (e.g. `"saree1"`), never by URL.

1. Put your photos in `public/images/`, e.g. `public/images/maroon-banarasi-1.jpg`
2. In `data/images.ts`, add or change a key:
   ```ts
   maroonBanarasi1: "/images/maroon-banarasi-1.jpg",
   ```
3. Use that key in the product's `images` array in `data/products.json`.

Tips: portrait 3:4, at least 1200 px tall, daylight on a plain wall, under ~300 KB each (use squoosh.app). `next/image` automatically serves small WebP/AVIF versions to phones.

The starter photos are Unsplash placeholders, grouped strictly by category: `saree1–9`, `bridal1–5`, `suit1–6`, `dupatta1–3`. Sarees only use saree/bridal photos, suits only suit/bridal photos, and dupattas only dupatta photos – no generic fabric or shop photos anywhere. If any of them fails to load, the site shows a branded peacock-feather fabric tile instead of a broken image – but please replace them with real product photos before launch.

---

## 4. Editing products

Products are in **`data/products.json`** (30 samples: 15 sarees, 12 suits, 3 dupattas). Each product:

```jsonc
{
  "id": "KF001",                         // unique code, shown to customers
  "slug": "royal-maroon-banarasi-silk-saree", // URL: /product/<slug>
  "name": "Royal Maroon Banarasi Silk Saree",
  "category": "saree",                   // saree | suit | dupatta
  "type": "Banarasi Silk Saree",
  "styles": ["silk", "designer", "bridal"], // decides which collections it appears in
  "fabric": "Banarasi Silk",
  "colours": [{ "name": "Maroon", "hex": "#6B1D2A" }],
  "occasion": ["wedding", "festive"],    // wedding | festive | office | daily
  "workType": "zari",                    // zari | embroidery | print
  "price": 6499, "mrp": 8999, "discount": 28,
  "description": "…",
  "details": [{ "label": "Saree length", "value": "5.5 m + 0.8 m blouse (6.3 m)" }],
  "care": "Dry clean only…",
  "images": ["saree1", "saree2"],   // keys from data/images.ts (saree*, suit*, dupatta*, bridal*)
  "tags": ["banarasi", "wedding"],       // used by search
  "isNew": false, "isBestseller": true,
  "inStock": true, "stock": 6,           // stock ≤ 5 shows "Only few left"
  "rating": 4.8, "reviews": 64, "popularity": 98,
  "addedOn": "2026-10-02"                // for "Newest" sorting
}
```

Valid `styles`: `silk, cotton, georgette, designer, party-wear, bridal, salwar-suits, punjabi-suits, dupattas, dress-material`.

**Collections** (category, occasion, budget pages) are defined in `data/collections.ts` as saved filters – add an object there to create a new page at `/collections/<slug>`.

**Moving to Shopify / Medusa / Firebase later:** all product reads go through `lib/products.ts`. Make those functions `async`, fetch from your backend, and `await` them in the pages – no component changes needed.

---

## 5. WhatsApp ordering

- Product page & Quick View → **Order on WhatsApp** sends product name, colour, qty, price, code and link.
- Cart → sends every item, subtotal, delivery and total, plus blanks for name and address.
- Contact / Wholesale forms and the offers sign-up also open WhatsApp with the details filled in.

Message templates: `lib/whatsapp.ts`. Links use `https://wa.me/<number>`; until the phone placeholder is filled, WhatsApp opens a contact picker instead.

Want form emails too? In `components/forms/EnquiryForm.tsx`, inside `onSubmit`, add a `fetch("https://formspree.io/f/<id>", { method: "POST", body: JSON.stringify(values) })`.

---

## 6. Adding Razorpay (online payments)

Checkout (`/checkout`) is a working **mock** with UPI / Card / COD and a confirmation screen. The payment logic is isolated in `lib/payments.ts`.

1. `npm install razorpay`
2. Create `.env.local`:
   ```
   RAZORPAY_KEY_ID=rzp_live_xxx
   RAZORPAY_KEY_SECRET=xxx
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxx
   ```
3. Create `app/api/orders/route.ts`:
   ```ts
   import Razorpay from "razorpay";
   const rz = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID!, key_secret: process.env.RAZORPAY_KEY_SECRET! });
   export async function POST(req: Request) {
     const { total } = await req.json();            // ⚠️ recalculate total on the server from product ids in production
     const order = await rz.orders.create({ amount: total * 100, currency: "INR" });
     return Response.json({ id: order.id, amount: order.amount });
   }
   ```
4. Create `app/api/orders/verify/route.ts` that checks
   `hmac_sha256(order_id + "|" + payment_id, KEY_SECRET) === razorpay_signature`.
5. In `placeOrder()` (`lib/payments.ts`), for `upi`/`card`: POST to `/api/orders`, load `https://checkout.razorpay.com/v1/checkout.js`, open `new window.Razorpay({ key, order_id, amount, prefill: { name, contact }, handler })`, and call the verify route in `handler`. Keep COD as is.

---

## 7. Project structure

```
app/
  layout.tsx              Root layout: fonts, header/footer, LocalBusiness JSON-LD
  page.tsx                Home
  collections/[slug]/     Collection pages (filters + sort)
  product/[slug]/         Product page (Product JSON-LD)
  search/  categories/  wishlist/  cart/  checkout/
  about/  contact/  wholesale/  guide/  faq/  policies/[slug]/
  not-found.tsx  sitemap.ts  robots.ts  icon.svg  globals.css
components/
  layout/   Header, TopStrip, MobileNav, Footer, FloatingActions, SearchOverlay, Toast, Providers
  home/     HeroSlider, CollectionTiles, AboutShop, WhyUs, Testimonials, StoreInfo, InstaGallery, OffersSignup
  product/  ProductCard, ProductGrid, ProductCarousel, QuickView, ProductGallery, ProductDetail, PurchaseActions, PincodeCheck, WishlistButton
  collection/CollectionView   filters, sort, mobile drawer
  forms/    EnquiryForm
  ui/       SmartImage, PeacockFeather, BrandIcons, Price, Stars, StockBadge, Accordion, SectionHeading, PageHeader, Breadcrumbs, Reveal, T (EN|हिंदी), JsonLd
data/
  business.ts   ← business info (single source of truth)
  images.ts     ← all image URLs
  products.json ← products
  collections.ts, content.ts
lib/            types, products, whatsapp, payments (mock), seo, i18n, fonts, format
store/          Zustand: cart, wishlist, ui/prefs (persisted to localStorage)
design-tokens.js  brand colours → Tailwind classes + CSS variables
```

## 8. Design system

Colours live in `design-tokens.js` and are available both as Tailwind classes (`bg-maroon`, `text-gold-dark`, `border-gold/40`) and CSS variables (`var(--maroon)`):

| Token | Hex | Use |
|---|---|---|
| `--maroon` | `#6B1D2A` | primary, buttons, headings |
| `--gold` | `#C9A04A` | accents, borders (`--gold-dark` `#8A6A24` for text – AA) |
| `--cream` | `#FBF5EA` | background |
| `--peacock` | `#0F6E6B` | badges, links, secondary actions |
| `--ink` | `#231A1A` | body text (`--ink-soft` for muted text, 7:1) |

Reusable classes in `app/globals.css`: `.btn-primary`, `.btn-gold`, `.btn-outline`, `.btn-whatsapp`, `.btn-peacock`, `.card`, `.input`, `.chip`, `.fabric-bg`.

## 9. Language toggle (EN | हिंदी)

Key labels (navigation, buttons, section titles) switch to Hindi. Add or edit labels in `lib/i18n.ts` and use `<T k="key" />` or `<Bi en="…" hi="…" />` in components. The choice is remembered on the device.

## 10. Accessibility & performance notes

- Keyboard-navigable menus, dialogs (Esc to close), visible focus rings, skip link, ARIA labels, 44 px+ tap targets
- `prefers-reduced-motion` respected (animations switch off)
- All pages are statically pre-rendered; images are lazy-loaded and resized by `next/image`; the Google Map iframe is lazy-loaded
- Cart, wishlist and language persist in `localStorage` and rehydrate after load (no hydration mismatch)
