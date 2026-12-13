import { images } from "./images.generated";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, TAGLINE } from "./site";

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
