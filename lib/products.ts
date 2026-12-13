// The only door to product data. Every function is async so D1 can replace the array without
// changing any caller. Server only: it imports the image manifest.
import { images, type ResponsiveImage } from "./images.generated";
import { PRODUCT_ROWS } from "./products.data";
import { rankProducts } from "./search";
import type { CategorySlug, Product, ProductSummary, SearchItem } from "./types";

export type { Product, ProductSummary, SearchItem };

export async function getProducts(): Promise<readonly Product[]> {
  return PRODUCT_ROWS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return PRODUCT_ROWS.find((p) => p.slug === slug);
}

export async function getByCategory(category: CategorySlug): Promise<readonly Product[]> {
  return PRODUCT_ROWS.filter((p) => p.category === category);
}

export async function getNewArrivals(): Promise<readonly Product[]> {
  return PRODUCT_ROWS.filter((p) => p.isNewArrival);
}

/** Same category first, then the rest of the catalogue. */
export async function getRelated(product: Product, limit = 4): Promise<readonly Product[]> {
  const others = PRODUCT_ROWS.filter((p) => p.slug !== product.slug);
  return [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ].slice(0, limit);
}

export async function searchProducts(query: string): Promise<readonly Product[]> {
  const ranked = rankProducts(query, PRODUCT_ROWS.map(toSearchItem));
  return ranked.map((hit) => PRODUCT_ROWS.find((p) => p.slug === hit.slug)!);
}

export function toSummary(product: Product): ProductSummary {
  const { slug, name, category, price, mrp, inStock } = product;
  const image = product.images[0];
  const source: ResponsiveImage = images[image.key];
  const srcSet = (list: ResponsiveImage["jpg"]) =>
    (list ?? [])
      .filter((s) => s.w <= 400)
      .map((s) => `${s.src} ${s.w}w`)
      .join(", ");
  return {
    slug,
    name,
    category,
    price,
    mrp,
    inStock,
    thumb: {
      alt: image.alt,
      avif: srcSet(source.avif),
      webp: srcSet(source.webp),
      jpg: srcSet(source.jpg),
      src: source.jpg![0].src,
    },
  };
}

export function toSearchItem(product: Product): SearchItem {
  return { ...toSummary(product), tags: product.tags, description: product.description };
}
