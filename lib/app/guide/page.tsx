import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { AccordionItem } from "@/components/ui/Accordion";

export const metadata = pageMeta({ title: "Size & Fabric Guide", description: "Suit size chart, saree length guide and fabric care tips from Kanha Fashion, Nangloi.", path: "/guide" });

const sizes = [
  ["S", 34, 28, 36, 14],
  ["M", 36, 30, 38, 14.5],
  ["L", 38, 32, 40, 15],
  ["XL", 40, 34, 42, 15.5],
  ["XXL", 42, 36, 44, 16],
  ["3XL", 44, 38, 46, 16.5],
];
const fabrics = [
  { f: "Banarasi silk", feel: "Rich, heavy, lustrous with zari", best: "Weddings, festivals", care: "Dry clean only" },
  { f: "Cotton / mulmul", feel: "Soft, breathable, matte", best: "Daily wear, summer, office", care: "Cold hand wash, dry in shade" },
  { f: "Georgette / chiffon", feel: "Light, flowy, slightly grainy", best: "Parties, office, all-day wear", care: "Gentle hand wash or dry clean" },
  { f: "Organza", feel: "Sheer, crisp, glossy", best: "Engagements, day functions", care: "Dry clean" },
  { f: "Chanderi", feel: "Light silk-cotton with sheen", best: "Office, pooja, family events", care: "Dry clean / gentle wash" },
  { f: "Velvet", feel: "Plush, warm, rich", best: "Winter weddings", care: "Dry clean; steam, don't press" },
];

export default function GuidePage() {
  return (
    <>
      <PageHeader title="Size & Fabric Guide" subtitle="Not sure? WhatsApp us your measurements and we'll suggest the right size." />
      <div className="container-kf space-y-12 py-10">
        <section aria-labelledby="suit-size">
          <h2 id="suit-size" className="mb-2 text-2xl">Ready-made suit size chart (inches)</h2>
          <p className="mb-4 text-sm text-ink-soft">Measure over light clothing. If between sizes, choose the larger one – we can arrange alterations.</p>
          <div className="overflow-x-auto rounded-card border border-gold/40 bg-white">
            <table className="w-full min-w-[480px] text-sm">
              <caption className="sr-only">Suit sizes in inches</caption>
              <thead className="bg-maroon text-cream">
                <tr>{["Size", "Bust", "Waist", "Hip", "Shoulder"].map((h) => <th key={h} scope="col" className="px-4 py-3 text-left font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody>
                {sizes.map((r) => (
                  <tr key={r[0]} className="border-t border-gold/20 odd:bg-cream/50">
                    {r.map((c, i) => (i === 0 ? <th key={i} scope="row" className="px-4 py-2.5 text-left font-semibold">{c}</th> : <td key={i} className="px-4 py-2.5">{c}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="saree-len" className="grid gap-6 md:grid-cols-2">
          <div>
            <h2 id="saree-len" className="mb-2 text-2xl">Saree length</h2>
            <ul className="list-disc space-y-1 pl-5 text-ink-soft">
              <li><strong className="text-ink">Standard:</strong> 5.5 m saree + 0.8 m blouse piece = 6.3 m</li>
              <li>Blouse piece is attached at the end – cut along the marked line.</li>
              <li>Fall & pico can be done at the store – ask for current rates.</li>
            </ul>
          </div>
          <div>
            <h2 className="mb-2 text-2xl">Unstitched dress material</h2>
            <ul className="list-disc space-y-1 pl-5 text-ink-soft">
              <li><strong className="text-ink">Top:</strong> 2.5 m (enough for up to 44&quot; bust, 44&quot; length)</li>
              <li><strong className="text-ink">Bottom:</strong> 2.5 m (salwar, palazzo or churidar)</li>
              <li><strong className="text-ink">Dupatta:</strong> 2.25 m</li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="fabric-guide">
          <h2 id="fabric-guide" className="mb-4 text-2xl">Fabric guide</h2>
          <div className="border-t border-gold/40">
            {fabrics.map((f) => (
              <AccordionItem key={f.f} title={f.f}>
                <dl className="grid gap-1 sm:grid-cols-3">
                  <div><dt className="font-semibold text-ink">Feel</dt><dd>{f.feel}</dd></div>
                  <div><dt className="font-semibold text-ink">Best for</dt><dd>{f.best}</dd></div>
                  <div><dt className="font-semibold text-ink">Care</dt><dd>{f.care}</dd></div>
                </dl>
              </AccordionItem>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
