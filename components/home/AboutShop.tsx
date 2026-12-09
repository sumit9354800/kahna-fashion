import Link from "next/link";
import { business } from "@/data/business";
import { images } from "@/data/images";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { FeatherDivider } from "@/components/ui/PeacockFeather";

export function AboutShop() {
  const stats = [
    { n: business.yearsInBusiness, l: "Years in Nangloi" },
    { n: business.happyCustomers, l: "Happy customers" },
    { n: "500+", l: "Designs in store" }, // [PLACEHOLDER]
  ];
  return (
    <section className="fabric-bg py-12 md:py-16" aria-labelledby="about-heading">
      <div className="container-kf grid items-center gap-8 md:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-card border-4 border-white shadow-lift">
          <SmartImage src={images.saree1} alt="Woman wearing a red silk saree from Kanha Fashion" fallbackLabel="Kanha Fashion, Nangloi" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">About the shop</p>
          <h2 id="about-heading" className="mt-1 text-3xl md:text-4xl">Punjabi Basti&apos;s own saree & suit shop</h2>
          <FeatherDivider className="my-4 !justify-start" />
          <p className="text-ink-soft">
            For {business.yearsInBusiness} years, families from Nangloi, Peeragarhi, Mundka and Paschim Vihar have trusted {business.name} for wedding sarees, festive suits and everyday cotton. We are a family-run shop – we know our fabrics, we tell you honestly what is silk and what is a blend, and we price fairly.
          </p>
          <p className="mt-3 text-ink-soft">Come sit, have chai, and take your time choosing. Or just WhatsApp us – we&apos;ll send photos and videos of anything in the shop.</p>
          <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
            {stats.map((s) => (
              <div key={s.l} className="rounded-card border border-gold/50 bg-white p-3">
                <dt className="order-2 text-xs text-ink-soft">{s.l}</dt>
                <dd className="font-heading text-xl font-bold text-maroon md:text-2xl">{s.n}</dd>
              </div>
            ))}
          </dl>
          <Link href="/about" className="btn-outline mt-6">Our story</Link>
        </Reveal>
      </div>
    </section>
  );
}
