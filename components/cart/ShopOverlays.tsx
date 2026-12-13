"use client";

import { usePathname } from "next/navigation";
import { lazy, Suspense, useEffect, useState } from "react";
import { setOverlay, useOverlay } from "@/lib/ui";

const loadCart = () => import("./CartDrawer");
const loadSearch = () => import("@/components/search/SearchOverlay");
const CartDrawer = lazy(() => loadCart().then((m) => ({ default: m.CartDrawer })));
const SearchOverlay = lazy(() => loadSearch().then((m) => ({ default: m.SearchOverlay })));

/**
 * Cart drawer and search, loaded after idle (or on first use) so they stay out of the first bundle.
 * Once opened they remain mounted, so closing restores focus to the button that opened them.
 */
export function ShopOverlays() {
  const overlay = useOverlay();
  const pathname = usePathname();
  const [used, setUsed] = useState({ cart: false, search: false });
  if (overlay && !used[overlay]) setUsed({ ...used, [overlay]: true });

  useEffect(() => setOverlay(null), [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlay("search");
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const preload = () => void Promise.all([loadCart(), loadSearch()]);
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(preload, { timeout: 6000 })
      : window.setTimeout(preload, 3000);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  return (
    <Suspense fallback={null}>
      {used.cart && <CartDrawer open={overlay === "cart"} />}
      {used.search && <SearchOverlay open={overlay === "search"} />}
    </Suspense>
  );
}
