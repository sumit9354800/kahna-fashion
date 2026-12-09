"use client";
import { business } from "@/data/business";
import { inr } from "@/lib/format";
import { T } from "@/components/ui/T";

export function TopStrip() {
  return (
    <div className="bg-maroon text-cream">
      <p className="container-kf no-scrollbar flex items-center justify-start gap-3 overflow-x-auto whitespace-nowrap py-1.5 text-xs md:justify-center md:text-[13px]">
        <span><T k="freeDelivery" /> {inr(business.freeDeliveryAbove)}</span>
        <span className="text-gold" aria-hidden="true">|</span>
        <span><T k="easyExchange" /></span>
        {business.codAvailable && (
          <>
            <span className="text-gold" aria-hidden="true">|</span>
            <span><T k="cod" /></span>
          </>
        )}
      </p>
    </div>
  );
}
