"use client";
/** Colour picker, quantity, Order on WhatsApp, Add to Cart, Call / Visit. Used on product page & Quick View. */
import { Minus, Plus, ShoppingBag, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { productOrderMessage, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { T, useT } from "@/components/ui/T";
import { mapsLink, telLink } from "@/data/business";
import { WishlistButton } from "./WishlistButton";

export function PurchaseActions({ product: p, compact = false }: { product: Product; compact?: boolean }) {
  const [colour, setColour] = useState(p.colours[0]?.name);
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const showToast = useUI((s) => s.showToast);
  const { t } = useT();

  return (
    <div className="space-y-4">
      {p.colours.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">
            <T k="colour" />: <span className="font-normal text-ink-soft">{colour}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {p.colours.map((c) => (
              <label key={c.name} className="cursor-pointer">
                <input type="radio" name={`colour-${p.id}`} value={c.name} checked={colour === c.name} onChange={() => setColour(c.name)} className="peer sr-only" />
                <span
                  className="block h-10 w-10 rounded-full border-2 border-white shadow-soft ring-1 ring-ink/20 peer-checked:ring-2 peer-checked:ring-maroon peer-focus-visible:ring-4 peer-focus-visible:ring-peacock"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold" id={`qty-${p.id}`}><T k="quantity" /></span>
        <div className="flex items-center rounded-card border border-ink/20 bg-white" role="group" aria-labelledby={`qty-${p.id}`}>
          <button type="button" className="flex h-11 w-11 items-center justify-center disabled:opacity-40" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
          <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
          <button type="button" className="flex h-11 w-11 items-center justify-center disabled:opacity-40" onClick={() => setQty((q) => Math.min(10, q + 1, Math.max(1, p.stock)))} disabled={qty >= Math.min(10, p.stock)} aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <a href={waLink(productOrderMessage(p, qty, colour))} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base sm:col-span-2">
          <WhatsAppIcon /> <T k="orderOnWhatsApp" />
        </a>
        <div className="flex gap-2 sm:col-span-2">
          <button
            type="button"
            disabled={!p.inStock}
            className="btn-primary flex-1"
            onClick={() => {
              add(p, qty, colour);
              showToast(`${t("added")} ${p.name}`);
            }}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" /> {p.inStock ? t("addToCart") : t("outOfStock")}
          </button>
          <WishlistButton id={p.id} name={p.name} className="h-[44px] w-[44px] border border-maroon/30" />
        </div>
        {!compact && (
          <>
            <a href={telLink} className="btn-outline"><Phone className="h-4 w-4" aria-hidden="true" /> <T k="callNow" /></a>
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn-outline"><MapPin className="h-4 w-4" aria-hidden="true" /> <T k="visitStore" /></a>
          </>
        )}
      </div>
      {!p.inStock && <p className="text-sm text-ink-soft">Out of stock online – message us on WhatsApp, we may have it at the store or can restock it.</p>}
    </div>
  );
}
