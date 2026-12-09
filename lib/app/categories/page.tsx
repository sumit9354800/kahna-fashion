import { CollectionTiles } from "@/components/home/CollectionTiles";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { budgetSlugs, homeCategorySlugs, occasionSlugs } from "@/data/collections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "All Categories", description: "Browse sarees, suits and dupattas by fabric, occasion and budget at Kanha Fashion, Nangloi.", path: "/categories" });

export default function CategoriesPage() {
  return (
    <>
      <PageHeader title="All Categories" />
      <div className="container-kf space-y-12 py-10">
        <section aria-label="Main collections">
          <CollectionTiles slugs={["sarees", "suits", "dupattas", "dress-material"]} variant="tall" />
        </section>
        <section aria-label="By style and fabric">
          <SectionHeading title="By Style & Fabric" />
          <CollectionTiles slugs={homeCategorySlugs} />
        </section>
        <section aria-label="By occasion">
          <SectionHeading title="By Occasion" />
          <CollectionTiles slugs={occasionSlugs} variant="tall" />
        </section>
        <section aria-label="By budget">
          <SectionHeading title="By Budget" />
          <CollectionTiles slugs={budgetSlugs} variant="budget" />
        </section>
      </div>
    </>
  );
}
