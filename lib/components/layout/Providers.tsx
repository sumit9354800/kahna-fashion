"use client";
/**
 * Client-side glue:
 *  – rehydrates persisted Zustand stores after first render (no SSR mismatch)
 *  – keeps <html lang> in sync with the EN | हिंदी toggle
 *  – reduced-motion aware animations
 *  – dev-only warning listing unfilled business placeholders
 */
import { MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { usePrefs } from "@/store/ui";
import { unfilledPlaceholders } from "@/data/business";

export function Providers({ children }: { children: ReactNode }) {
  const lang = usePrefs((s) => s.lang);

  useEffect(() => {
    useCart.persist.rehydrate();
    useWishlist.persist.rehydrate();
    usePrefs.persist.rehydrate();
    if (process.env.NODE_ENV === "development") {
      const missing = unfilledPlaceholders();
      if (missing.length) console.warn(`[Kanha Fashion] Fill these in data/business.ts:\n  ${missing.join("\n  ")}`);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en-IN";
  }, [lang]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
