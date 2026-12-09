"use client";
/**
 * Cart store (Zustand + localStorage). `skipHydration` avoids SSR mismatches –
 * <StoreHydrator /> rehydrates it once on the client.
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/lib/types";
import { img } from "@/data/images";

interface CartState {
  items: CartItem[];
  add: (p: Product, qty?: number, colour?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (p, qty = 1, colour) =>
        set((s) => {
          const key = `${p.id}:${colour ?? ""}`;
          const existing = s.items.find((i) => i.key === key);
          if (existing) {
            return { items: s.items.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 10) } : i)) };
          }
          const item: CartItem = { key, productId: p.id, slug: p.slug, name: p.name, price: p.price, mrp: p.mrp, image: img(p.images[0]), colour, qty };
          return { items: [...s.items, item] };
        }),
      setQty: (key, qty) =>
        set((s) => ({ items: s.items.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(qty, 10)) } : i)) })),
      remove: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
      clear: () => set({ items: [] }),
    }),
    { name: "kf-cart", skipHydration: true }
  )
);

export const cartCount = (items: CartItem[]) => items.reduce((n, i) => n + i.qty, 0);
export const cartSubtotal = (items: CartItem[]) => items.reduce((n, i) => n + i.qty * i.price, 0);
export const cartMrpTotal = (items: CartItem[]) => items.reduce((n, i) => n + i.qty * i.mrp, 0);
