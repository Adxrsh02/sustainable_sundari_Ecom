// Types only, so client components can import them without pulling in data or the image manifest.
import type { ImageKey } from "./images.generated";

export type CategorySlug = "necklaces" | "earrings" | "bracelets" | "rings";

export type ProductImage = {
  /** Key in the image manifest today; an R2 object key later. */
  key: ImageKey;
  alt: string;
};

export type ProductDetail = { label: string; value: string };

/** Mirrors the future D1 `products` table (db/schema.sql). */
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  /** Whole rupees. Converted to paise only at the payment boundary. */
  price: number;
  mrp: number;
  shortDescription: string;
  /** Paragraphs separated by a blank line. */
  description: string;
  details: ProductDetail[];
  perfectFor: string[];
  /** Extra search keywords. */
  tags: string[];
  images: ProductImage[];
  isNewArrival: boolean;
  isBestSeller: boolean;
  inStock: boolean;
  /** ISO 8601. */
  createdAt: string;
};

/** Ready-made srcsets (200w + 400w) for small images rendered on the client. */
export type Thumb = { alt: string; avif: string; webp: string; jpg: string; src: string };

/** The slim, serialisable view of a product that client code (cart, wishlist, search) works with. */
export type ProductSummary = {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  mrp: number;
  inStock: boolean;
  thumb: Thumb;
};

export type SearchItem = ProductSummary & { tags: string[]; description: string };

export type SortKey = "featured" | "price-asc" | "price-desc" | "newest";
