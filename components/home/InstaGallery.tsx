import { business } from "@/data/business";
import { galleryImages } from "@/data/images";
import { SmartImage } from "@/components/ui/SmartImage";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function InstaGallery() {
  return (
    <section className="container-kf py-12" aria-label="Instagram gallery">
      <SectionHeading title="From Our Instagram" subtitle={`Follow ${business.instagramHandle} for daily new stock`} />
      <ul className="grid grid-cols-3 gap-1.5 md:grid-cols-6 md:gap-3">
        {galleryImages.map((k, i) => (
          <li key={k + i}>
            <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden rounded bg-cream-dark" aria-label={`Open ${business.name} on Instagram`}>
              <SmartImage src={k} alt="" fill sizes="(max-width:768px) 33vw, 16vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-maroon/0 text-white opacity-0 transition group-hover:bg-maroon/50 group-hover:opacity-100">
                <InstagramIcon className="h-7 w-7" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
