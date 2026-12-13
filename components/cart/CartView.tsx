"use client";

import { EmptyState } from "@/components/ui/EmptyState";
import { useCart, useHydrated } from "@/lib/store";
import { CartLines } from "./CartLines";
import { CartSummary } from "./CartSummary";
import { useCatalogSync } from "./useCatalogSync";

export function CartView() {
  const lines = useCart();
  const hydrated = useHydrated();
  useCatalogSync();

  if (!hydrated) return <p className="py-12 text-center font-body text-body-md">Loading…</p>;
  if (lines.length === 0) {
    return (
      <EmptyState title="Your cart is empty">Pieces you add will wait for you here.</EmptyState>
    );
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start lg:gap-12">
      <CartLines lines={lines} />
      <div className="rounded-lg border border-blush-pink bg-petal-mist p-4 lg:sticky lg:top-24">
        <CartSummary lines={lines} />
      </div>
    </div>
  );
}
