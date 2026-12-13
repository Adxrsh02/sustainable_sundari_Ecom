"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CheckIcon,
  FavoriteFilledIcon,
  FavoriteIcon,
  MinusIcon,
  PlusIcon,
  ShareIcon,
} from "@/components/icons";
import { outlineButton, primaryButton } from "@/components/ui/buttonClass";
import { cx } from "@/lib/cx";
import { formatINR, MAX_QTY } from "@/lib/pricing";
import { addToCart, toggleWishlist, useWishlist } from "@/lib/store";
import type { ProductSummary } from "@/lib/types";
import { setOverlay } from "@/lib/ui";

const stepper =
  "inline-flex size-11 items-center justify-center rounded-full text-ink-black hover:bg-petal-mist disabled:opacity-40";

/** Quantity, Add to Cart, Buy It Now, wishlist, share, and the sticky bar on phones. */
export function BuyBox({ product }: { product: ProductSummary }) {
  const router = useRouter();
  const saved = useWishlist().some((p) => p.slug === product.slug);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [sticky, setSticky] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The bar appears once the main buttons have scrolled off the top of the screen.
  useEffect(() => {
    const actions = actionsRef.current;
    if (!actions) return;
    const observer = new IntersectionObserver(([entry]) => {
      setSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(actions);
    return () => observer.disconnect();
  }, []);

  const add = () => {
    addToCart(product, qty);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1500);
    setOverlay("cart");
  };

  const buyNow = () => {
    addToCart(product, qty);
    router.push("/checkout");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShareStatus("Link copied");
    } catch (error) {
      if ((error as Error).name === "AbortError") return; // share sheet dismissed
      setShareStatus(`Copy this link: ${url}`);
    }
  };

  const addLabel = !product.inStock ? (
    "Sold Out"
  ) : added ? (
    <>
      Added <CheckIcon size={18} />
    </>
  ) : (
    "Add to Cart"
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span id="qty-label" className="font-body text-label-lg text-ink-black">
          Quantity
        </span>
        <div
          role="group"
          aria-labelledby="qty-label"
          className="inline-flex items-center rounded-full border border-blush-border"
        >
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={qty <= 1}
            onClick={() => setQty((q) => q - 1)}
            className={stepper}
          >
            <MinusIcon size={18} />
          </button>
          <output
            aria-live="polite"
            className="min-w-8 text-center font-body text-body-lg tabular-nums"
          >
            {qty}
          </output>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={qty >= MAX_QTY}
            onClick={() => setQty((q) => q + 1)}
            className={stepper}
          >
            <PlusIcon size={18} />
          </button>
        </div>
      </div>

      <div ref={actionsRef} className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={add} disabled={!product.inStock} className={outlineButton}>
          {addLabel}
        </button>
        <button
          type="button"
          onClick={buyNow}
          disabled={!product.inStock}
          className={primaryButton}
        >
          Buy It Now
        </button>
      </div>

      <div className="flex gap-6">
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => toggleWishlist(product)}
          className="inline-flex min-h-11 items-center gap-2 font-body text-label-lg text-ink-black hover:text-primary-magenta"
        >
          <span className="text-primary-magenta">
            {saved ? <FavoriteFilledIcon size={22} /> : <FavoriteIcon size={22} />}
          </span>
          Wishlist
        </button>
        <button
          type="button"
          onClick={share}
          className="inline-flex min-h-11 items-center gap-2 font-body text-label-lg text-ink-black hover:text-primary-magenta"
        >
          <span className="text-primary-magenta">
            <ShareIcon size={22} />
          </span>
          Share
        </button>
      </div>
      <p role="status" className="font-body text-label-md break-all text-muted-plum empty:hidden">
        {shareStatus}
      </p>

      <div
        inert={!sticky}
        className={cx(
          "fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-rose-hairline bg-ivory-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-header transition-transform duration-300 ease-silk lg:hidden",
          sticky ? "translate-y-0" : "translate-y-full",
        )}
      >
        <p className="mr-auto font-body text-body-lg font-medium text-primary-magenta">
          {formatINR(product.price)}
        </p>
        <button type="button" onClick={add} disabled={!product.inStock} className={outlineButton}>
          {addLabel}
        </button>
        <button
          type="button"
          onClick={buyNow}
          disabled={!product.inStock}
          className={primaryButton}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
