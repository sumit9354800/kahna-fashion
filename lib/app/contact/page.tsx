import { Clock, MapPin, Phone } from "lucide-react";
import { business, fullAddress, mapsLink, telLink } from "@/data/business";
import { pageMeta } from "@/lib/seo";
import { generalEnquiry } from "@/lib/whatsapp";
import { PageHeader } from "@/components/ui/PageHeader";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { StoreInfo } from "@/components/home/StoreInfo";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const metadata = pageMeta({ title: "Contact & Directions", description: `Call, WhatsApp or visit ${business.name} at ${fullAddress}.`, path: "/contact" });

export default function ContactPage() {
  const cards = [
    { Icon: Phone, t: "Call us", v: business.phone, href: telLink, cta: "Call now" },
    { Icon: WhatsAppIcon, t: "WhatsApp", v: "Photos, videos & orders", href: generalEnquiry(), cta: "Chat now", ext: true },
    { Icon: MapPin, t: "Visit", v: fullAddress, href: mapsLink, cta: "Get directions", ext: true },
    { Icon: Clock, t: "Timings", v: business.timings },
  ];
  return (
    <>
      <PageHeader title="Contact Us" subtitle="We'd love to help you find the perfect saree or suit." />
      <div className="container-kf py-10">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ Icon, t, v, href, cta, ext }) => (
            <li key={t} className="card flex flex-col p-5">
              <Icon className="h-7 w-7 text-peacock" aria-hidden="true" />
              <h2 className="mt-2 text-lg">{t}</h2>
              <p className="flex-1 text-sm text-ink-soft">{v}</p>
              {href && <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-3 text-sm font-semibold text-peacock hover:underline">{cta} →</a>}
            </li>
          ))}
        </ul>
        <section className="mx-auto mt-10 max-w-3xl" aria-labelledby="contact-form">
          <h2 id="contact-form" className="mb-4 text-center text-2xl">Send us a message</h2>
          <EnquiryForm
            subject="Website enquiry"
            fields={[
              { name: "name", label: "Your name *", required: true, autoComplete: "name" },
              { name: "phone", label: "Mobile number *", type: "tel", required: true, autoComplete: "tel" },
              { name: "topic", label: "Topic", type: "select", options: ["Product enquiry", "Order status", "Exchange", "Stitching", "Other"] },
              { name: "email", label: "Email", type: "email", autoComplete: "email" },
              { name: "message", label: "Message *", type: "textarea", required: true, placeholder: "e.g. Do you have the maroon Banarasi in green?" },
            ]}
          />
        </section>
      </div>
      <StoreInfo heading={false} />
    </>
  );
}
