import type { Metadata } from "next";
import { ProductListing } from "@/components/product/ProductListing";
import { PageHeading } from "@/components/ui/PageHeading";
import { getProducts, searchProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Search",
  alternates: { canonical: "/search" },
  robots: { index: false },
};

export default async function Page({ searchParams }: PageProps<"/search">) {
  const raw = (await searchParams).q;
  const query = (Array.isArray(raw) ? raw[0] : (raw ?? "")).trim().slice(0, 80);
  const results = query ? await searchProducts(query) : await getProducts();

  return (
    <div className="min-h-[60vh]">
      <div className="mx-auto max-w-[640px] px-4">
        <PageHeading title="Search" accent="find your sparkle" />
        <form role="search" action="/search" className="flex gap-2">
          <input
            key={query}
            type="search"
            name="q"
            defaultValue={query}
            aria-label="Search jewellery"
            placeholder="Search necklaces, rings, hearts…"
            className="min-h-11 w-full min-w-0 rounded-full border border-blush-border px-5 font-body text-body-lg placeholder:text-subtle-rose"
          />
          <button
            type="submit"
            className="min-h-11 shrink-0 rounded-full bg-primary-magenta px-5 font-body text-label-lg text-on-primary-magenta hover:bg-deep-berry"
          >
            Search
          </button>
        </form>
        {query && (
          <h2 className="pt-5 text-center font-body text-body-lg text-muted-plum">
            {results.length ? "Results" : "No results"} for “{query}”
          </h2>
        )}
      </div>
      <ProductListing
        products={results}
        emptyTitle="Nothing matched that search"
        emptyText="Try a shorter word, such as necklace, ring, kada or heart."
      />
    </div>
  );
}
