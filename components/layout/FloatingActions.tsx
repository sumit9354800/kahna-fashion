"use client";
/** Floating WhatsApp + Call buttons (sit above the mobile bottom nav). */
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { telLink } from "@/data/business";
import { generalEnquiry } from "@/lib/whatsapp";

export function FloatingActions() {
  return (
    <div className="fixed bottom-[76px] right-3 z-30 flex flex-col gap-3 md:bottom-6 md:right-6">
      <a href={telLink} aria-label="Call the shop" className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-white shadow-lift ring-2 ring-gold/70 transition-transform hover:scale-105">
        <Phone className="h-5 w-5" />
      </a>
      <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lift transition-transform hover:scale-105">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
