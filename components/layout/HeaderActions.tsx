"use client";

import Link from "next/link";
import { FavoriteIcon, PersonIcon, SearchIcon, ShoppingBagIcon } from "@/components/icons";
import { useCart, useWishlist } from "@/lib/store";
import { setOverlay } from "@/lib/ui";
import { iconButtonClass } from "./iconButtonClass";

/** Absolutely positioned, so appearing after hydration moves nothing. */
function Badge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute top-1.5 right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-magenta px-1 text-on-primary-magenta tabular-nums"
    >
      <span className="font-body text-label-md leading-none">{count}</span>
    </span>
  );
}

const items = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;

export function HeaderActions() {
  const cart = useCart().reduce((sum, line) => sum + line.qty, 0);
  const wishlist = useWishlist().length;
  return (
    <div className="flex shrink-0 items-center xl:gap-1">
      <button
        type="button"
        aria-label="Search jewellery"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => setOverlay("search")}
        className={`${iconButtonClass} inline-flex`}
      >
        <SearchIcon />
      </button>
      <Link
        href="/account"
        aria-label="My account"
        className={`${iconButtonClass} hidden xl:inline-flex`}
      >
        <PersonIcon />
      </Link>
      <Link
        href="/wishlist"
        aria-label={`Wishlist, ${items(wishlist)}`}
        className={`${iconButtonClass} inline-flex`}
      >
        <FavoriteIcon />
        <Badge count={wishlist} />
      </Link>
      <button
        type="button"
        aria-label={`Shopping bag, ${items(cart)}`}
        aria-haspopup="dialog"
        onClick={() => setOverlay("cart")}
        className={`${iconButtonClass} inline-flex`}
      >
        <ShoppingBagIcon />
        <Badge count={cart} />
      </button>
    </div>
  );
}
