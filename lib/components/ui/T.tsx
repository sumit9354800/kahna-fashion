"use client";
/** Translated label. <T k="addToCart" /> → "Add to Cart" | "कार्ट में डालें" */
import { dict, type DictKey } from "@/lib/i18n";
import { usePrefs } from "@/store/ui";

export function useT() {
  const lang = usePrefs((s) => s.lang);
  return { lang, t: (k: DictKey) => dict[k][lang] };
}

export function T({ k }: { k: DictKey }) {
  const { t } = useT();
  return <>{t(k)}</>;
}

/** Inline bilingual text for one-off strings: <Bi en="Festive" hi="त्योहार" /> */
export function Bi({ en, hi }: { en: string; hi: string }) {
  const lang = usePrefs((s) => s.lang);
  return <>{lang === "hi" ? hi : en}</>;
}
