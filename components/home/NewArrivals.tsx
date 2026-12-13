import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORY_INFO, CATEGORY_SLUGS } from "@/lib/categories";
import { getNewArrivals } from "@/lib/products";
import { NewArrivalsController } from "./NewArrivalsController";

const CARD_SIZES =
  "(min-width: 1280px) 290px, (min-width: 1024px) 23vw, (min-width: 768px) 38vw, 62vw";

export async function NewArrivals() {
  const products = await getNewArrivals();
  const tabs = [
    { value: "all", label: "All" },
    ...CATEGORY_SLUGS.map((slug) => ({ value: slug, label: CATEGORY_INFO[slug].label })),
  ];

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="border-t border-rose-hairline bg-petal-mist py-section [contain-intrinsic-size:auto_760px] [content-visibility:auto] lg:py-24"
    >
      <div className="mx-auto flex max-w-[1248px] flex-col items-center gap-6 lg:gap-10">
        <div className="flex max-w-xl flex-col items-center gap-2.5 px-4 text-center">
          <div className="inline-flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-champagne-gold" />
            <p className="font-body text-label-caps text-primary-magenta uppercase">Just in</p>
            <span aria-hidden="true" className="h-px w-10 bg-champagne-gold" />
          </div>
          <h2
            id="new-arrivals-heading"
            className="font-headline text-headline-lg-mobile text-balance text-deep-berry lg:text-headline-lg"
          >
            Explore New Arrivals
          </h2>
          <span className="-mt-1 font-script text-script-accent leading-none text-primary-magenta">
            fresh finds
          </span>
          <Link
            href="/new-arrivals"
            className="inline-flex min-h-11 items-center font-body text-label-lg text-primary-magenta underline-offset-4 hover:underline"
          >
            View All →
          </Link>
        </div>

        <NewArrivalsController
          tabs={tabs}
          items={products.map((product) => ({
            id: product.id,
            category: product.category,
            card: <ProductCard product={product} sizes={CARD_SIZES} />,
          }))}
        />
      </div>
    </section>
  );
}
