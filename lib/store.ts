// Cart and wishlist: a tiny external store persisted to localStorage (client components only).
// The server snapshot is always empty, so server HTML and the hydrating render match.
import { useSyncExternalStore } from "react";
import { MAX_QTY } from "./pricing";
import type { ProductSummary } from "./types";

export type CartLine = { product: ProductSummary; qty: number };
type State = { cart: CartLine[]; wishlist: ProductSummary[] };

const KEYS = { cart: "ss:cart:v1", wishlist: "ss:wishlist:v1" } as const;
const EMPTY: State = { cart: [], wishlist: [] };

let state: State | null = null;
const listeners = new Set<() => void>();
const announcers = new Set<(message: string) => void>();

const isProduct = (p: unknown): p is ProductSummary =>
  typeof p === "object" &&
  p !== null &&
  typeof (p as ProductSummary).slug === "string" &&
  typeof (p as ProductSummary).price === "number" &&
  typeof (p as ProductSummary).thumb?.src === "string";

function read(key: string): unknown[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return []; // private mode or a corrupted value
  }
}

const clampQty = (qty: number) => Math.min(MAX_QTY, Math.max(1, Math.round(qty) || 1));

function load(): State {
  return {
    cart: (read(KEYS.cart) as CartLine[])
      .filter((l) => isProduct(l?.product))
      .map((l) => ({ product: l.product, qty: clampQty(l.qty) })),
    wishlist: read(KEYS.wishlist).filter(isProduct),
  };
}

const get = () => (state ??= load());

function set(next: State) {
  state = next;
  try {
    window.localStorage.setItem(KEYS.cart, JSON.stringify(next.cart));
    window.localStorage.setItem(KEYS.wishlist, JSON.stringify(next.wishlist));
  } catch {
    // Storage full or blocked: keep working in memory.
  }
  listeners.forEach((l) => l());
}

/** Keeps other open tabs in step. */
function onStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== KEYS.cart && event.key !== KEYS.wishlist) return;
  state = load();
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export const useCart = () =>
  useSyncExternalStore(
    subscribe,
    () => get().cart,
    () => EMPTY.cart,
  );

export const useWishlist = () =>
  useSyncExternalStore(
    subscribe,
    () => get().wishlist,
    () => EMPTY.wishlist,
  );

const noop = () => () => {};
/** False on the server and during hydration: lets pages show a skeleton instead of "empty". */
export const useHydrated = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

/** Screen reader messages (see CartAnnouncer). */
export function onAnnounce(listener: (message: string) => void) {
  announcers.add(listener);
  return () => void announcers.delete(listener);
}
const announce = (message: string) => announcers.forEach((a) => a(message));

const count = (cart: CartLine[]) => cart.reduce((sum, l) => sum + l.qty, 0);
const inCart = (n: number) => `${n} ${n === 1 ? "item" : "items"} in cart.`;

export function addToCart(product: ProductSummary, qty = 1) {
  const current = get();
  const existing = current.cart.find((l) => l.product.slug === product.slug);
  const cart = existing
    ? current.cart.map((l) => (l === existing ? { product, qty: clampQty(l.qty + qty) } : l))
    : [...current.cart, { product, qty: clampQty(qty) }];
  set({ ...current, cart });
  announce(`${product.name} added to cart. ${inCart(count(cart))}`);
}

export function setQty(slug: string, qty: number) {
  const current = get();
  const cart = current.cart.map((l) =>
    l.product.slug === slug ? { ...l, qty: clampQty(qty) } : l,
  );
  set({ ...current, cart });
  announce(`Quantity updated. ${inCart(count(cart))}`);
}

export function removeFromCart(slug: string) {
  const current = get();
  const line = current.cart.find((l) => l.product.slug === slug);
  const cart = current.cart.filter((l) => l !== line);
  set({ ...current, cart });
  if (line) announce(`${line.product.name} removed from cart. ${inCart(count(cart))}`);
}

export function clearCart() {
  set({ ...get(), cart: [] });
}

export function toggleWishlist(product: ProductSummary) {
  const current = get();
  const saved = current.wishlist.some((p) => p.slug === product.slug);
  const wishlist = saved
    ? current.wishlist.filter((p) => p.slug !== product.slug)
    : [...current.wishlist, product];
  set({ ...current, wishlist });
  announce(`${product.name} ${saved ? "removed from" : "saved to"} your wishlist.`);
}

export function moveToCart(product: ProductSummary) {
  addToCart(product);
  const current = get();
  set({ ...current, wishlist: current.wishlist.filter((p) => p.slug !== product.slug) });
}

/** Refreshes stored names, prices and image URLs from the live catalogue; drops unknown products. */
export function syncCatalog(catalog: readonly ProductSummary[]) {
  const current = get();
  // Keep only summary fields, even if the catalogue rows carry more (search text).
  const fresh = new Map(
    catalog.map(({ slug, name, category, price, mrp, inStock, thumb }) => [
      slug,
      { slug, name, category, price, mrp, inStock, thumb },
    ]),
  );
  const next: State = {
    cart: current.cart.flatMap((l) => {
      const product = fresh.get(l.product.slug);
      return product ? [{ product, qty: l.qty }] : [];
    }),
    wishlist: current.wishlist.flatMap((p) => fresh.get(p.slug) ?? []),
  };
  if (JSON.stringify(next) !== JSON.stringify(current)) set(next);
}
