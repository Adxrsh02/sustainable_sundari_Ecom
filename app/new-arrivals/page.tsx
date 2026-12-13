import type { Metadata } from "next";
import { CollectionBanner } from "@/components/product/CollectionBanner";
import { ProductListing } from "@/components/product/ProductListing";
import { getNewArrivals } from "@/lib/products";

const DESCRIPTION = "The newest pieces from Sustainable Sundari by Sayra.";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: DESCRIPTION,
  alternates: { canonical: "/new-arrivals" },
};

export default async function Page() {
  const products = await getNewArrivals();
  return (
    <>
      <CollectionBanner
        kicker="Just in"
        title="New Arrivals"
        accent="fresh finds"
        blurb={DESCRIPTION}
        count={products.length}
      />
      <ProductListing products={products} />
    </>
  );
}
