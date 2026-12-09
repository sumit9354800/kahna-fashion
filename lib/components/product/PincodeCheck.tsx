"use client";
/** Delivery pincode checker (UI mock). Replace `estimate()` with a courier API (Shiprocket/Delhivery) later. */
import { Truck } from "lucide-react";
import { useState } from "react";
import { T } from "@/components/ui/T";
import { business } from "@/data/business";

function estimate(pin: string): { ok: boolean; msg: string } {
  if (!/^[1-9]\d{5}$/.test(pin)) return { ok: false, msg: "Please enter a valid 6-digit pincode." };
  if (pin.startsWith("110")) return { ok: true, msg: `Delhi delivery in 1–2 days${business.codAvailable ? " · COD available" : ""} · or pick up from our Nangloi store.` };
  if (/^(12[12]|20[01]|24[5])/.test(pin)) return { ok: true, msg: "NCR delivery in 2–3 days · COD available." };
  return { ok: true, msg: "Delivery in 3–7 working days · COD available on most pincodes." };
}

export function PincodeCheck() {
  const [pin, setPin] = useState("");
  const [res, setRes] = useState<ReturnType<typeof estimate> | null>(null);
  return (
    <div className="rounded-card border border-gold/40 bg-white p-4">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold"><Truck className="h-5 w-5 text-peacock" aria-hidden="true" /> <T k="checkDelivery" /></p>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setRes(estimate(pin)); }}>
        <label htmlFor="pincode" className="sr-only">Pincode</label>
        <input id="pincode" inputMode="numeric" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="Enter pincode" className="input" autoComplete="postal-code" />
        <button type="submit" className="btn-peacock shrink-0">Check</button>
      </form>
      {res && <p role="status" className={`mt-2 text-sm ${res.ok ? "text-peacock" : "text-maroon"}`}>{res.msg}</p>}
    </div>
  );
}
