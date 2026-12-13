import { useEffect } from "react";
import { loadCatalog } from "@/lib/catalog-client";
import { syncCatalog } from "@/lib/store";

/** Stored cart/wishlist entries pick up current names, prices and image URLs. */
export function useCatalogSync() {
  useEffect(() => {
    loadCatalog()
      .then(syncCatalog)
      .catch(() => {}); // offline: the stored copy is good enough
  }, []);
}
