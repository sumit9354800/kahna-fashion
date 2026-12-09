import { BadgeIndianRupee, MessageCircle, RefreshCw, ShieldCheck } from "lucide-react";
import { whyUs } from "@/data/content";
import { Bi, T } from "@/components/ui/T";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons = { ShieldCheck, BadgeIndianRupee, RefreshCw, MessageCircle };

export function WhyUs() {
  return (
    <section className="container-kf py-12" aria-label="Why choose us">
      <SectionHeading title={<T k="whyChooseUs" />} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {whyUs.map((w, i) => {
          const Icon = icons[w.icon];
          return (
            <li key={w.title}>
              <Reveal delay={i * 0.06} className="card h-full p-4 text-center md:p-6">
                <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-peacock-light text-peacock ring-1 ring-gold/50">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg"><Bi en={w.title} hi={w.titleHi} /></h3>
                <p className="mt-1 text-xs text-ink-soft md:text-sm">{w.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
