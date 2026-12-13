"use client";

import { CloseIcon } from "@/components/icons";
import { EmptyState } from "@/components/ui/EmptyState";
import { useModalDialog } from "@/components/ui/useModalDialog";
import { useCart } from "@/lib/store";
import { setOverlay } from "@/lib/ui";
import { CartAnnouncer } from "./CartAnnouncer";
import { CartLines } from "./CartLines";
import { CartSummary } from "./CartSummary";
import { useCatalogSync } from "./useCatalogSync";

const close = () => setOverlay(null);

export function CartDrawer({ open }: { open: boolean }) {
  const lines = useCart();
  const dialog = useModalDialog(open, close);
  useCatalogSync();
  const count = lines.reduce((sum, l) => sum + l.qty, 0);

  return (
    <dialog
      {...dialog}
      aria-labelledby="cart-drawer-title"
      onClick={(e) => e.target === e.currentTarget && close()} // backdrop
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-full bg-ivory-white p-0 text-ink-black backdrop:bg-ink-black/40 motion-safe:open:animate-slide-in sm:w-[420px]"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-rose-hairline py-2 pr-2 pl-4">
          <h2 id="cart-drawer-title" className="font-headline text-headline-md text-deep-berry">
            Your Cart{count > 0 && ` (${count})`}
          </h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={close}
            className="inline-flex size-11 items-center justify-center rounded-full hover:bg-petal-mist"
          >
            <CloseIcon />
          </button>
        </div>

        {lines.length === 0 ? (
          <EmptyState title="Your cart is empty" onNavigate={close}>
            Pieces you add will wait for you here.
          </EmptyState>
        ) : (
          <>
            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-4">
              <CartLines lines={lines} onNavigate={close} />
            </div>
            <div className="border-t border-rose-hairline px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <CartSummary lines={lines} onNavigate={close} />
            </div>
          </>
        )}
      </div>
      <CartAnnouncer />
    </dialog>
  );
}
