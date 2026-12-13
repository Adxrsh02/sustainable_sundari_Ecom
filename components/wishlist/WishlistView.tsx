"use client";

import Link from "next/link";
import { useCatalogSync } from "@/components/cart/useCatalogSync";
import { TrashIcon } from "@/components/icons";
import { PriceTag } from "@/components/product/PriceTag";
import { Thumb } from "@/components/product/Thumb";
import { outlineButton } from "@/components/ui/buttonClass";
import { EmptyState } from "@/components/ui/EmptyState";
import { moveToCart, toggleWishlist, useHydrated, useWishlist } from "@/lib/store";
import { setOverlay } from "@/lib/ui";

export function WishlistView() {
  const products = useWishlist();
  const hydrated = useHydrated();
  useCatalogSync();

  if (!hydrated) return <p className="py-12 text-center font-body text-body-md">Loading…</p>;
  if (products.length === 0) {
    return (
      <EmptyState title="Your wishlist is empty">
        Tap the heart on any piece to save it for later.
      </EmptyState>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
      {products.map((product) => (
        <li key={product.slug} className="flex flex-col">
          <div className="relative">
            <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden="true">
              <Thumb
                thumb={product.thumb}
                sizes="(min-width: 1024px) 250px, 46vw"
                alt=""
                className="block aspect-[4/5] overflow-hidden rounded-lg border border-blush-pink"
              />
            </Link>
            <button
              type="button"
              aria-label={`Remove ${product.name} from wishlist`}
              onClick={() => toggleWishlist(product)}
              className="absolute top-2 right-2 inline-flex size-11 items-center justify-center rounded-full bg-ivory-white/90 text-primary-magenta shadow-xs"
            >
              <TrashIcon size={20} />
            </button>
          </div>
          <h2 className="mt-2 line-clamp-2 font-headline text-body-lg text-ink-black">
            <Link
              href={`/products/${product.slug}`}
              className="flex min-h-12 items-center hover:text-primary-magenta"
            >
              {product.name}
            </Link>
          </h2>
          <PriceTag price={product.price} mrp={product.mrp} />
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => {
              moveToCart(product);
              setOverlay("cart");
            }}
            className={`${outlineButton} mt-3 w-full`}
          >
            Move to Cart<span className="sr-only">: {product.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
