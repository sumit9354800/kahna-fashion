import { testimonials } from "@/data/content";
import { Stars } from "@/components/ui/Stars";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section className="bg-maroon py-12 text-cream" aria-label="Customer testimonials">
      <div className="container-kf">
        <div className="[&_h2]:text-cream [&_p]:text-cream/80"><SectionHeading title={<T k="testimonials" />} subtitle="Real words from our customers in West Delhi" /></div>
        <ul className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-4 md:px-0">
          {testimonials.map((t, i) => (
            <li key={t.name} className="w-[82%] shrink-0 snap-start md:w-auto">
              <Reveal delay={i * 0.05} className="flex h-full flex-col rounded-card border border-gold/50 bg-maroon-dark p-5">
                <span className="font-heading text-5xl leading-none text-gold" aria-hidden="true">“</span>
                <blockquote className="flex-1 text-sm italic text-cream/90">{t.text}</blockquote>
                <div className="mt-4 [&_svg]:h-3.5 [&_svg]:w-3.5"><Stars rating={t.rating} /></div>
                <p className="mt-1 text-sm font-semibold text-gold">{t.name}<span className="font-normal text-cream/70"> · {t.area}</span></p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
