import { HeroSlider } from "@/components/home/HeroSlider";
import { CollectionTiles } from "@/components/home/CollectionTiles";
import { AboutShop } from "@/components/home/AboutShop";
import { WhyUs } from "@/components/home/WhyUs";
import { Testimonials } from "@/components/home/Testimonials";
import { StoreInfo } from "@/components/home/StoreInfo";
import { InstaGallery } from "@/components/home/InstaGallery";
import { OffersSignup } from "@/components/home/OffersSignup";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import { budgetSlugs, homeCategorySlugs, occasionSlugs } from "@/data/collections";
import { bestsellers, newArrivals } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      <section className="container-kf py-10 md:py-14" aria-label="Shop by category">
        <SectionHeading title={<T k="shopByCategory" />} subtitle="Sarees, suits & dupattas for every taste" />
        <CollectionTiles slugs={homeCategorySlugs} />
      </section>

      <section className="container-kf py-8" aria-label="New arrivals">
        <SectionHeading title={<T k="newArrivals" />} subtitle="Fresh stock, just in" href="/collections/new-arrivals" linkLabel={<T k="viewAll" />} />
        <ProductCarousel products={newArrivals()} label="New arrivals" />
      </section>

      <section className="container-kf py-8" aria-label="Shop by occasion">
        <SectionHeading title={<T k="shopByOccasion" />} />
        <CollectionTiles slugs={occasionSlugs} variant="tall" />
      </section>

      <section className="container-kf py-8" aria-label="Bestsellers">
        <SectionHeading title={<T k="bestsellers" />} subtitle="What our Nangloi customers love most" href="/collections/bestsellers" linkLabel={<T k="viewAll" />} />
        <ProductCarousel products={bestsellers()} label="Bestsellers" />
      </section>

      <section className="container-kf py-8" aria-label="Shop by budget">
        <SectionHeading title={<T k="shopByBudget" />} />
        <CollectionTiles slugs={budgetSlugs} variant="budget" />
      </section>

      <AboutShop />
      <WhyUs />
      <Testimonials />
      <StoreInfo />
      <InstaGallery />
      <OffersSignup />
    </>
  );
}
