import { notFound } from "next/navigation";
import { Suspense } from "react";
import { collections, getCollection, matchCollection } from "@/data/collections";
import { products } from "@/lib/products";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/data/images";
import { CollectionView } from "@/components/collection/CollectionView";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Bi } from "@/components/ui/T";
import { FeatherDivider } from "@/components/ui/PeacockFeather";

export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCollection((await params).slug);
  if (!c) return {};
  return pageMeta({
    title: `${c.title} in Nangloi, Delhi`,
    description: `${c.description} Shop ${c.title.toLowerCase()} at Kanha Fashion, Nangloi – fair prices, easy exchange, order on WhatsApp.`,
    path: `/collections/${c.slug}`,
    image: img(c.image),
  });
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  const list = products.filter((p) => matchCollection(p, c));

  return (
    <div className="container-kf">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: c.title, path: `/collections/${c.slug}` }])} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: c.title }]} />
      <header className="mb-6 text-center">
        <h1 className="text-3xl md:text-4xl"><Bi en={c.title} hi={c.titleHi} /></h1>
        <p className="mt-1 text-ink-soft">{c.description}</p>
        <FeatherDivider className="mt-3" />
      </header>
      {/* Suspense is required because CollectionView reads search params */}
      <Suspense fallback={<p className="py-10 text-center text-ink-soft">Loading…</p>}>
        <CollectionView products={list} />
      </Suspense>
    </div>
  );
}
