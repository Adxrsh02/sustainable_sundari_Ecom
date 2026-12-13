import type { ReactNode } from "react";
import { FavoriteIcon, PersonIcon, SearchIcon, ShoppingBagIcon } from "@/components/icons";
import { PLACEHOLDER_COUNTS } from "@/lib/site";
import { iconButtonClass } from "./iconButtonClass";

function Badge({ count }: { count: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-1.5 right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-magenta px-1 text-on-primary-magenta tabular-nums"
    >
      <span className="font-body text-label-md leading-none">{count}</span>
    </span>
  );
}

function IconButton({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  // Placeholders until search / account / wishlist / cart exist.
  return (
    <button
      type="button"
      aria-label={label}
      className={`${iconButtonClass} ${className || "inline-flex"}`}
    >
      {children}
    </button>
  );
}

const items = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;

export function HeaderActions() {
  const { wishlist, cart } = PLACEHOLDER_COUNTS;
  return (
    <div className="flex shrink-0 items-center xl:gap-1">
      <IconButton label="Search jewellery">
        <SearchIcon />
      </IconButton>
      <IconButton label="My account" className="hidden xl:inline-flex">
        <PersonIcon />
      </IconButton>
      <IconButton label={`Wishlist, ${items(wishlist)}`}>
        <FavoriteIcon />
        <Badge count={wishlist} />
      </IconButton>
      <IconButton label={`Shopping bag, ${items(cart)}`}>
        <ShoppingBagIcon />
        <Badge count={cart} />
      </IconButton>
    </div>
  );
}
