"use client";
/** WhatsApp offers signup – opens a WhatsApp chat asking to be added to the broadcast list. No backend needed. */
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { PeacockFeather } from "@/components/ui/PeacockFeather";
import { waLink } from "@/lib/whatsapp";
import { business } from "@/data/business";

export function OffersSignup() {
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  return (
    <section className="container-kf py-12" aria-labelledby="offers-heading">
      <div className="relative overflow-hidden rounded-card border border-gold bg-peacock p-6 text-white md:p-10">
        <PeacockFeather className="absolute -right-4 -top-6 h-48 w-24 rotate-[25deg] opacity-20" />
        <div className="relative max-w-xl">
          <h2 id="offers-heading" className="text-3xl text-white">Get festive offers on WhatsApp</h2>
          <p className="mt-2 text-white/90">New stock photos, sale alerts and festival discounts – straight to your phone. No spam, unsubscribe anytime.</p>
          <form
            className="mt-5 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim().length < 2) return setErr("Please enter your name.");
              setErr("");
              window.open(waLink(`Namaste ${business.name} 🙏 Please add me to your WhatsApp offers list.\nName: ${name.trim()}`), "_blank", "noopener");
            }}
          >
            <label htmlFor="offer-name" className="sr-only">Your name</label>
            <input id="offer-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="input text-ink" aria-invalid={!!err} aria-describedby={err ? "offer-err" : undefined} />
            <button type="submit" className="btn-gold shrink-0"><WhatsAppIcon /> Join on WhatsApp</button>
          </form>
          {err && <p id="offer-err" className="mt-2 text-sm text-gold-light">{err}</p>}
        </div>
      </div>
    </section>
  );
}
