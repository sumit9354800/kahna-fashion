import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

/** 2 columns on mobile, 3 on tablet, 4 on desktop. */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.id}><ProductCard product={p} priority={i < 4} /></li>
      ))}
    </ul>
  );
}
