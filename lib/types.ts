/** Shared types. products.json must match `Product`. */
export type Category = "saree" | "suit" | "dupatta";
export type Occasion = "wedding" | "festive" | "office" | "daily";
export type WorkType = "zari" | "embroidery" | "print";

export interface Colour {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** Display sub-type, e.g. "Banarasi Silk Saree" */
  type: string;
  /** Collection style tags: silk, cotton, georgette, designer, party-wear, bridal, salwar-suits, punjabi-suits, dupattas, dress-material */
  styles: string[];
  fabric: string;
  colours: Colour[];
  occasion: Occasion[];
  workType: WorkType;
  price: number;
  mrp: number;
  discount: number;
  description: string;
  details: { label: string; value: string }[];
  care: string;
  /** Image KEYS from data/images.ts (or direct URLs / /public paths) */
  images: string[];
  tags: string[];
  isNew: boolean;
  isBestseller: boolean;
  inStock: boolean;
  stock: number;
  rating: number;
  reviews: number;
  popularity: number;
  /** ISO date – used for "Newest" sorting */
  addedOn: string;
}

export interface CartItem {
  /** productId + colour, so the same saree in two colours = two lines */
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  mrp: number;
  image: string;
  colour?: string;
  qty: number;
}
