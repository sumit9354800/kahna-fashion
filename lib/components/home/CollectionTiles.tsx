/** Image tiles linking to collections – used for Category, Occasion and Budget sections. */
import Link from "next/link";
import { getCollection } from "@/data/collections";
import { SmartImage } from "@/components/ui/SmartImage";
import { Bi } from "@/components/ui/T";
import { Reveal } from "@/components/ui/Reveal";

export function CollectionTiles({ slugs, variant = "square" }: { slugs: string[]; variant?: "square" | "tall" | "budget" }) {
  const list = slugs.map(getCollection).filter((c): c is NonNullable<typeof c> => !!c);

  if (variant === "budget") {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {list.map((c) => (
          <Link key={c.slug} href={`/collections/${c.slug}`} className="group flex min-h-[88px] items-center justify-between rounded-card border border-gold bg-white px-5 py-4 shadow-soft transition hover:bg-maroon hover:text-white">
            <span>
              <span className="block text-xs uppercase tracking-wider text-ink-soft group-hover:text-gold-light"><Bi en="Shop" hi="खरीदें" /></span>
              <span className="font-heading text-2xl font-semibold text-maroon group-hover:text-white"><Bi en={c.title} hi={c.titleHi} /></span>
            </span>
            <span className="text-2xl text-gold" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    );
  }

  const grid = variant === "tall" ? "grid-cols-2 md:grid-cols-4" : "grid-cols-3 md:grid-cols-5 lg:grid-cols-9";
  const aspect = variant === "tall" ? "aspect-[3/4]" : "aspect-square";
  return (
    <ul className={`grid gap-3 md:gap-4 ${grid}`}>
      {list.map((c, i) => (
        <li key={c.slug}>
          <Reveal delay={i * 0.04}>
            <Link href={`/collections/${c.slug}`} className="group block text-center">
              <span className={`relative block overflow-hidden ${variant === "tall" ? "rounded-card" : "rounded-full"} ${aspect} border-2 border-gold/60 bg-cream-dark shadow-soft`}>
                <SmartImage src={c.image} alt={c.title} fallbackLabel={c.title} fill sizes={variant === "tall" ? "(max-width:768px) 50vw, 25vw" : "(max-width:768px) 33vw, 12vw"} className="object-cover transition-transform duration-500 group-hover:scale-105" />
                {variant === "tall" && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-dark/90 to-transparent p-3 pt-10 text-left">
                    <span className="font-heading text-xl font-semibold text-cream"><Bi en={c.title.replace(" Collection", "")} hi={c.titleHi} /></span>
                  </span>
                )}
              </span>
              {variant === "square" && <span className="mt-2 block text-xs font-medium text-ink group-hover:text-maroon md:text-sm"><Bi en={c.title} hi={c.titleHi} /></span>}
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
