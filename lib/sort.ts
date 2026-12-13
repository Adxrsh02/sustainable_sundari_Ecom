import type { SortKey } from "./types";

export const SORT_OPTIONS: ReadonlyArray<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest" },
];

export const parseSort = (value: string | null | undefined): SortKey =>
  SORT_OPTIONS.find((o) => o.value === value)?.value ?? "featured";

/** "featured" keeps the incoming order. Returns a new array. */
export function sortProducts<T extends { price: number; createdAt: string }>(
  list: readonly T[],
  sort: SortKey,
): T[] {
  const copy = [...list];
  if (sort === "price-asc") copy.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") copy.sort((a, b) => b.price - a.price);
  if (sort === "newest") copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return copy;
}
