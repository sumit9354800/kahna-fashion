/**
 * Payment / order layer – currently a MOCK.
 *
 * To go live with Razorpay (see README → "Adding Razorpay"):
 *  1. Create app/api/orders/route.ts that calls Razorpay Orders API with your
 *     KEY_SECRET (server-side only) and returns { razorpayOrderId, amount }.
 *  2. In `placeOrder`, for method "upi" | "card": POST to /api/orders, then open
 *     Razorpay Checkout (https://checkout.razorpay.com/v1/checkout.js) with
 *     NEXT_PUBLIC_RAZORPAY_KEY_ID and the returned order id.
 *  3. Verify the signature in app/api/orders/verify/route.ts before confirming.
 *  COD orders can keep using the WhatsApp / email notification path.
 */
import type { CartItem } from "./types";

export type PaymentMethod = "upi" | "card" | "cod";

export interface CheckoutDetails {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  pincode: string;
  delivery: "home" | "pickup";
  method: PaymentMethod;
}

export interface OrderPayload {
  items: Pick<CartItem, "productId" | "name" | "colour" | "qty" | "price">[];
  subtotal: number;
  deliveryFee: number;
  total: number; // in rupees; Razorpay wants paise → total * 100
  customer: CheckoutDetails;
}

export interface OrderResult {
  ok: boolean;
  orderId: string;
  status: "paid" | "cod_pending";
  message?: string;
}

/** MOCK: simulates network + payment. Replace internals with Razorpay flow. */
export async function placeOrder(payload: OrderPayload): Promise<OrderResult> {
  await new Promise((r) => setTimeout(r, 1200));
  const orderId = "KF" + Date.now().toString().slice(-8);
  return { ok: true, orderId, status: payload.customer.method === "cod" ? "cod_pending" : "paid" };
}
