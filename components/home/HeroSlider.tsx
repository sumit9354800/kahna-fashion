"use client";
/** 3-slide hero with autoplay (pauses on hover/focus), dots, arrows and swipe. */
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { heroSlides } from "@/data/content";
import { SmartImage } from "@/components/ui/SmartImage";
import { usePrefs } from "@/store/ui";

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const hi = usePrefs((s) => s.lang) === "hi";
  const go = useCallback((d: number) => setI((x) => (x + d + heroSlides.length) % heroSlides.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 5500);
    return () => clearInterval(t);
  }, [paused, go]);

  const s = heroSlides[i];
  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative overflow-hidden bg-maroon-dark md:h-[78vh] md:min-h-[520px] md:max-h-[720px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Background: same photo, blurred, so the banner never looks empty around the portrait photo */}
      <AnimatePresence initial={false}>
        <motion.div key={s.id + "-bg"} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} aria-hidden="true">
          <SmartImage src={s.image} alt="" fill sizes="320px" className="scale-110 object-cover opacity-40 blur-2xl" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-dark/60 via-maroon-dark/70 to-maroon-dark md:bg-gradient-to-r md:from-maroon-dark md:via-maroon-dark/80 md:to-maroon-dark/30" aria-hidden="true" />

      <div className="container-kf relative grid h-full md:grid-cols-2 md:items-center md:gap-8">
        {/* Foreground photo: object-contain keeps the WHOLE model visible – face to feet, never cropped */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={s.id}
            className="relative order-1 h-[340px] xs:h-[380px] md:order-2 md:h-full md:py-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => (info.offset.x < -60 ? go(1) : info.offset.x > 60 ? go(-1) : null)}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${heroSlides.length}`}
          >
            <div className="relative h-full w-full">
              <SmartImage src={s.image} alt={s.alt} fallbackLabel={s.title} fill priority={i === 0} sizes="(max-width: 768px) 100vw, 50vw" className="object-contain object-bottom drop-shadow-[0_12px_30px_rgba(0,0,0,0.45)] md:object-center" />
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.div key={s.id + "-text"} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="order-2 max-w-lg pb-14 pt-5 text-cream md:order-1 md:pb-0 md:pt-0">
          <p className="mb-2 inline-block border-b border-gold pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{hi ? s.eyebrowHi : s.eyebrow}</p>
          <h1 className="font-heading text-4xl font-bold text-cream md:text-6xl">{hi ? s.titleHi : s.title}</h1>
          <p className="mt-3 text-base text-cream/90 md:text-lg">{hi ? s.textHi : s.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={s.cta.href} className="btn-gold text-base">{hi ? s.cta.labelHi : s.cta.label}</Link>
            <Link href="/collections/all" className="btn border border-cream/70 text-cream hover:bg-cream hover:text-maroon">{hi ? "सब देखें" : "Shop All"}</Link>
          </div>
        </motion.div>
      </div>

      {/* Controls: arrows (desktop) around the dots, away from the floating Call/WhatsApp buttons */}
      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 md:bottom-5">
        <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="hidden h-10 w-10 items-center justify-center rounded-full bg-cream/20 text-cream backdrop-blur hover:bg-cream/40 md:flex"><ChevronLeft className="h-5 w-5" /></button>
        {heroSlides.map((sl, n) => (
          <button key={sl.id} type="button" onClick={() => setI(n)} aria-label={`Go to slide ${n + 1}: ${sl.title}`} aria-current={n === i} className="flex h-6 w-8 items-center justify-center">
            <span className={`block h-1.5 rounded-full transition-all ${n === i ? "w-7 bg-gold" : "w-3 bg-cream/60"}`} />
          </button>
        ))}
        <button type="button" onClick={() => go(1)} aria-label="Next slide" className="hidden h-10 w-10 items-center justify-center rounded-full bg-cream/20 text-cream backdrop-blur hover:bg-cream/40 md:flex"><ChevronRight className="h-5 w-5" /></button>
      </div>
    </section>
  );
}
