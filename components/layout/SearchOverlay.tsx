"use client";
/** Full-screen search with instant results. Opened from header or bottom nav. */
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchProducts } from "@/lib/products";
import { useUI } from "@/store/ui";
import { useT } from "@/components/ui/T";
import { SmartImage } from "@/components/ui/SmartImage";
import { inr } from "@/lib/format";

const popular = ["Banarasi", "Cotton saree", "Phulkari", "Anarkali", "Bridal", "Red", "Under 999"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI();
  const { t } = useT();
  const [q, setQ] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchProducts(q).slice(0, 6), [q]);

  useEffect(() => {
    if (!searchOpen) return;
    setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [searchOpen, setSearchOpen]);

  const go = (term: string) => {
    if (term === "Under 999") router.push("/collections/under-999");
    else router.push(`/search?q=${encodeURIComponent(term)}`);
    setSearchOpen(false);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[60] bg-ink/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t("search")}
            className="bg-cream shadow-lift"
            initial={{ y: -30 }}
            animate={{ y: 0 }}
            exit={{ y: -30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="container-kf py-4">
              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (q.trim()) go(q.trim());
                }}
                className="flex items-center gap-2"
              >
                <label htmlFor="site-search" className="sr-only">{t("search")}</label>
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
                  <input id="site-search" ref={inputRef} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("searchPlaceholder")} className="input pl-10" autoComplete="off" />
                </div>
                <button type="button" onClick={() => setSearchOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-cream-dark" aria-label="Close search">
                  <X className="h-6 w-6" />
                </button>
              </form>
              {!q && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {popular.map((p) => (
                    <button key={p} type="button" className="chip" onClick={() => go(p)}>{p}</button>
                  ))}
                </div>
              )}
              {q && (
                <ul className="mt-3 max-h-[60vh] divide-y divide-gold/30 overflow-y-auto">
                  {results.length === 0 && <li className="py-4 text-sm text-ink-soft">No matches. Try “silk”, “cotton” or a colour.</li>}
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.slug}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-3 py-2.5 hover:bg-cream-dark">
                        <span className="relative h-16 w-12 shrink-0 overflow-hidden rounded bg-cream-dark">
                          <SmartImage src={p.images[0]} alt="" fill sizes="48px" className="object-cover" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-medium">{p.name}</span>
                          <span className="text-sm text-ink-soft">{inr(p.price)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  {results.length > 0 && (
                    <li className="py-3">
                      <button type="button" className="text-sm font-semibold text-peacock hover:underline" onClick={() => go(q)}>See all results for “{q}” →</button>
                    </li>
                  )}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
