import { inr } from "@/lib/format";

/** Price with strike-through MRP and % off. */
export function Price({ price, mrp, size = "md" }: { price: number; mrp: number; size?: "sm" | "md" | "lg" }) {
  const off = mrp > price ? Math.round((1 - price / mrp) * 100) : 0;
  const big = size === "lg" ? "text-2xl md:text-3xl" : size === "md" ? "text-base" : "text-sm";
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`${big} font-semibold text-ink`}>{inr(price)}</span>
      {off > 0 && (
        <>
          <span className="text-xs text-ink-soft line-through md:text-sm">
            <span className="sr-only">MRP </span>
            {inr(mrp)}
          </span>
          <span className="text-xs font-semibold text-peacock md:text-sm">{off}% off</span>
        </>
      )}
    </div>
  );
}
