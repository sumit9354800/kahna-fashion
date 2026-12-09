/**
 * ─────────────────────────────────────────────────────────────
 *  ALL IMAGE URLS LIVE HERE
 * ─────────────────────────────────────────────────────────────
 *  Only 4 groups of images are used on the whole site:
 *    saree*   → saree photos
 *    bridal*  → bridal saree / bridal outfit photos
 *    suit*    → salwar suit / kurta photos
 *    dupatta* → dupatta photos
 *  No generic fabric, shop-interior or lifestyle photos are used.
 *
 *  Products refer to images by KEY (e.g. "saree1"), never by URL.
 *  To use the shop's own photos:
 *    1. Put files in /public/images/ (e.g. /public/images/maroon-banarasi-1.jpg)
 *    2. Change the URL below to "/images/maroon-banarasi-1.jpg"
 *  Every product, banner and tile using that key updates automatically.
 *
 *  Tip: shoot products on a plain cream/white wall in daylight, portrait
 *  (3:4) ratio, at least 1200px tall. Keep each file under ~300 KB.
 *
 *  If a URL ever fails to load, <SmartImage> shows a branded peacock tile
 *  instead of a broken image.
 * ─────────────────────────────────────────────────────────────
 */

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;

export const images = {
  /* ── Sarees ── */
  saree1: u("photo-1610030469983-98e550d6193c"), // red & brown sari
  saree2: u("photo-1617627143750-d86bc21e42bb"), // pink & orange sari, gold jewellery
  saree3: u("photo-1679006831648-7c9ea12e5807"), // green sari
  saree4: u("photo-1727430228383-aa1fb59db8bf"), // woman in sari
  saree5: u("photo-1769275061202-cf3ef67d7279"), // colourful sari
  saree6: u("photo-1641699862936-be9f49b1c38d"), // purple & gold sari
  saree7: u("photo-1769275061721-bb6439d24ebc"), // patterned sari
  saree8: u("photo-1597983073540-684a10b15ab1"), // green & red sari
  saree9: u("photo-1603124552830-30ee98dfe342"), // pink & red sari

  /* ── Bridal ── */
  bridal1: u("photo-1610173827043-9db50e0d8ef9"), // red bridal outfit, gold jewellery
  bridal2: u("photo-1600685890506-593fdf55949b"), // red bridal attire with veil
  bridal3: u("photo-1610047614301-13c63f00c032"), // red & gold sari
  bridal4: u("photo-1654764746225-e63f5e90facd"), // red & gold bridal outfit
  bridal5: u("photo-1684868268327-7e5590bcfbd6"), // red & gold bridal outfit

  /* ── Ladies suits / kurta sets ── */
  suit1: u("photo-1759840278381-bf7d5e332050"), // red kurta with floral dupatta
  suit2: u("photo-1759840278862-ef629e9b0f64"), // red traditional suit
  suit3: u("photo-1745313452052-0e4e341f326c"), // white floral kurta pyjama
  suit4: u("photo-1741847639057-b51a25d42892"), // pink floral kurta & pants
  suit5: u("photo-1780504863283-3157e6d141e1"), // pink traditional suit
  suit6: u("photo-1625798219422-9a3344939510"), // pink suit with dupatta

  /* ── Dupattas ── */
  dupatta1: u("photo-1773439878281-5aa23c34dcaa"), // black embroidered dupatta
  dupatta2: u("photo-1717586756136-d9a3eeb1fa6f"), // floral dupatta close-up
  dupatta3: u("photo-1625798219422-9a3344939510"), // dupatta worn with suit
} as const;

export type ImageKey = keyof typeof images;

/** Hero slider banners (Home page). */
export const heroImages = {
  festive: images.saree2,
  everyday: images.suit1,
  bridal: images.bridal1,
};

/** Home "Instagram" gallery tiles. */
export const galleryImages: ImageKey[] = ["saree1", "suit4", "bridal3", "saree6", "suit1", "dupatta1"];

/** Open Graph / social share default image. */
export const ogImage = images.saree1;

/** Resolve a key from products.json to a URL. Paths like "/images/x.jpg" pass through. */
export function img(key: string): string {
  return (images as Record<string, string>)[key] ?? key;
}
