import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { CATEGORY_INFO } from "@/lib/categories";
import { toSummary } from "@/lib/products";
import type { Product } from "@/lib/types";
import { DiscountPill } from "./DiscountPill";
import { PriceTag } from "./PriceTag";
import { ProductCardActions } from "./ProductCardActions";

export const GRID_SIZES =
  "(min-width: 1280px) 290px, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw";

/** The whole card links to the product (stretched link); the buttons sit above it. */
export function ProductCard({
  product,
  sizes = GRID_SIZES,
  eager = false,
  heading: Heading = "h3",
}: {
  product: Product;
  sizes?: string;
  eager?: boolean;
  heading?: "h2" | "h3";
}) {
  const image = product.images[0];
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-blush-pink bg-petal-mist">
        <Picture
          image={image.key}
          alt={image.alt}
          sizes={sizes}
          eager={eager}
          pictureClassName="block size-full"
          className="size-full object-cover transition-transform duration-[600ms] ease-out lg:group-hover:scale-105"
        />
        <DiscountPill price={product.price} mrp={product.mrp} className="absolute top-3 left-3" />
      </div>

      <p className="pt-3 font-body text-label-caps text-subtle-rose uppercase">
        {CATEGORY_INFO[product.category].singular}
      </p>
      <Heading className="mt-1 line-clamp-2 min-h-12 font-headline text-body-lg text-ink-black">
        <Link
          href={`/products/${product.slug}`}
          className="after:absolute after:inset-0 after:content-[''] hover:text-primary-magenta"
        >
          {product.name}
        </Link>
      </Heading>
      <PriceTag price={product.price} mrp={product.mrp} className="mt-1" />
      <ProductCardActions product={toSummary(product)} />
    </article>
  );
}
