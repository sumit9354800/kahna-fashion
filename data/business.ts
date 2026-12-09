/**
 * ─────────────────────────────────────────────────────────────
 *  KANHA FASHION – BUSINESS INFO (single source of truth)
 * ─────────────────────────────────────────────────────────────
 *  Every page, the footer, WhatsApp links, Google Maps links and the
 *  SEO JSON-LD read from this file. Edit here only.
 *
 *  Anything in [SQUARE BRACKETS] is a PLACEHOLDER that must be replaced
 *  before going live. Search this file for "[" to find them all.
 *  In development, the browser console lists placeholders still unfilled.
 * ─────────────────────────────────────────────────────────────
 */

export const business = {
  name: "Kanha Fashion",
  tagline: "Har Rang Mein Aapki Shaan",
  taglineEn: "Sarees & Suits for Every Occasion",

  /** Live website URL – used for SEO, sitemap and product links in WhatsApp messages. */
  siteUrl: "https://www.kanhafashion.in", // [PLACEHOLDER: your real domain]

  /**
   * Phone / WhatsApp. Use the full number with country code, e.g. "+91 98765 43210".
   * The WhatsApp link strips spaces and symbols automatically.
   */
  phone: "[PHONE]", // [PLACEHOLDER]
  whatsapp: "[PHONE]", // [PLACEHOLDER] usually same as phone
  email: "[EMAIL]", // [PLACEHOLDER] optional – leave "" to hide

  address: {
    // [ADDRESS: Punjabi Basti, near Govt. School, Nangloi, Delhi] – confirm the exact shop number / gali
    street: "Punjabi Basti, near Govt. School",
    locality: "Nangloi",
    city: "Delhi",
    region: "Delhi",
    postalCode: "110041", // [CONFIRM PINCODE]
    country: "IN",
  },

  /** Shown to customers as-is. */
  timings: "[TIMINGS]", // [PLACEHOLDER] e.g. "10:30 AM – 9:00 PM · All days"
  /** Machine-readable hours for Google (JSON-LD). Keep in sync with `timings`. */
  openingHours: [
    // [PLACEHOLDER] adjust to real hours. Days: Mo Tu We Th Fr Sa Su
    { days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], opens: "10:30", closes: "21:00" },
  ],

  /** Optional exact map pin. If empty, the address text is used for the map. */
  geo: { lat: 28.6826, lng: 77.0647 }, // [CONFIRM] approximate Nangloi coordinates
  googleMapsQuery: "", // [PLACEHOLDER] paste your Google Business name here for an exact pin, e.g. "Kanha Fashion Nangloi"

  yearsInBusiness: "[YEARS]", // [PLACEHOLDER] e.g. "15+"
  happyCustomers: "[CUSTOMERS]", // [PLACEHOLDER] e.g. "10,000+"

  /** Selling model. Set wholesale: false to hide the Wholesale Enquiry page & links. */
  retail: true,
  wholesale: true, // [CONFIRM: AND WHOLESALE?]

  /** Store policies used across the site. */
  freeDeliveryAbove: 1499, // [PLACEHOLDER ₹X] free delivery threshold in rupees
  deliveryCharge: 79, // [PLACEHOLDER] charge below the threshold
  exchangeDays: 7, // [PLACEHOLDER] exchange window in days
  codAvailable: true,

  /** Categories sold – shown in About / footer. */
  sells: ["Sarees", "Ladies Suits", "Dress Material", "Dupattas", "Blouses"], // [CONFIRM CATEGORIES]

  social: {
    instagram: "https://instagram.com/", // [PLACEHOLDER]
    facebook: "https://facebook.com/", // [PLACEHOLDER]
    youtube: "", // optional – leave "" to hide
  },
  instagramHandle: "@kanhafashion", // [PLACEHOLDER]
} as const;

/* ───────────── Derived helpers (no need to edit) ───────────── */

export const fullAddress = [
  business.address.street,
  business.address.locality,
  business.address.city,
  business.address.postalCode,
].join(", ");

const mapQuery = encodeURIComponent(business.googleMapsQuery || `${business.name}, ${fullAddress}`);

/** Opens Google Maps (app on phones) with directions-ready pin. */
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
/** Keyless embed URL for the <iframe> map. */
export const mapsEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

/** Digits only, for tel: and wa.me links. Empty while the placeholder is not filled. */
export const phoneDigits = business.phone.replace(/\D/g, "");
export const whatsappDigits = business.whatsapp.replace(/\D/g, "");
export const telLink = phoneDigits ? `tel:+${phoneDigits}` : "tel:";

/** Lists placeholders still to fill – logged in dev by <PlaceholderWarning />. */
export function unfilledPlaceholders(): string[] {
  const out: string[] = [];
  const walk = (obj: unknown, path: string) => {
    if (typeof obj === "string" && /^\[.*\]$/.test(obj)) out.push(`${path} = ${obj}`);
    else if (obj && typeof obj === "object")
      Object.entries(obj).forEach(([k, v]) => walk(v, path ? `${path}.${k}` : k));
  };
  walk(business, "business");
  return out;
}
