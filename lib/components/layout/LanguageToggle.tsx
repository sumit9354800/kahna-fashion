"use client";
import { usePrefs } from "@/store/ui";

/** EN | हिंदी switch for key labels. */
export function LanguageToggle() {
  const { lang, setLang } = usePrefs();
  return (
    <div role="group" aria-label="Language" className="inline-flex overflow-hidden rounded-full border border-gold/60 text-xs font-semibold">
      {(["en", "hi"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`min-h-[32px] px-2.5 transition-colors ${lang === l ? "bg-maroon text-white" : "text-maroon hover:bg-cream-dark"}`}
        >
          {l === "en" ? "EN" : "हिंदी"}
        </button>
      ))}
    </div>
  );
}
