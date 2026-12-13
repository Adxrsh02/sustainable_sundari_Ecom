// Server only: turns untrusted {slug, qty} pairs into priced lines from the catalogue.
import { MAX_QTY } from "./pricing";
import { getProductBySlug, toSummary } from "./products";

export type OrderItem = { slug: string; qty: number };

export async function priceItems(items: readonly OrderItem[]) {
  const lines = await Promise.all(
    items.map(async ({ slug, qty }) => {
      if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
      const product = await getProductBySlug(String(slug));
      return product?.inStock ? { product: toSummary(product), qty } : null;
    }),
  );
  const valid = lines.filter((l) => l !== null);
  // All or nothing: never silently drop part of an order.
  return valid.length === items.length && valid.length > 0 ? valid : null;
}
