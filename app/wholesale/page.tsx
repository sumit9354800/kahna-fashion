import { notFound } from "next/navigation";
import { business } from "@/data/business";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata = pageMeta({ title: "Wholesale Sarees & Suits Enquiry", description: `Wholesale sarees, suits and dress material from ${business.name}, Nangloi, Delhi for boutiques and resellers.`, path: "/wholesale" });

export default function WholesalePage() {
  // Toggle in data/business.ts → wholesale: false hides this page.
  if (!business.wholesale) notFound();
  return (
    <>
      <PageHeader title="Wholesale Enquiry" subtitle="For boutiques, resellers and bulk buyers across India." />
      <div className="container-kf grid gap-8 py-10 lg:grid-cols-[1fr_2fr]">
        <div className="prose-kf">
          <h2 className="!mt-0">Why buy wholesale from us?</h2>
          <ul className="list-disc space-y-1 pl-5 text-ink-soft">
            <li>Direct sourcing from Surat, Banaras and Ludhiana</li>
            <li>Fresh designs every week, shared on WhatsApp</li>
            <li>Low minimum order quantity {/* [PLACEHOLDER: e.g. 10 pieces per design] */}</li>
            <li>Mixed lots of sarees, suits and dupattas</li>
            <li>Dispatch across India via transport / courier</li>
          </ul>
          <p className="mt-4 text-sm">Fill the form and we&apos;ll WhatsApp you our latest catalogue and wholesale rate list.</p>
        </div>
        <EnquiryForm
          subject="Wholesale enquiry"
          submitLabel="Request catalogue on WhatsApp"
          fields={[
            { name: "name", label: "Your name *", required: true, autoComplete: "name" },
            { name: "business", label: "Shop / business name *", required: true, autoComplete: "organization" },
            { name: "phone", label: "Mobile number *", type: "tel", required: true, autoComplete: "tel" },
            { name: "city", label: "City *", required: true, autoComplete: "address-level2" },
            { name: "gst", label: "GST number (optional)" },
            { name: "interest", label: "Interested in", type: "select", options: ["Sarees", "Ladies suits", "Dress material", "Dupattas", "All of these"] },
            { name: "quantity", label: "Approx. monthly quantity", type: "select", options: ["10–50 pieces", "50–200 pieces", "200+ pieces"] },
            { name: "notes", label: "Requirements", type: "textarea", placeholder: "Price range, fabrics, occasions…" },
          ]}
        />
      </div>
    </>
  );
}
