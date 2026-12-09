/**
 * WhatsApp ordering helpers. Builds wa.me links with a pre-filled message
 * listing items, quantity, price and product links.
 */
import { business, whatsappDigits } from "@/data/business";
import type { CartItem, Product } from "./types";
import { inr } from "./format";

export function waLink(message: string): string {
  const text = encodeURIComponent(message);
  // If the number placeholder isn't filled yet, wa.me/?text lets the user pick a chat.
  return whatsappDigits ? `https://wa.me/${whatsappDigits}?text=${text}` : `https://wa.me/?text=${text}`;
}

const productUrl = (slug: string) => `${business.siteUrl}/product/${slug}`;

export function productOrderMessage(p: Product, qty = 1, colour?: string): string {
  return [
    `Namaste ${business.name} 🙏`,
    `I want to order:`,
    ``,
    `🛍️ *${p.name}*`,
    colour ? `Colour: ${colour}` : null,
    `Qty: ${qty} × ${inr(p.price)} = *${inr(p.price * qty)}*`,
    `Code: ${p.id}`,
    productUrl(p.slug),
    ``,
    `Please confirm availability & delivery. Thank you!`,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function cartOrderMessage(items: CartItem[], subtotal: number, delivery: number): string {
  const lines = items.map(
    (i, n) =>
      `${n + 1}. *${i.name}*${i.colour ? ` (${i.colour})` : ""}\n   Qty ${i.qty} × ${inr(i.price)} = ${inr(i.qty * i.price)}\n   ${productUrl(i.slug)}`
  );
  return [
    `Namaste ${business.name} 🙏`,
    `I want to order these items:`,
    ``,
    ...lines,
    ``,
    `Subtotal: ${inr(subtotal)}`,
    `Delivery: ${delivery === 0 ? "FREE" : inr(delivery)}`,
    `*Total: ${inr(subtotal + delivery)}*`,
    ``,
    `My name:`,
    `Delivery address / pincode:`,
  ].join("\n");
}

export const generalEnquiry = () => waLink(`Namaste ${business.name} 🙏 I have a question about your sarees/suits.`);

export const deliveryFor = (subtotal: number) =>
  subtotal === 0 || subtotal >= business.freeDeliveryAbove ? 0 : business.deliveryCharge;
