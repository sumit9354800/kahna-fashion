"use client";
/** Lightweight horizontal carousel using native scroll-snap (fast on low-end phones). */
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function ProductCarousel({ products, label }: { products: Product[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-4 md:px-0">
        {products.map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
      <button type="button" onClick={() => scroll(-1)} aria-label="Previous products" className="absolute -left-4 top-1/3 hidden h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-white shadow-soft hover:bg-cream md:flex">
        <ChevronLeft className="h-5 w-5 text-maroon" />
      </button>
      <button type="button" onClick={() => scroll(1)} aria-label="Next products" className="absolute -right-4 top-1/3 hidden h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-white shadow-soft hover:bg-cream md:flex">
        <ChevronRight className="h-5 w-5 text-maroon" />
      </button>
    </div>
  );
}
