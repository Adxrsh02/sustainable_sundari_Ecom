"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { parseSort, SORT_OPTIONS, sortProducts } from "@/lib/sort";
import type { SortKey } from "@/lib/types";

export type GridItem = { id: string; price: number; createdAt: string; card: ReactNode };

function Toolbar({
  count,
  sort,
  onSort,
}: {
  count: number;
  sort: SortKey;
  onSort?: (sort: SortKey) => void;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <p className="font-body text-body-md text-muted-plum">
        {count} {count === 1 ? "piece" : "pieces"}
      </p>
      <label className="flex items-center gap-2 font-body text-label-md text-muted-plum">
        Sort
        <select
          value={sort}
          onChange={(e) => onSort?.(parseSort(e.target.value))}
          className="min-h-11 rounded-full border border-blush-border bg-ivory-white px-4 font-body text-label-lg text-ink-black"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

function Grid({ items }: { items: GridItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
      {items.map((item) => (
        <li key={item.id}>{item.card}</li>
      ))}
    </ul>
  );
}

function Sorted({ items }: { items: GridItem[] }) {
  const params = useSearchParams();
  const sort = parseSort(params.get("sort"));

  const onSort = (next: SortKey) => {
    const query = new URLSearchParams(params);
    if (next === "featured") query.delete("sort");
    else query.set("sort", next);
    // Next keeps useSearchParams in step with the History API: no server round trip.
    window.history.replaceState(null, "", query.size ? `?${query}` : window.location.pathname);
  };

  return (
    <>
      <Toolbar count={items.length} sort={sort} onSort={onSort} />
      <Grid items={sortProducts(items, sort)} />
    </>
  );
}

/** Server-rendered cards; sorting happens in the browser from the `?sort=` value. */
export function SortableGrid({ items }: { items: GridItem[] }) {
  return (
    <Suspense
      fallback={
        <>
          <Toolbar count={items.length} sort="featured" />
          <Grid items={items} />
        </>
      }
    >
      <Sorted items={items} />
    </Suspense>
  );
}
