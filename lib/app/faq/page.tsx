import { faqs } from "@/data/content";
import { faqJsonLd, pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { AccordionItem } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { generalEnquiry } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const metadata = pageMeta({ title: "FAQ – Orders, Delivery & Exchange", description: "Answers about WhatsApp ordering, COD, delivery time, exchange and stitching at Kanha Fashion.", path: "/faq" });

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader title="Frequently Asked Questions" />
      <div className="container-kf max-w-3xl py-10">
        <div className="border-t border-gold/40">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} title={f.q} defaultOpen={i === 0}><p>{f.a}</p></AccordionItem>
          ))}
        </div>
        <div className="card mt-8 p-6 text-center">
          <p className="font-heading text-xl text-maroon">Still have a question?</p>
          <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-3"><WhatsAppIcon /> Ask on WhatsApp</a>
        </div>
      </div>
    </>
  );
}
