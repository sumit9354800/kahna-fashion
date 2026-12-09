"use client";
/**
 * Collection / search results with client-side filters & sort.
 * Filters: category, fabric, colour swatches, max price, occasion, work type.
 * Filter state is mirrored to the URL (?fabric=…&sort=…) so links are shareable.
 */
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X, Check } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/types";
import { facetValues } from "@/lib/products";
import { inr } from "@/lib/format";
import { ProductGrid } from "@/components/product/ProductGrid";
import { T } from "@/components/ui/T";

type Sort = "popular" | "new" | "price-asc" | "price-desc";
interface Filters {
  category: string[];
  fabric: string[];
  colour: string[];
  occasion: string[];
  work: string[];
  max: number | null;
}

const categoryOpts = [
  { v: "saree", l: "Sarees" },
  { v: "suit", l: "Suits" },
  { v: "dupatta", l: "Dupattas" },
];
const occasionOpts = [
  { v: "wedding", l: "Wedding" },
  { v: "festive", l: "Festive" },
  { v: "office", l: "Office" },
  { v: "daily", l: "Daily" },
];
const workOpts = [
  { v: "zari", l: "Zari" },
  { v: "embroidery", l: "Embroidery" },
  { v: "print", l: "Print" },
];
const sortOpts: { v: Sort; l: string }[] = [
  { v: "popular", l: "Popular" },
  { v: "new", l: "Newest" },
  { v: "price-asc", l: "Price: Low to High" },
  { v: "price-desc", l: "Price: High to Low" },
];

const listParam = (sp: URLSearchParams, k: string) => (sp.get(k) ? sp.get(k)!.split(",") : []);

