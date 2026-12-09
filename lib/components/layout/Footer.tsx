import Link from "next/link";
import { Clock, MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { business, fullAddress, mapsLink, telLink } from "@/data/business";
import { FacebookIcon, InstagramIcon, YoutubeIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { generalEnquiry } from "@/lib/whatsapp";

const shop = [
  { href: "/collections/sarees", label: "Sarees" },
  { href: "/collections/suits", label: "Ladies Suits" },
  { href: "/collections/dupattas", label: "Dupattas" },
  { href: "/collections/bridal", label: "Bridal" },
  { href: "/collections/new-arrivals", label: "New Arrivals" },
  { href: "/collections/under-999", label: "Under ₹999" },
];
const help = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  ...(business.wholesale ? [{ href: "/wholesale", label: "Wholesale Enquiry" }] : []),
  { href: "/guide", label: "Size & Fabric Guide" },
  { href: "/faq", label: "FAQ" },
];
const policyLinks = [
  { href: "/policies/shipping", label: "Shipping" },
  { href: "/policies/returns", label: "Returns & Exchange" },
  { href: "/policies/privacy", label: "Privacy" },
  { href: "/policies/terms", label: "Terms" },
];

export function Footer() {
  const socials = [
    { href: business.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: business.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: business.social.youtube, label: "YouTube", Icon: YoutubeIcon },
  ].filter((s) => s.href);

  return (
    <footer className="mt-12 bg-maroon-dark pb-24 text-cream/90 md:pb-8">
      <div className="h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-dark" />
      <div className="container-kf grid gap-8 py-10 md:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm">{business.tagline} — {business.taglineEn}.</p>
          <div className="mt-4 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 hover:bg-gold hover:text-ink">
                <Icon />
              </a>
            ))}
            <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 hover:bg-gold hover:text-ink">
              <WhatsAppIcon />
            </a>
          </div>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-lg text-gold">Shop</h2>
          <ul className="space-y-1.5 text-sm">{shop.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-gold">{l.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-lg text-gold">Help</h2>
          <ul className="space-y-1.5 text-sm">{help.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-gold">{l.label}</Link></li>)}</ul>
          <h2 className="mb-2 mt-5 font-heading text-lg text-gold">Policies</h2>
          <ul className="space-y-1.5 text-sm">{policyLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-gold">{l.label}</Link></li>)}</ul>
        </div>
        <address className="not-italic">
          <h2 className="mb-3 font-heading text-lg text-gold">Visit Us</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{fullAddress}<span className="block text-gold underline">Get directions</span></a></li>
            <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{business.timings}</li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><a href={telLink} className="hover:text-gold">{business.phone}</a></li>
            {business.email && <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><a href={`mailto:${business.email}`} className="hover:text-gold">{business.email}</a></li>}
          </ul>
        </address>
      </div>
      <div className="container-kf border-t border-cream/15 pt-5 text-center text-xs text-cream/70">
        © {new Date().getFullYear()} {business.name}, Nangloi, Delhi. All rights reserved.
      </div>
    </footer>
  );
}
