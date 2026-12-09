/**
 * Product data access. Everything reads products through these functions,
 * so swapping products.json for Shopify / Medusa / Firebase later means
 * changing only this file (make the functions async and fetch instead).
 */
import raw from "@/data/products.json";
import type { Product } from "./types";

export const products = raw as Product[];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: string) => products.find((p) => p.id === id);
export const newArrivals = () => products.filter((p) => p.isNew);
export const bestsellers = () => products.filter((p) => p.isBestseller);

/** Same category first, then shared occasion/style, excluding itself. */
export function relatedProducts(p: Product, limit = 8): Product[] {
  return products
    .filter((x) => x.id !== p.id)
    .map((x) => ({
      x,
      score:
        (x.category === p.category ? 3 : 0) +
        x.styles.filter((s) => p.styles.includes(s)).length +
        x.occasion.filter((o) => p.occasion.includes(o)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.x);
}

/** Simple, forgiving search across name, type, fabric, colours and tags. */
export function searchProducts(q: string): Product[] {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products.filter((p) => {
    const hay = [p.name, p.type, p.fabric, p.category, ...p.tags, ...p.styles, ...p.occasion, ...p.colours.map((c) => c.name)]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => hay.includes(t.replace(/s$/, "")));
  });
}

/** Unique filter values computed from data – filters stay in sync automatically. */
export function facetValues(list: Product[]) {
  const fabrics = Array.from(new Set(list.map((p) => p.fabric))).sort();
  const colourMap = new Map<string, string>();
  list.forEach((p) => p.colours.forEach((c) => colourMap.set(c.name, c.hex)));
  const colours = Array.from(colourMap, ([name, hex]) => ({ name, hex }));
  const maxPrice = Math.max(0, ...list.map((p) => p.price));
  return { fabrics, colours, maxPrice };
}
