"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Lang } from "@/lib/i18n";
import type { Product } from "@/lib/types";

/** Persisted preference: language. */
export const usePrefs = create<{ lang: Lang; setLang: (l: Lang) => void }>()(
  persist((set) => ({ lang: "en", setLang: (lang) => set({ lang }) }), { name: "kf-prefs", skipHydration: true })
);

/** Ephemeral UI state: quick view modal, search overlay, cart toast. */
export const useUI = create<{
  quickView: Product | null;
  openQuickView: (p: Product | null) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}>((set) => ({
  quickView: null,
  openQuickView: (quickView) => set({ quickView }),
  searchOpen: false,
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  toast: null,
  showToast: (toast) => {
    set({ toast });
    setTimeout(() => set({ toast: null }), 2200);
  },
}));
