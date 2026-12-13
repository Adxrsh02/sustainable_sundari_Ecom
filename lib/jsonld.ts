import { images, type ResponsiveImage } from "./images.generated";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, TAGLINE } from "./site";
import type { Product } from "./types";

export function organizationJsonLd() {
  const logo = images["brand/logo"].jpg.at(-1)!;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: "Sustainable Sundari",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}${logo.src}`, width: logo.w, height: logo.w },
    slogan: TAGLINE,
    description: SITE_DESCRIPTION,
    areaServed: "IN",
    // sameAs: add Instagram / Facebook / YouTube profile URLs when available.
  };
}

/** Serialize JSON-LD safely for a <script> tag (escapes `<` to prevent breaking out). */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function productJsonLd(product: Product) {
  const source: ResponsiveImage = images[product.images[0].key];
  const url = `${SITE_URL}/products/${product.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: product.id,
    category: product.category,
    image: [`${SITE_URL}${source.jpg!.at(-1)!.src}`],
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "INR",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
