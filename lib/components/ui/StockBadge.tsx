"use client";
import { T } from "./T";

export function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <span className="inline-flex rounded-full bg-ink/10 px-2.5 py-1 text-xs font-semibold text-ink-soft"><T k="outOfStock" /></span>;
  if (stock <= 5) return <span className="inline-flex rounded-full bg-gold-light px-2.5 py-1 text-xs font-semibold text-maroon"><T k="fewLeft" /> ({stock})</span>;
  return <span className="inline-flex rounded-full bg-peacock-light px-2.5 py-1 text-xs font-semibold text-peacock"><T k="inStock" /></span>;
}
