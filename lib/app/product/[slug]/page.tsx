import { notFound } from "next/navigation";
import { getProduct, products, relatedProducts } from "@/lib/products";
import { breadcrumbJsonLd, pageMeta, productJsonLd } from "@/lib/seo";
import { img } from "@/data/images";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { T } from "@/components/ui/T";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.name} – ₹${p.price}`,
    description: `${p.description.slice(0, 140)} Buy at Kanha Fashion, Nangloi, Delhi or order on WhatsApp.`,
    path: `/product/${p.slug}`,
    image: img(p.images[0]),
  });
}

const catLink = { saree: ["Sarees", "/collections/sarees"], suit: ["Suits", "/collections/suits"], dupatta: ["Dupattas", "/collections/dupattas"] } as const;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const [catName, catHref] = catLink[p.category];

  return (
    <div className="container-kf">
      <JsonLd data={productJsonLd(p)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: catName, path: catHref }, { name: p.name, path: `/product/${p.slug}` }])} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: catName, href: catHref }, { label: p.name }]} />
      <ProductDetail product={p} />
      <section className="py-12" aria-label="Related products">
        <SectionHeading title={<T k="relatedProducts" />} />
        <ProductCarousel products={relatedProducts(p)} label="Related products" />
      </section>
    </div>
  );
}
