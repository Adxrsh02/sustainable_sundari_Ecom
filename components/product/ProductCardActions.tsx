"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, FavoriteFilledIcon, FavoriteIcon } from "@/components/icons";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/store";
import type { ProductSummary } from "@/lib/types";
import { setOverlay } from "@/lib/ui";

/** Heart + "Add to Cart" for a product card. Positioned against the card's 4:5 image. */
export function ProductCardActions({ product }: { product: ProductSummary }) {
  const saved = useWishlist().some((p) => p.slug === product.slug);
  const [added, setAdded] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const add = () => {
    addToCart(product);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1500);
    setOverlay("cart");
  };

  return (
    <>
      <button
        type="button"
        aria-pressed={saved}
        aria-label={`Wishlist: ${product.name}`}
        onClick={() => toggleWishlist(product)}
        className="absolute top-2 right-2 z-10 inline-flex size-11 items-center justify-center rounded-full bg-ivory-white/90 text-primary-magenta shadow-xs transition-transform duration-200 hover:scale-105"
      >
        {saved ? <FavoriteFilledIcon size={22} /> : <FavoriteIcon size={22} />}
      </button>

      {/* Touch: a normal full-width button. Hover devices >=1024px: slides up over the image. */}
      <div className="mt-auto pt-3 can-hover:pointer-events-none can-hover:absolute can-hover:inset-x-0 can-hover:top-0 can-hover:flex can-hover:aspect-[4/5] can-hover:items-end can-hover:overflow-hidden can-hover:p-3">
        <button
          type="button"
          onClick={add}
          disabled={!product.inStock}
          className="relative z-10 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-primary-magenta bg-ivory-white px-3 font-body text-label-lg text-primary-magenta transition duration-300 ease-silk hover:bg-primary-magenta hover:text-on-primary-magenta disabled:opacity-50 can-hover:pointer-events-auto can-hover:translate-y-[calc(100%+1rem)] can-hover:opacity-0 can-hover:group-focus-within:translate-y-0 can-hover:group-focus-within:opacity-100 can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-100"
        >
          {!product.inStock ? (
            "Sold Out"
          ) : added ? (
            <>
              Added <CheckIcon size={18} />
            </>
          ) : (
            "Add to Cart"
          )}
          <span className="sr-only">: {product.name}</span>
        </button>
      </div>
    </>
  );
}
