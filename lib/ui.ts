// Which overlay is open. Kept apart from the cart so header buttons stay tiny.
import { useSyncExternalStore } from "react";

export type Overlay = "cart" | "search" | null;

let open: Overlay = null;
const listeners = new Set<() => void>();

export function setOverlay(next: Overlay) {
  if (next === open) return;
  open = next;
  listeners.forEach((l) => l());
}

export const useOverlay = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    () => open,
    () => null,
  );
