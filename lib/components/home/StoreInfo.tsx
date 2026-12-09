import { Clock, MapPin, Phone } from "lucide-react";
import { business, fullAddress, mapsEmbed, mapsLink, telLink } from "@/data/business";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";

/** Google Maps embed + store details. The iframe is lazy-loaded so it never slows the page. */
export function StoreInfo({ heading = true }: { heading?: boolean }) {
  return (
    <section className="container-kf py-12" aria-label="Store location">
      {heading && <SectionHeading title={<T k="findUs" />} subtitle="Come see the fabrics in person – trials welcome" />}
      <div className="grid overflow-hidden rounded-card border border-gold/50 bg-white shadow-soft md:grid-cols-5">
        <div className="relative min-h-[280px] md:col-span-3">
          <iframe title={`Map to ${business.name}, ${fullAddress}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
        </div>
        <div className="space-y-4 p-6 md:col-span-2">
          <h3 className="text-2xl">{business.name}</h3>
          <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-peacock" aria-hidden="true" /><span><span className="sr-only"><T k="address" />: </span>{fullAddress}</span></p>
          <p className="flex gap-3"><Clock className="mt-1 h-5 w-5 shrink-0 text-peacock" aria-hidden="true" /><span><span className="font-semibold"><T k="timings" />:</span> {business.timings}</span></p>
          <p className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0 text-peacock" aria-hidden="true" /><a href={telLink} className="hover:underline">{business.phone}</a></p>
          <div className="grid gap-2 pt-2 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn-primary"><MapPin className="h-4 w-4" aria-hidden="true" /> <T k="visitStore" /></a>
            <a href={telLink} className="btn-outline"><Phone className="h-4 w-4" aria-hidden="true" /> <T k="callNow" /></a>
            <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp sm:col-span-2 md:col-span-1 lg:col-span-2"><WhatsAppIcon /> WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
