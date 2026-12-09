"use client";
/** Product tile: image (2nd image on hover), wishlist heart, price / MRP / % off, Quick View. */
import Link from "next/link";
import { Eye } from "lucide-react";
import type { Product } from "@/lib/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { Price } from "@/components/ui/Price";
import { WishlistButton } from "./WishlistButton";
import { useUI } from "@/store/ui";
import { T } from "@/components/ui/T";

export function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const openQuickView = useUI((s) => s.openQuickView);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-gold/30 bg-white shadow-soft transition-shadow hover:shadow-lift">
      <Link href={`/product/${p.slug}`} className="relative block aspect-[3/4] overflow-hidden bg-cream-dark" aria-label={p.name}>
        <SmartImage src={p.images[0]} alt={`${p.name} – ${p.fabric}`} fallbackLabel={p.name} fill priority={priority} sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-opacity duration-500 group-hover:opacity-0" />
        {p.images[1] && (
          <SmartImage src={p.images[1]} alt="" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {p.isNew && <span className="rounded bg-peacock px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">New</span>}
          {p.isBestseller && <span className="rounded bg-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">Bestseller</span>}
        </div>
        {!p.inStock && <span className="absolute inset-x-0 bottom-0 bg-ink/75 py-1.5 text-center text-xs font-semibold text-white"><T k="outOfStock" /></span>}
      </Link>
      <WishlistButton id={p.id} name={p.name} className="absolute right-2 top-2" />
      <div className="flex flex-1 flex-col gap-1 p-2.5 md:p-3">
        <p className="text-[11px] uppercase tracking-wide text-ink-soft">{p.fabric}</p>
        <h3 className="line-clamp-2 font-body text-sm font-medium leading-snug text-ink md:text-[15px]">
          <Link href={`/product/${p.slug}`} className="hover:text-maroon">{p.name}</Link>
        </h3>
        <div className="mt-auto pt-1"><Price price={p.price} mrp={p.mrp} size="sm" /></div>
        <button type="button" onClick={() => openQuickView(p)} className="mt-1.5 flex min-h-[36px] items-center justify-center gap-1.5 rounded border border-maroon/30 text-xs font-semibold text-maroon hover:bg-maroon hover:text-white">
          <Eye className="h-4 w-4" aria-hidden="true" /> <T k="quickView" />
        </button>
      </div>
    </article>
  );
}
