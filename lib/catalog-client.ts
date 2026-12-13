import type { SearchItem } from "./types";

let request: Promise<SearchItem[]> | null = null;

/** The slim product list, fetched once per visit (search results and cart refresh). */
export function loadCatalog(): Promise<SearchItem[]> {
  request ??= fetch("/api/search-index")
    .then((res) => {
      if (!res.ok) throw new Error(`Catalogue request failed: ${res.status}`);
      return res.json() as Promise<SearchItem[]>;
    })
    .catch((error: unknown) => {
      request = null; // allow a retry
      throw error;
    });
  return request;
}
