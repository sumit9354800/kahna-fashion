"use client";
/** Quick View modal: opened from any ProductCard. Focus-trapped-lite, Esc to close. */
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useUI } from "@/store/ui";
import { SmartImage } from "@/components/ui/SmartImage";
import { Price } from "@/components/ui/Price";
import { StockBadge } from "@/components/ui/StockBadge";
import { PurchaseActions } from "./PurchaseActions";

export function QuickView() {
  const { quickView: p, openQuickView } = useUI();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!p) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && openQuickView(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [p, openQuickView]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 md:items-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => openQuickView(null)}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qv-title"
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-cream md:rounded-card"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" onClick={() => openQuickView(null)} className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-soft" aria-label="Close quick view">
              <X className="h-5 w-5" />
            </button>
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[4/5] bg-cream-dark md:aspect-auto md:min-h-[480px]">
                <SmartImage src={p.images[0]} alt={p.name} fallbackLabel={p.name} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover" />
              </div>
              <div className="space-y-3 p-5">
                <p className="text-xs uppercase tracking-wide text-ink-soft">{p.type}</p>
                <h2 id="qv-title" className="pr-10 text-2xl">{p.name}</h2>
                <Price price={p.price} mrp={p.mrp} size="lg" />
                <StockBadge stock={p.stock} />
                <p className="line-clamp-3 text-sm text-ink-soft">{p.description}</p>
                <PurchaseActions product={p} compact />
                <Link href={`/product/${p.slug}`} onClick={() => openQuickView(null)} className="inline-block text-sm font-semibold text-peacock hover:underline">
                  View full details →
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
