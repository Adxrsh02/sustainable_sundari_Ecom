import { EmptyState } from "@/components/ui/EmptyState";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { SortableGrid } from "./SortableGrid";

/** First row on phones and desktop: above the fold, so not lazy. */
const EAGER = 4;

export function ProductListing({
  products,
  emptyTitle = "New pieces are on the way",
  emptyText = "We are still curating this collection. Meanwhile, explore what has just arrived.",
}: {
  products: readonly Product[];
  emptyTitle?: string;
  emptyText?: string;
}) {
  return (
    <div className="mx-auto max-w-[1248px] px-4 py-8 lg:px-6 lg:py-12">
      {products.length === 0 ? (
        <EmptyState title={emptyTitle}>{emptyText}</EmptyState>
      ) : (
        <SortableGrid
          items={products.map((product, i) => ({
            id: product.id,
            price: product.price,
            createdAt: product.createdAt,
            card: <ProductCard product={product} eager={i < EAGER} heading="h2" />,
          }))}
        />
      )}
    </div>
  );
}
