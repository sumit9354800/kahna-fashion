/**
 * Editable marketing copy: hero slides, testimonials, FAQs, policies.
 * Business facts (phone, address…) come from business.ts – don't hard-code them here.
 */
import { business } from "./business";
import { heroImages } from "./images";

export const heroSlides = [
  {
    id: "festive",
    eyebrow: "Festive Season 2026",
    eyebrowHi: "त्योहार स्पेशल",
    title: "Festive Sarees",
    titleHi: "त्योहारी साड़ियाँ",
    text: "Banarasi, organza and silk sarees for Diwali, Karva Chauth and every celebration.",
    textHi: "दिवाली, करवा चौथ और हर जश्न के लिए बनारसी, ऑर्गेंज़ा और सिल्क साड़ियाँ।",
    cta: { label: "Shop Festive", labelHi: "त्योहारी कलेक्शन", href: "/collections/festive" },
    image: heroImages.festive,
    alt: "Woman in a festive silk saree with gold jewellery",
  },
  {
    id: "everyday",
    eyebrow: "Comfort Meets Style",
    eyebrowHi: "आराम और स्टाइल",
    title: "Everyday Suits",
    titleHi: "रोज़ के सूट",
    text: "Soft cotton salwar suits and kurta sets from ₹799 – made for Delhi days.",
    textHi: "₹799 से शुरू, मुलायम कॉटन सलवार सूट – दिल्ली के हर दिन के लिए।",
    cta: { label: "Shop Suits", labelHi: "सूट देखें", href: "/collections/suits" },
    image: heroImages.everyday,
    alt: "Woman wearing a traditional Indian salwar suit with dupatta",
  },
  {
    id: "bridal",
    eyebrow: "For Your Big Day",
    eyebrowHi: "आपके खास दिन के लिए",
    title: "Bridal Collection",
    titleHi: "ब्राइडल कलेक्शन",
    text: "Heavy silk sarees and embroidered Anarkalis. Visit the store for a personal trial.",
    textHi: "भारी सिल्क साड़ियाँ और कढ़ाई वाले अनारकली। ट्रायल के लिए दुकान पर आइए।",
    cta: { label: "View Bridal", labelHi: "ब्राइडल देखें", href: "/collections/bridal" },
    image: heroImages.bridal,
    alt: "Bride in a red silk saree with traditional jewellery",
  },
];

/** [PLACEHOLDER] Replace with real customer reviews (with their permission). */
export const testimonials = [
  { name: "Sunita Sharma", area: "Nangloi", rating: 5, text: "Bahut acchi quality aur rate bhi sahi. Meri beti ki shaadi ki saari shopping yahin se hui. Uncle-aunty bahut pyaar se dikhate hain." },
  { name: "Harpreet Kaur", area: "Peeragarhi", rating: 5, text: "Phulkari suit ekdum asli jaisa! WhatsApp pe photo bheji, next day ghar pe delivery mil gayi." },
  { name: "Pooja Verma", area: "Paschim Vihar", rating: 4, text: "Daily wear cotton sarees under ₹1000 – colour bhi nahi jata. Exchange bhi bina jhanjhat ke ho gaya." },
  { name: "Rekha Gupta", area: "Mundka", rating: 5, text: "Karva Chauth ke liye Banarasi li thi, sab ne tareef ki. Packing bhi bahut sundar thi." },
];

export const whyUs = [
  { icon: "ShieldCheck", title: "Genuine Fabric", titleHi: "असली कपड़ा", text: "What we say is what you get – silk is silk, cotton is cotton." },
  { icon: "BadgeIndianRupee", title: "Fair Prices", titleHi: "सही दाम", text: "Local shop prices, no big-mall markup. Clear MRP and discount." },
  { icon: "RefreshCw", title: "Easy Exchange", titleHi: "आसान एक्सचेंज", text: `Exchange within ${business.exchangeDays} days, in-store or via pickup.` },
  { icon: "MessageCircle", title: "WhatsApp Support", titleHi: "व्हाट्सऐप सपोर्ट", text: "Ask for more photos, videos or a live video call before buying." },
] as const;

