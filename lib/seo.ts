/** SEO helpers: per-page metadata + JSON-LD (LocalBusiness, Product, Breadcrumb, FAQ). */
import type { Metadata } from "next";
import { business, fullAddress } from "@/data/business";
import { img, ogImage } from "@/data/images";
import type { Product } from "./types";

const dayMap: Record<string, string> = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" };

export function pageMeta({ title, description, path = "/", image }: { title: string; description: string; path?: string; image?: string }): Metadata {
  const url = `${business.siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: business.name, locale: "en_IN", type: "website", images: [{ url: image ?? ogImage, width: 1200, height: 1500 }] },
    twitter: { card: "summary_large_image", title, description, images: [image ?? ogImage] },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": `${business.siteUrl}/#store`,
    name: business.name,
    description: `Saree and ladies suit shop in ${business.address.locality}, ${business.address.city}. ${business.taglineEn}.`,
    url: business.siteUrl,
    telephone: business.phone,
    image: ogImage,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: `${business.address.locality}, ${business.address.city}`,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    openingHoursSpecification: business.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => dayMap[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: Object.values(business.social).filter(Boolean),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
    paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
    currenciesAccepted: "INR",
  };
}

export function productJsonLd(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.id,
    description: p.description,
    image: p.images.map(img),
    brand: { "@type": "Brand", name: business.name },
    material: p.fabric,
    color: p.colours.map((c) => c.name).join(", "),
    category: p.type,
    aggregateRating: p.reviews ? { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews } : undefined,
    offers: {
      "@type": "Offer",
      url: `${business.siteUrl}/product/${p.slug}`,
      priceCurrency: "INR",
      price: p.price,
      availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${business.siteUrl}/#store` },
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${business.siteUrl}${it.path}` })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** <JsonLd data={...} /> renders a script tag safely. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
