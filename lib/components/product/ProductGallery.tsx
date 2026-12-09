"use client";
/**
 * Product gallery: main image with hover-zoom (desktop) and tap-to-open
 * full-screen viewer (mobile), swipeable thumbnails.
 */
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { SmartImage } from "@/components/ui/SmartImage";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [full, setFull] = useState(false);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  const step = (d: number) => setActive((a) => (a + d + images.length) % images.length);

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      {/* Thumbnails */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto md:w-20 md:flex-col" role="tablist" aria-label="Product images">
        {images.map((src, i) => (
          <button
            key={i}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-label={`Image ${i + 1} of ${images.length}`}
            onClick={() => setActive(i)}
            className={`relative aspect-[3/4] w-16 shrink-0 overflow-hidden rounded border-2 md:w-full ${active === i ? "border-maroon" : "border-transparent opacity-70 hover:opacity-100"}`}
          >
            <SmartImage src={src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div
        className="relative aspect-[3/4] flex-1 cursor-zoom-in overflow-hidden rounded-card border border-gold/40 bg-cream-dark"
        onMouseMove={onMove}
        onMouseLeave={() => setZoom(null)}
        onClick={() => setFull(true)}
      >
        <SmartImage
          src={images[active]}
          alt={`${name} – view ${active + 1}`}
          fallbackLabel={name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-200"
          style={zoom ? { transform: "scale(2)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        />
        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium shadow-soft">
          <ZoomIn className="h-4 w-4" aria-hidden="true" /> Tap to zoom
        </span>
        {images.length > 1 && (
          <>
            <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-soft md:hidden"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-soft md:hidden"><ChevronRight className="h-5 w-5" /></button>
          </>
        )}
      </div>

      {/* Full-screen viewer */}
      <AnimatePresence>
        {full && (
          <motion.div role="dialog" aria-modal="true" aria-label={`${name} images`} className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" onClick={() => setFull(false)} aria-label="Close" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"><X className="h-6 w-6" /></button>
            <div className="relative h-[85vh] w-full max-w-3xl overflow-auto">
              <SmartImage src={images[active]} alt={`${name} – full view ${active + 1}`} fallbackLabel={name} fill sizes="100vw" className="object-contain" />
            </div>
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white"><ChevronLeft className="h-6 w-6" /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white"><ChevronRight className="h-6 w-6" /></button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
