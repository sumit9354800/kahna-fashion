/** ₹1,299 style Indian rupee formatting */
export const inr = (n: number) =>
  "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
