import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Accordions } from "@/components/pdp/Accordions";
import { Breadcrumbs } from "@/components/pdp/Breadcrumbs";
import { BuyBox } from "@/components/pdp/BuyBox";
import { FeatureBadges } from "@/components/pdp/FeatureBadges";
import { Gallery } from "@/components/pdp/Gallery";
import { OfferBox } from "@/components/pdp/OfferBox";
import { PincodeCheck } from "@/components/pdp/PincodeCheck";
import { TrustRow } from "@/components/pdp/TrustRow";
import { DiscountPill } from "@/components/product/DiscountPill";
import { PriceTag } from "@/components/product/PriceTag";
import { ProductCard } from "@/components/product/ProductCard";
import { Picture } from "@/components/ui/Picture";
import { CATEGORY_INFO, categoryPath } from "@/lib/categories";
import { images, type ResponsiveImage } from "@/lib/images.generated";
import { breadcrumbJsonLd, jsonLdScript, productJsonLd } from "@/lib/jsonld";
import { getProductBySlug, getProducts, getRelated, toSummary } from "@/lib/products";
import { SITE_NAME } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  const image: ResponsiveImage = images[product.images[0].key];
  const url = `/products/${product.slug}`;
  const ogImage = {
    url: image.jpg!.at(-1)!.src,
    width: image.width,
    height: image.height,
    alt: product.images[0].alt,
  };
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url,
      title: product.name,
      description: product.shortDescription,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.shortDescription,
      images: [ogImage.url],
    },
  };
}

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  const category = CATEGORY_INFO[product.category];
  const related = await getRelated(product, 4);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: category.label, href: categoryPath(product.category) },
    { name: product.name, href: `/products/${product.slug}` },
  ];

  return (
    <div className="mx-auto max-w-[1248px] px-4 pb-24 lg:px-6 lg:pb-16">
      <Breadcrumbs items={crumbs} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-12">
        <div className="min-w-0 md:mx-auto md:w-full md:max-w-[34rem] lg:sticky lg:top-24 lg:self-start">
          <Gallery
            slides={product.images.map((image, i) => (
              <Picture
                key={image.key}
                image={image.key}
                alt={image.alt}
                sizes="(min-width: 576px) 544px, calc(100vw - 32px)"
                priority={i === 0}
                pictureClassName="block size-full"
                className="size-full object-cover"
              />
            ))}
            thumbs={product.images.map((image) => (
              <Picture
                key={image.key}
                image={image.key}
                alt=""
                sizes="80px"
                pictureClassName="block size-full"
                className="size-full object-cover"
              />
            ))}
            zoom={product.images.map((image) => ({
              src: (images[image.key] as ResponsiveImage).webp!.at(-1)!.src,
              alt: image.alt,
            }))}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-5 md:mx-auto md:w-full md:max-w-[34rem] lg:max-w-none">
          <div>
            <p className="font-body text-label-caps text-subtle-rose uppercase">
              {category.singular}
            </p>
            <h1 className="mt-1 font-headline text-headline-lg-mobile text-balance text-deep-berry lg:text-headline-lg">
              {product.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <PriceTag price={product.price} mrp={product.mrp} size="lg" />
              <DiscountPill price={product.price} mrp={product.mrp} />
            </div>
            <p className="font-body text-label-md text-subtle-rose">Inclusive of all taxes</p>
          </div>

          <FeatureBadges />
          <OfferBox />
          <BuyBox product={toSummary(product)} />
          <PincodeCheck />
          <TrustRow />
          <Accordions product={product} />
        </div>
      </div>

      <section aria-labelledby="related-heading" className="pt-12 lg:pt-20">
        <h2
          id="related-heading"
          className="mb-6 text-center font-headline text-headline-md text-deep-berry lg:mb-8"
        >
          You may also like
        </h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {related.map((item) => (
            <li key={item.id}>
              <ProductCard product={item} />
            </li>
          ))}
        </ul>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(productJsonLd(product)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(crumbs)) }}
      />
    </div>
  );
}
