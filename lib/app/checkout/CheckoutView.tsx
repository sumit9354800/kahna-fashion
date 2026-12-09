"use client";
/** Mock checkout: address + payment method (UPI / Card / COD) → confirmation screen. See lib/payments.ts for Razorpay. */
import Link from "next/link";
import { CheckCircle2, CreditCard, Smartphone, Wallet, Store, Truck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useCart, cartSubtotal } from "@/store/cart";
import { deliveryFor, waLink } from "@/lib/whatsapp";
import { placeOrder, type CheckoutDetails, type OrderResult, type PaymentMethod } from "@/lib/payments";
import { inr } from "@/lib/format";
import { business, fullAddress } from "@/data/business";
import { PageHeader } from "@/components/ui/PageHeader";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const methods: { v: PaymentMethod; l: string; d: string; Icon: typeof Wallet }[] = [
  { v: "upi", l: "UPI", d: "GPay, PhonePe, Paytm, BHIM", Icon: Smartphone },
  { v: "card", l: "Debit / Credit Card", d: "Visa, Mastercard, RuPay", Icon: CreditCard },
  { v: "cod", l: "Cash on Delivery", d: "Pay when it arrives", Icon: Wallet },
];

type Errors = Partial<Record<keyof CheckoutDetails, string>>;

