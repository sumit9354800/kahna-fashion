import Link from "next/link";
import { business } from "@/data/business";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { SmartImage } from "@/components/ui/SmartImage";
import { WhyUs } from "@/components/home/WhyUs";
import { StoreInfo } from "@/components/home/StoreInfo";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({ title: "About Us – Family Saree Shop in Nangloi", description: `The story of ${business.name}, a family-run saree and ladies suit shop in Punjabi Basti, Nangloi, Delhi.`, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Kanha Fashion" subtitle={business.tagline} />
      <section className="container-kf grid items-center gap-8 py-12 md:grid-cols-2">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-card border-4 border-white shadow-lift">
          <SmartImage src={images.saree2} alt="Woman in a pink and orange saree with gold jewellery" fallbackLabel="Kanha Fashion" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="prose-kf">
          {/* [PLACEHOLDER] Replace with the real family story */}
          <h2 className="!mt-0 text-3xl">A neighbourhood shop, built on trust</h2>
          <p>{business.name} started {business.yearsInBusiness} years ago in Punjabi Basti, Nangloi, with a simple promise: honest fabric at a fair price. What began as a small counter of cotton sarees is today a full store of silk, designer and bridal sarees, Punjabi and salwar suits, dress material and dupattas.</p>
          <p>The name comes from Kanha – Lord Krishna – whose peacock feather you&apos;ll see in our logo. For us it stands for colour, joy and celebration, which is exactly what we want you to feel when you wear something from our shop.</p>
          <p>We still run it as a family. We remember our customers, we know which fabric suits a Delhi summer, and we&apos;ll happily open twenty sarees until you find <em>the one</em>.</p>
          <h2>What we sell</h2>
          <p>{business.sells.join(" · ")}{business.wholesale ? " – for retail customers and wholesale buyers." : "."}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/collections/all" className="btn-primary">Shop the collection</Link>
            {business.wholesale && <Link href="/wholesale" className="btn-outline">Wholesale enquiry</Link>}
          </div>
        </Reveal>
      </section>
      <WhyUs />
      <StoreInfo />
    </>
  );
}