export function CollectionView({ products, emptyText = "No products match these filters." }: { products: Product[]; emptyText?: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const facets = useMemo(() => facetValues(products), [products]);

  const [filters, setFilters] = useState<Filters>(() => ({
    category: listParam(sp, "category"),
    fabric: listParam(sp, "fabric"),
    colour: listParam(sp, "colour"),
    occasion: listParam(sp, "occasion"),
    work: listParam(sp, "work"),
    max: sp.get("max") ? Number(sp.get("max")) : null,
  }));
  const [sort, setSort] = useState<Sort>((sp.get("sort") as Sort) || "popular");
  const [drawer, setDrawer] = useState(false);

  // Sync to URL without scrolling / adding history entries.
  useEffect(() => {
    const p = new URLSearchParams(sp.toString());
    (["category", "fabric", "colour", "occasion", "work"] as const).forEach((k) => (filters[k].length ? p.set(k, filters[k].join(",")) : p.delete(k)));
    filters.max ? p.set("max", String(filters.max)) : p.delete("max");
    sort !== "popular" ? p.set("sort", sort) : p.delete("sort");
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, sort]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const results = useMemo(() => {
    const f = filters;
    const out = products.filter(
      (p) =>
        (!f.category.length || f.category.includes(p.category)) &&
        (!f.fabric.length || f.fabric.includes(p.fabric)) &&
        (!f.colour.length || p.colours.some((c) => f.colour.includes(c.name))) &&
        (!f.occasion.length || p.occasion.some((o) => f.occasion.includes(o))) &&
        (!f.work.length || f.work.includes(p.workType)) &&
        (f.max === null || p.price <= f.max)
    );
    const sorters: Record<Sort, (a: Product, b: Product) => number> = {
      popular: (a, b) => b.popularity - a.popularity,
      new: (a, b) => b.addedOn.localeCompare(a.addedOn),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
    };
    return [...out].sort(sorters[sort]);
  }, [products, filters, sort]);

  const toggle = (k: Exclude<keyof Filters, "max">, v: string) =>
    setFilters((f) => ({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] }));
  const clearAll = () => setFilters({ category: [], fabric: [], colour: [], occasion: [], work: [], max: null });
  const activeCount = filters.category.length + filters.fabric.length + filters.colour.length + filters.occasion.length + filters.work.length + (filters.max ? 1 : 0);

  // Only show category filter if the list actually mixes categories.
  const showCategory = new Set(products.map((p) => p.category)).size > 1;
  const sliderMax = Math.ceil(facets.maxPrice / 500) * 500;

  // Plain render helpers (not components) so inputs keep focus between renders.
  const group = (title: string, children: ReactNode) => (
    <fieldset key={title} className="border-b border-gold/30 py-4">
      <legend className="mb-2 text-sm font-semibold uppercase tracking-wide text-maroon">{title}</legend>
      {children}
    </fieldset>
  );
  const checkRow = (k: Exclude<keyof Filters, "max">, v: string, l: string) => (
    <label key={v} className="flex min-h-[40px] cursor-pointer items-center gap-2.5 text-sm">
      <input type="checkbox" checked={filters[k].includes(v)} onChange={() => toggle(k, v)} className="h-5 w-5 rounded accent-maroon" />
      {l}
    </label>
  );

  const panel = (
    <div>
      {showCategory && group("Category", <>{categoryOpts.filter((o) => products.some((p) => p.category === o.v)).map((o) => checkRow("category", o.v, o.l))}</>)}
      {group("Price", <>
        <label htmlFor="price-max" className="flex justify-between text-sm">
          <span>Up to</span>
          <span className="font-semibold">{inr(filters.max ?? sliderMax)}</span>
        </label>
        <input id="price-max" type="range" min={500} max={sliderMax} step={250} value={filters.max ?? sliderMax} onChange={(e) => setFilters((f) => ({ ...f, max: Number(e.target.value) >= sliderMax ? null : Number(e.target.value) }))} className="mt-2 w-full accent-maroon" />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[999, 2999, 4999].filter((m) => m < sliderMax).map((m) => (
            <button key={m} type="button" onClick={() => setFilters((f) => ({ ...f, max: m }))} className={`chip text-xs ${filters.max === m ? "chip-active" : ""}`}>Under {inr(m)}</button>
          ))}
        </div>
      </>)}
      {group("Colour", <>
        <div className="flex flex-wrap gap-2">
          {facets.colours.map((c) => {
            const on = filters.colour.includes(c.name);
            return (
              <button key={c.name} type="button" onClick={() => toggle("colour", c.name)} aria-pressed={on} aria-label={c.name} title={c.name} className={`relative h-9 w-9 rounded-full border-2 border-white shadow-soft ring-1 ${on ? "ring-2 ring-maroon" : "ring-ink/20"}`} style={{ backgroundColor: c.hex }}>
                {on && <Check className="absolute inset-0 m-auto h-4 w-4 text-white mix-blend-difference" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </>)}
      {group("Fabric", <>{facets.fabrics.map((f) => checkRow("fabric", f, f))}</>)}
      {group("Occasion", <>{occasionOpts.map((o) => checkRow("occasion", o.v, o.l))}</>)}
      {group("Work type", <>{workOpts.map((o) => checkRow("work", o.v, o.l))}</>)}
    </div>
  );

  return (
    <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-8">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block" aria-label="Filters">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl"><T k="filters" /></h2>
            {activeCount > 0 && <button type="button" onClick={clearAll} className="text-sm text-peacock hover:underline">Clear all</button>}
          </div>
          {panel}
        </div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="sticky top-16 z-20 -mx-4 mb-4 flex items-center gap-2 border-b border-gold/30 bg-cream/95 px-4 py-2 backdrop-blur md:static md:mx-0 md:border-0 md:bg-transparent md:px-0">
          <button type="button" onClick={() => setDrawer(true)} className="btn-outline min-h-[40px] px-3 lg:hidden">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> <T k="filters" />{activeCount > 0 && ` (${activeCount})`}
          </button>
          <p className="hidden text-sm text-ink-soft md:block" aria-live="polite">{results.length} products</p>
          <label className="ml-auto flex items-center gap-2 text-sm">
            <span className="hidden sm:inline"><T k="sortBy" /></span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input min-h-[40px] w-auto py-1.5 pr-8 text-sm">
              {sortOpts.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
            </select>
          </label>
        </div>
        <p className="mb-3 text-sm text-ink-soft md:hidden" aria-live="polite">{results.length} products</p>

        {results.length ? (
          <ProductGrid products={results} />
        ) : (
          <div className="card p-8 text-center">
            <p className="text-ink-soft">{emptyText}</p>
            {activeCount > 0 && <button type="button" onClick={clearAll} className="btn-primary mt-4">Clear filters</button>}
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[60] bg-ink/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)}>
            <motion.div role="dialog" aria-modal="true" aria-label="Filters" className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-2xl bg-cream" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "tween", duration: 0.25 }} onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between border-b border-gold/40 px-4 py-3">
                <h2 className="font-heading text-xl"><T k="filters" /></h2>
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="flex h-11 w-11 items-center justify-center"><X className="h-6 w-6" /></button>
              </div>
              <div className="flex-1 overflow-y-auto px-4">{panel}</div>
              <div className="flex gap-2 border-t border-gold/40 p-4">
                <button type="button" onClick={clearAll} className="btn-outline flex-1">Clear</button>
                <button type="button" onClick={() => setDrawer(false)} className="btn-primary flex-1">Show {results.length} products</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