export function CheckoutView() {
  const { items, clear } = useCart();
  const [form, setForm] = useState<CheckoutDetails>({ name: "", phone: "", email: "", address: "", city: "Delhi", pincode: "", delivery: "home", method: "upi" });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<(OrderResult & { total: number; name: string }) | null>(null);

  const subtotal = cartSubtotal(items);
  const deliveryFee = form.delivery === "pickup" ? 0 : deliveryFor(subtotal);
  const total = subtotal + deliveryFee;
  const set = <K extends keyof CheckoutDetails>(k: K, v: CheckoutDetails[K]) => setForm((f) => ({ ...f, [k]: v }));

  const validate = (): Errors => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10))) e.phone = "Enter a valid 10-digit mobile number.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email or leave it blank.";
    if (form.delivery === "home") {
      if (form.address.trim().length < 8) e.address = "Please enter house no., street and area.";
      if (!form.city.trim()) e.city = "Enter your city.";
      if (!/^[1-9]\d{5}$/.test(form.pincode)) e.pincode = "Enter a valid 6-digit pincode.";
    }
    return e;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`co-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    const res = await placeOrder({
      items: items.map(({ productId, name, colour, qty, price }) => ({ productId, name, colour, qty, price })),
      subtotal,
      deliveryFee,
      total,
      customer: form,
    });
    setBusy(false);
    if (res.ok) {
      setDone({ ...res, total, name: form.name });
      clear();
      window.scrollTo({ top: 0 });
    }
  };

  /* ───── Confirmation ───── */
  if (done) {
    const msg = `Namaste ${business.name} 🙏 I just placed order *${done.orderId}* on the website (${inr(done.total)}, ${done.status === "cod_pending" ? "Cash on Delivery" : "Paid online"}). Name: ${done.name}`;
    return (
      <div className="container-kf py-12">
        <div className="card mx-auto max-w-lg p-8 text-center">
          <CheckCircle2 className="mx-auto h-16 w-16 text-peacock" aria-hidden="true" />
          <h1 className="mt-4 text-3xl">Order placed!</h1>
          <p className="mt-2 text-ink-soft">Thank you, {done.name}. Your order ID is</p>
          <p className="mt-1 font-heading text-2xl font-bold tracking-wider text-maroon">{done.orderId}</p>
          <p className="mt-3 text-sm text-ink-soft">
            {done.status === "cod_pending" ? `Please keep ${inr(done.total)} ready at delivery.` : `Payment of ${inr(done.total)} received.`} We will call/WhatsApp you shortly to confirm delivery.
          </p>
          <div className="mt-6 grid gap-2">
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon /> Share order on WhatsApp</a>
            <Link href="/" className="btn-outline">Back to home</Link>
          </div>
          <p className="mt-4 text-xs text-ink-soft">(Demo checkout – no real payment was taken.)</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-kf py-16 text-center">
        <p className="text-ink-soft">Your cart is empty.</p>
        <Link href="/collections/all" className="btn-primary mt-4">Shop now</Link>
      </div>
    );
  }

  const field = (k: keyof CheckoutDetails, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`co-${k}`} className="label">{label}</label>
      <input id={`co-${k}`} value={String(form[k] ?? "")} onChange={(e) => set(k, e.target.value as never)} className="input" aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `co-${k}-err` : undefined} {...props} />
      {errors[k] && <p id={`co-${k}-err`} className="mt-1 text-sm text-maroon">{errors[k]}</p>}
    </div>
  );

  /* ───── Form ───── */
  return (
    <>
      <PageHeader title="Checkout" />
      <form onSubmit={submit} noValidate className="container-kf grid gap-6 py-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="card space-y-4 p-5" aria-labelledby="co-contact">
            <h2 id="co-contact" className="text-xl">1. Contact</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {field("name", "Full name *", { autoComplete: "name" })}
              {field("phone", "Mobile number *", { type: "tel", inputMode: "numeric", autoComplete: "tel", placeholder: "10-digit mobile" })}
              <div className="sm:col-span-2">{field("email", "Email (optional)", { type: "email", autoComplete: "email" })}</div>
            </div>
          </section>

          <section className="card space-y-4 p-5" aria-labelledby="co-delivery">
            <h2 id="co-delivery" className="text-xl">2. Delivery</h2>
            <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Delivery option">
              {([["home", "Home delivery", Truck], ["pickup", "Pick up from store", Store]] as const).map(([v, l, Icon]) => (
                <label key={v} className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-card border p-3 ${form.delivery === v ? "border-maroon bg-maroon/5" : "border-ink/15 bg-white"}`}>
                  <input type="radio" name="delivery" value={v} checked={form.delivery === v} onChange={() => set("delivery", v)} className="h-5 w-5 accent-maroon" />
                  <Icon className="h-5 w-5 text-peacock" aria-hidden="true" /> <span className="text-sm font-medium">{l}</span>
                </label>
              ))}
            </div>
            {form.delivery === "home" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">{field("address", "House no., street, area *", { autoComplete: "street-address" })}</div>
                {field("city", "City *", { autoComplete: "address-level2" })}
                {field("pincode", "Pincode *", { inputMode: "numeric", maxLength: 6, autoComplete: "postal-code" })}
              </div>
            ) : (
              <p className="rounded bg-peacock-light p-3 text-sm text-peacock">Pick up from: {fullAddress}. Timings: {business.timings}</p>
            )}
          </section>

          <section className="card space-y-3 p-5" aria-labelledby="co-pay">
            <h2 id="co-pay" className="text-xl">3. Payment</h2>
            <div className="grid gap-2" role="radiogroup" aria-labelledby="co-pay">
              {methods.filter((m) => m.v !== "cod" || business.codAvailable).map(({ v, l, d, Icon }) => (
                <label key={v} className={`flex min-h-[60px] cursor-pointer items-center gap-3 rounded-card border p-3 ${form.method === v ? "border-maroon bg-maroon/5" : "border-ink/15 bg-white"}`}>
                  <input type="radio" name="method" value={v} checked={form.method === v} onChange={() => set("method", v)} className="h-5 w-5 accent-maroon" />
                  <Icon className="h-6 w-6 text-peacock" aria-hidden="true" />
                  <span><span className="block text-sm font-semibold">{l}</span><span className="text-xs text-ink-soft">{d}</span></span>
                </label>
              ))}
            </div>
            <p className="text-xs text-ink-soft">Secure payments via Razorpay (coming soon). This is a demo – no money will be charged.</p>
          </section>
        </div>

        <aside className="card h-fit space-y-3 p-5 lg:sticky lg:top-24" aria-label="Order summary">
          <h2 className="text-xl">Your Order</h2>
          <ul className="divide-y divide-gold/30 text-sm">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-3 py-2">
                <span>{i.name}{i.colour && <span className="text-ink-soft"> · {i.colour}</span>} <span className="text-ink-soft">× {i.qty}</span></span>
                <span className="shrink-0 font-medium">{inr(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-1.5 border-t border-gold/40 pt-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{inr(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{deliveryFee ? inr(deliveryFee) : "FREE"}</dd></div>
            <div className="flex justify-between text-base font-semibold"><dt>Total</dt><dd>{inr(total)}</dd></div>
          </dl>
          <button type="submit" disabled={busy} className="btn-primary w-full text-base">
            {busy ? "Placing order…" : form.method === "cod" ? `Place Order (${inr(total)})` : `Pay ${inr(total)}`}
          </button>
        </aside>
      </form>
    </>
  );
}
