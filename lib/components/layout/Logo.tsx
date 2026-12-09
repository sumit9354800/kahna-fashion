import Link from "next/link";
import { PeacockFeather } from "@/components/ui/PeacockFeather";
import { business } from "@/data/business";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-1.5" aria-label={`${business.name} – home`}>
      <PeacockFeather className="h-9 w-[18px] -rotate-12" />
      <span className="leading-none">
        <span className={`block font-heading text-xl font-bold tracking-wide md:text-2xl ${light ? "text-cream" : "text-maroon"}`}>Kanha</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.3em] ${light ? "text-gold" : "text-gold-dark"}`}>Fashion</span>
      </span>
    </Link>
  );
}
