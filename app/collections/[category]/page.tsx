import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionBanner } from "@/components/product/CollectionBanner";
import { ProductListing } from "@/components/product/ProductListing";
import { CATEGORY_INFO, CATEGORY_SLUGS, categoryPath, isCategorySlug } from "@/lib/categories";
import { getByCategory } from "@/lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps<"/collections/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isCategorySlug(category)) return {};
  const { label, blurb } = CATEGORY_INFO[category];
  return { title: label, description: blurb, alternates: { canonical: categoryPath(category) } };
}

export default async function Page({ params }: PageProps<"/collections/[category]">) {
  const { category } = await params;
  if (!isCategorySlug(category)) notFound();
  const { label, accent, blurb } = CATEGORY_INFO[category];
  const products = await getByCategory(category);
  return (
    <>
      <CollectionBanner
        kicker="Collection"
        title={label}
        accent={accent}
        blurb={blurb}
        count={products.length}
      />
      <ProductListing products={products} />
    </>
  );
}
