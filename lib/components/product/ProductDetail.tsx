/** Product page main block: gallery + info + purchase actions + accordion. */
import { RefreshCw, ShieldCheck, Truck } from "lucide-react";
import type { Product } from "@/lib/types";
import { business } from "@/data/business";
import { ProductGallery } from "./ProductGallery";
import { PurchaseActions } from "./PurchaseActions";
import { PincodeCheck } from "./PincodeCheck";
import { Price } from "@/components/ui/Price";
import { StockBadge } from "@/components/ui/StockBadge";
import { Stars } from "@/components/ui/Stars";
import { AccordionItem } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";

export function ProductDetail({ product: p }: { product: Product }) {
  const length = p.details.find((d) => /length|set includes|size/i.test(d.label));
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
      <ProductGallery images={p.images} name={p.name} />

      <Reveal className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">{p.type}</p>
          <h1 className="mt-1 text-2xl md:text-4xl">{p.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Stars rating={p.rating} reviews={p.reviews} />
            <StockBadge stock={p.stock} />
          </div>
        </div>
        <div>
          <Price price={p.price} mrp={p.mrp} size="lg" />
          <p className="mt-0.5 text-xs text-ink-soft">Inclusive of all taxes · Code {p.id}</p>
        </div>

        <dl className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-card bg-white p-3 ring-1 ring-gold/30"><dt className="text-xs text-ink-soft">Fabric</dt><dd className="font-medium">{p.fabric}</dd></div>
          <div className="rounded-card bg-white p-3 ring-1 ring-gold/30"><dt className="text-xs text-ink-soft">Work</dt><dd className="font-medium capitalize">{p.workType}</dd></div>
          {length && <div className="col-span-2 rounded-card bg-white p-3 ring-1 ring-gold/30"><dt className="text-xs text-ink-soft">{length.label}</dt><dd className="font-medium">{length.value}</dd></div>}
        </dl>

        <PurchaseActions product={p} />
        <PincodeCheck />

        <ul className="grid grid-cols-3 gap-2 text-center text-[11px] text-ink-soft md:text-xs">
          <li className="flex flex-col items-center gap-1"><ShieldCheck className="h-6 w-6 text-peacock" aria-hidden="true" />Genuine fabric</li>
          <li className="flex flex-col items-center gap-1"><RefreshCw className="h-6 w-6 text-peacock" aria-hidden="true" />{business.exchangeDays}-day exchange</li>
          <li className="flex flex-col items-center gap-1"><Truck className="h-6 w-6 text-peacock" aria-hidden="true" />COD available</li>
        </ul>

        <div className="border-t border-gold/40">
          <AccordionItem title="Product details" defaultOpen>
            <p className="mb-3">{p.description}</p>
            <dl className="divide-y divide-gold/20">
              {p.details.map((d) => (
                <div key={d.label} className="grid grid-cols-[120px_1fr] gap-2 py-2">
                  <dt className="font-medium text-ink">{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[120px_1fr] gap-2 py-2"><dt className="font-medium text-ink">Occasion</dt><dd className="capitalize">{p.occasion.join(", ")}</dd></div>
            </dl>
          </AccordionItem>
          <AccordionItem title="Care instructions"><p>{p.care}</p></AccordionItem>
          <AccordionItem title="Shipping & returns">
            <ul className="list-disc space-y-1 pl-5">
              <li>Free delivery on orders above ₹{business.freeDeliveryAbove}; otherwise ₹{business.deliveryCharge}.</li>
              <li>Delhi: 1–2 days. Rest of India: 3–7 working days. Store pickup available.</li>
              <li>Exchange within {business.exchangeDays} days if unused with tags. Fall-pico / stitched items not exchangeable.</li>
              <li>Colours may vary slightly due to screen settings – ask us for a daylight video on WhatsApp.</li>
            </ul>
          </AccordionItem>
        </div>
      </Reveal>
    </div>
  );
}
