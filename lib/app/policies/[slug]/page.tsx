import Link from "next/link";
import { notFound } from "next/navigation";
import { policies } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";

export const generateStaticParams = () => Object.keys(policies).map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = policies[slug];
  return p ? pageMeta({ title: p.title, description: `${p.title} for Kanha Fashion, Nangloi, Delhi.`, path: `/policies/${slug}` }) : {};
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = policies[slug];
  if (!p) notFound();
  return (
    <>
      <PageHeader title={p.title} subtitle={`Last updated: ${p.updated}`} />
      <div className="container-kf grid max-w-5xl gap-8 py-10 md:grid-cols-[200px_1fr]">
        <nav aria-label="Policies" className="text-sm">
          <ul className="flex flex-wrap gap-2 md:flex-col">
            {Object.entries(policies).map(([k, v]) => (
              <li key={k}><Link href={`/policies/${k}`} aria-current={k === slug ? "page" : undefined} className={`chip ${k === slug ? "chip-active" : ""}`}>{v.title}</Link></li>
            ))}
          </ul>
        </nav>
        <article className="prose-kf">
          {p.sections.map((s) => (
            <section key={s.h}><h2>{s.h}</h2><p>{s.p}</p></section>
          ))}
        </article>
      </div>
    </>
  );
}