export const faqs = [
  { q: "How do I order?", a: "Tap “Order on WhatsApp” on any product or in your cart. Your item list is sent to us automatically – we confirm stock, delivery and payment in chat. You can also use online checkout or visit the store." },
  { q: "Do you offer Cash on Delivery?", a: "Yes, Cash on Delivery is available across Delhi NCR and most Indian pincodes. You can also pay by UPI." },
  { q: "How long does delivery take?", a: "Within Delhi (pincodes starting 110) usually 1–2 days. Rest of India 3–7 working days. You can also collect from our Nangloi store." },
  { q: `What is your exchange policy?`, a: `Unused items with tags can be exchanged within ${business.exchangeDays} days. Sale items, altered/stitched pieces and bridal orders made to measure are not exchangeable.` },
  { q: "Does the saree come with a blouse piece?", a: "Yes. Unless mentioned otherwise, sarees are 5.5 m plus an unstitched 0.8 m blouse piece (6.3 m total)." },
  { q: "Do you provide stitching?", a: "We can arrange blouse and suit stitching through our trusted local tailor. Ask us on WhatsApp for current rates and timelines." },
  { q: "Will the colour look the same as the photo?", a: "We try our best, but phone screens vary. Ask us on WhatsApp for a daylight photo or video call before ordering." },
  { q: "Do you sell wholesale?", a: "Yes, we supply boutiques and resellers. Please use the Wholesale Enquiry form or message us on WhatsApp." },
];

export const policies: Record<string, { title: string; updated: string; sections: { h: string; p: string }[] }> = {
  shipping: {
    title: "Shipping Policy",
    updated: "December 2026",
    sections: [
      { h: "Delivery areas", p: "We deliver across India. Delhi NCR orders are usually delivered within 1–2 days; other locations take 3–7 working days." },
      { h: "Charges", p: `Free delivery on orders above ₹${business.freeDeliveryAbove}. Below that, a flat ₹${business.deliveryCharge} is charged.` },
      { h: "Store pickup", p: "Choose store pickup at checkout or tell us on WhatsApp – we will keep your order ready at our Nangloi store." },
      { h: "Tracking", p: "Once shipped, we share the courier tracking link on WhatsApp." },
    ],
  },
  returns: {
    title: "Returns & Exchange",
    updated: "December 2026",
    sections: [
      { h: "Exchange window", p: `Exchange within ${business.exchangeDays} days of delivery. Items must be unused, unwashed, with original tags and packing.` },
      { h: "Not eligible", p: "Stitched/altered items, fall-pico done sarees, sale items and custom bridal orders cannot be exchanged." },
      { h: "Damaged items", p: "If you receive a damaged or wrong item, WhatsApp us an unboxing video within 48 hours and we will replace it free of cost." },
      { h: "Refunds", p: "Where an exchange is not possible, refunds are made to the original payment method (or UPI for COD) within 5–7 working days." },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "December 2026",
    sections: [
      { h: "What we collect", p: "Your name, phone, address and order details – only to deliver your order and offer support." },
      { h: "Your cart & wishlist", p: "Your cart, wishlist and language choice are saved only on your own device (browser storage)." },
      { h: "Sharing", p: "We share your address only with our delivery partner. We never sell your data." },
      { h: "Offers on WhatsApp", p: "You will receive offers only if you opt in. Reply STOP anytime to unsubscribe." },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    updated: "December 2026",
    sections: [
      { h: "Pricing", p: "All prices are in Indian Rupees and include GST unless mentioned. Prices and offers may change without notice." },
      { h: "Product colours", p: "Slight colour variation from photos is possible due to lighting and screens, and is not considered a defect." },
      { h: "Orders", p: "An order is confirmed only after we confirm stock with you on WhatsApp/phone or online payment is successful." },
      { h: "Jurisdiction", p: "Any disputes are subject to Delhi jurisdiction." },
    ],
  },
};
