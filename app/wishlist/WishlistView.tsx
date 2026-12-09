"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { products } from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { T } from "@/components/ui/T";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { business } from "@/data/business";
import { inr } from "@/lib/format";

export function WishlistView() {
  const ids = useWishlist((s) => s.ids);
  const list = products.filter((p) => ids.includes(p.id));
  const share = `Namaste ${business.name} 🙏 I like these – are they available?\n\n${list.map((p, i) => `${i + 1}. ${p.name} – ${inr(p.price)}\n${business.siteUrl}/product/${p.slug}`).join("\n")}`;
  return (
    <>
      <PageHeader title={<T k="wishlist" />} />
      <div className="container-kf py-8">
        {list.length === 0 ? (
          <div className="card mx-auto max-w-md p-8 text-center">
            <Heart className="mx-auto h-12 w-12 text-gold" aria-hidden="true" />
            <p className="mt-3 font-heading text-xl text-maroon"><T k="emptyWishlist" /></p>
            <p className="mt-1 text-sm text-ink-soft">Tap the ♥ on any product to save it here.</p>
            <Link href="/collections/all" className="btn-primary mt-5"><T k="continueShopping" /></Link>
          </div>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-ink-soft">{list.length} saved</p>
              <a href={waLink(share)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon /> Ask about these on WhatsApp</a>
            </div>
            <ProductGrid products={list} />
          </>
        )}
      </div>
    </>
  );
}
