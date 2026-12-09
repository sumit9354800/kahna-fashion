import type { MetadataRoute } from "next";
import { business } from "@/data/business";
import { collections } from "@/data/collections";
import { policies } from "@/data/content";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${business.siteUrl}${p}`;
  const staticPages = ["/", "/about", "/contact", "/guide", "/faq", "/categories", ...(business.wholesale ? ["/wholesale"] : [])];
  return [
    ...staticPages.map((p) => ({ url: u(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.6 })),
    ...collections.map((c) => ({ url: u(`/collections/${c.slug}`), changeFrequency: "daily" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: u(`/product/${p.slug}`), lastModified: p.addedOn, priority: 0.7 })),
    ...Object.keys(policies).map((k) => ({ url: u(`/policies/${k}`), priority: 0.3 })),
  ];
}
