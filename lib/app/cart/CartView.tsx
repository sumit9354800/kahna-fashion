"use client";
/** Cart: quantity edit, remove, totals, Order on WhatsApp or go to checkout. */
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart, cartSubtotal, cartMrpTotal } from "@/store/cart";
import { cartOrderMessage, deliveryFor, waLink } from "@/lib/whatsapp";
import { inr } from "@/lib/format";
import { business } from "@/data/business";
import { SmartImage } from "@/components/ui/SmartImage";
import { PageHeader } from "@/components/ui/PageHeader";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { T } from "@/components/ui/T";

export function CartView() {
  const { items, setQty, remove } = useCart();
  const subtotal = cartSubtotal(items);
  const savings = cartMrpTotal(items) - subtotal;
  const delivery = deliveryFor(subtotal);
  const toFree = business.freeDeliveryAbove - subtotal;

  return (
    <>
      <PageHeader title={<T k="cart" />} />
      <div className="container-kf py-8">
        {items.length === 0 ? (
          <div className="card mx-auto max-w-md p-8 text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-gold" aria-hidden="true" />
            <p className="mt-3 font-heading text-xl text-maroon"><T k="emptyCart" /></p>
            <Link href="/collections/all" className="btn-primary mt-5"><T k="continueShopping" /></Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <ul className="space-y-3" aria-label="Cart items">
              {items.map((i) => (
                <li key={i.key} className="card flex gap-3 p-3">
                  <Link href={`/product/${i.slug}`} className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded bg-cream-dark md:w-24">
                    <SmartImage src={i.image} alt={i.name} fill sizes="96px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <Link href={`/product/${i.slug}`} className="text-sm font-medium hover:text-maroon md:text-base">{i.name}</Link>
                    {i.colour && <p className="text-xs text-ink-soft">Colour: {i.colour}</p>}
                    <p className="mt-1 text-sm"><span className="font-semibold">{inr(i.price)}</span> {i.mrp > i.price && <span className="text-xs text-ink-soft line-through">{inr(i.mrp)}</span>}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-card border border-ink/20" role="group" aria-label={`Quantity for ${i.name}`}>
                        <button type="button" onClick={() => setQty(i.key, i.qty - 1)} disabled={i.qty <= 1} className="flex h-10 w-10 items-center justify-center disabled:opacity-40" aria-label="Decrease"><Minus className="h-4 w-4" /></button>
                        <span className="w-7 text-center text-sm font-semibold">{i.qty}</span>
                        <button type="button" onClick={() => setQty(i.key, i.qty + 1)} disabled={i.qty >= 10} className="flex h-10 w-10 items-center justify-center disabled:opacity-40" aria-label="Increase"><Plus className="h-4 w-4" /></button>
                      </div>
                      <button type="button" onClick={() => remove(i.key)} className="flex h-10 items-center gap-1 px-2 text-sm text-maroon hover:underline" aria-label={`Remove ${i.name}`}>
                        <Trash2 className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="card h-fit space-y-3 p-5 lg:sticky lg:top-24" aria-label="Order summary">
              <h2 className="text-xl">Order Summary</h2>
              {toFree > 0 && (
                <p className="rounded bg-peacock-light p-2.5 text-sm text-peacock">Add {inr(toFree)} more for <strong>FREE delivery</strong></p>
              )}
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between"><dt><T k="subtotal" /></dt><dd>{inr(subtotal)}</dd></div>
                {savings > 0 && <div className="flex justify-between text-peacock"><dt>You save</dt><dd>−{inr(savings)}</dd></div>}
                <div className="flex justify-between"><dt>Delivery</dt><dd>{delivery ? inr(delivery) : "FREE"}</dd></div>
                <div className="flex justify-between border-t border-gold/40 pt-2 text-base font-semibold"><dt>Total</dt><dd>{inr(subtotal + delivery)}</dd></div>
              </dl>
              <a href={waLink(cartOrderMessage(items, subtotal, delivery))} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full text-base">
                <WhatsAppIcon /> <T k="orderOnWhatsApp" />
              </a>
              <Link href="/checkout" className="btn-primary w-full"><T k="checkout" /> (UPI / Card / COD)</Link>
              <p className="text-center text-xs text-ink-soft">Most customers order on WhatsApp – we confirm stock & delivery in minutes.</p>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
