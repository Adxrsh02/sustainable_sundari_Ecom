import type { Metadata } from "next";
import { CollectionBanner } from "@/components/product/CollectionBanner";
import { ProductListing } from "@/components/product/ProductListing";
import { getProducts } from "@/lib/products";

const DESCRIPTION = "Necklaces, earrings, bracelets and rings, gathered in one place.";

export const metadata: Metadata = {
  title: "All Collections",
  description: DESCRIPTION,
  alternates: { canonical: "/collections" },
};

export default async function Page() {
  const products = await getProducts();
  return (
    <>
      <CollectionBanner
        kicker="Collections"
        title="All Collections"
        accent="find your sparkle"
        blurb={DESCRIPTION}
        count={products.length}
      />
      <ProductListing products={products} />
    </>
  );
}
