import type { Category, Occasion, Product } from "@/lib/types";
import type { ImageKey } from "./images";

/**
 * Collections = saved filters. Each one gets its own SEO-friendly page at
 * /collections/[slug]. Add a new object here to create a new collection.
 */
export interface CollectionDef {
  slug: string;
  title: string;
  titleHi: string;
  description: string;
  image: ImageKey;
  match: {
    category?: Category;
    style?: string;
    occasion?: Occasion;
    minPrice?: number;
    maxPrice?: number;
    isNew?: boolean;
    isBestseller?: boolean;
  };
}

export const collections: CollectionDef[] = [
  { slug: "all", title: "All Products", titleHi: "सभी प्रोडक्ट", description: "Our complete range of sarees, ladies suits and dupattas.", image: "saree1", match: {} },
  { slug: "sarees", title: "Sarees", titleHi: "साड़ियाँ", description: "Silk, cotton, georgette, designer and bridal sarees.", image: "saree2", match: { category: "saree" } },
  { slug: "suits", title: "Ladies Suits", titleHi: "लेडीज़ सूट", description: "Salwar suits, Punjabi suits, Anarkalis and dress material.", image: "suit1", match: { category: "suit" } },
  // Shop-by-category grid
  { slug: "silk-sarees", title: "Silk Sarees", titleHi: "सिल्क साड़ी", description: "Banarasi, Kanjivaram-style, Paithani and Chanderi silks.", image: "saree6", match: { category: "saree", style: "silk" } },
  { slug: "cotton", title: "Cotton", titleHi: "कॉटन", description: "Breathable cotton sarees and suits for every day.", image: "saree7", match: { style: "cotton" } },
  { slug: "georgette", title: "Georgette", titleHi: "जॉर्जेट", description: "Light, flowy georgette and chiffon.", image: "saree4", match: { style: "georgette" } },
  { slug: "designer", title: "Designer", titleHi: "डिज़ाइनर", description: "Statement pieces with embroidery, sequins and zari.", image: "saree9", match: { style: "designer" } },
  { slug: "party-wear", title: "Party Wear", titleHi: "पार्टी वियर", description: "Sangeet, reception and kitty-party ready.", image: "saree6", match: { style: "party-wear" } },
  { slug: "bridal", title: "Bridal", titleHi: "ब्राइडल", description: "Our bridal sarees and suits for the big day.", image: "bridal1", match: { style: "bridal" } },
  { slug: "salwar-suits", title: "Salwar Suits", titleHi: "सलवार सूट", description: "Salwar suits, palazzo sets and dress material.", image: "suit4", match: { style: "salwar-suits" } },
  { slug: "punjabi-suits", title: "Punjabi Suits", titleHi: "पंजाबी सूट", description: "Patiala, phulkari and festive Punjabi suits.", image: "suit2", match: { style: "punjabi-suits" } },
  { slug: "dupattas", title: "Dupattas", titleHi: "दुपट्टे", description: "Phulkari, banarasi and bandhani dupattas.", image: "dupatta1", match: { category: "dupatta" } },
  { slug: "dress-material", title: "Unstitched Dress Material", titleHi: "अनसिला सूट", description: "Stitch it your way.", image: "suit3", match: { style: "dress-material" } },
  // Occasions
  { slug: "wedding", title: "Wedding Collection", titleHi: "शादी", description: "Sarees and suits for shaadi, roka and reception.", image: "bridal3", match: { occasion: "wedding" } },
  { slug: "festive", title: "Festive Collection", titleHi: "त्योहार", description: "Diwali, Karva Chauth, Teej and Eid picks.", image: "saree2", match: { occasion: "festive" } },
  { slug: "office", title: "Office Wear", titleHi: "ऑफिस", description: "Smart, easy-care sarees and suits for work.", image: "suit3", match: { occasion: "office" } },
  { slug: "daily", title: "Daily Wear", titleHi: "रोज़ाना", description: "Comfortable everyday cotton and prints.", image: "saree7", match: { occasion: "daily" } },
  // Budget
  { slug: "under-999", title: "Under ₹999", titleHi: "₹999 से कम", description: "Great style, small budget.", image: "saree5", match: { maxPrice: 999 } },
  { slug: "1000-2999", title: "₹1,000 – ₹2,999", titleHi: "₹1,000 – ₹2,999", description: "Our most-loved price range.", image: "suit5", match: { minPrice: 1000, maxPrice: 2999 } },
  { slug: "3000-plus", title: "₹3,000 & Above", titleHi: "₹3,000+", description: "Premium silks, designer and bridal.", image: "bridal4", match: { minPrice: 3000 } },
  // Merchandising
  { slug: "new-arrivals", title: "New Arrivals", titleHi: "नया स्टॉक", description: "Fresh stock, just in.", image: "saree3", match: { isNew: true } },
  { slug: "bestsellers", title: "Bestsellers", titleHi: "सबसे ज़्यादा बिकने वाले", description: "What Nangloi loves most.", image: "saree1", match: { isBestseller: true } },
];

export const homeCategorySlugs = ["silk-sarees", "cotton", "georgette", "designer", "party-wear", "bridal", "salwar-suits", "punjabi-suits", "dupattas"];
export const occasionSlugs = ["wedding", "festive", "office", "daily"];
export const budgetSlugs = ["under-999", "1000-2999", "3000-plus"];

export function matchCollection(p: Product, c: CollectionDef): boolean {
  const m = c.match;
  if (m.category && p.category !== m.category) return false;
  if (m.style && !p.styles.includes(m.style)) return false;
  if (m.occasion && !p.occasion.includes(m.occasion)) return false;
  if (m.minPrice !== undefined && p.price < m.minPrice) return false;
  if (m.maxPrice !== undefined && p.price > m.maxPrice) return false;
  if (m.isNew && !p.isNew) return false;
  if (m.isBestseller && !p.isBestseller) return false;
  return true;
}

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
