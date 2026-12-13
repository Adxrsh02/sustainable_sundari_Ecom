import type { CategorySlug } from "./types";

export const CATEGORY_SLUGS: readonly CategorySlug[] = [
  "necklaces",
  "earrings",
  "bracelets",
  "rings",
];

export const CATEGORY_INFO: Record<
  CategorySlug,
  { label: string; singular: string; accent: string; blurb: string }
> = {
  necklaces: {
    label: "Necklaces",
    singular: "Necklace",
    accent: "close to your heart",
    blurb: "Skin-safe, anti-tarnish necklaces for festive evenings and everyday wear.",
  },
  earrings: {
    label: "Earrings",
    singular: "Earring",
    accent: "frame your glow",
    blurb: "Light, comfortable earrings that carry you from desk to dinner.",
  },
  bracelets: {
    label: "Bracelets",
    singular: "Bracelet",
    accent: "stack your story",
    blurb: "Delicate bracelets and bangles to stack, gift and treasure.",
  },
  rings: {
    label: "Rings",
    singular: "Ring",
    accent: "a little sparkle",
    blurb: "Rings with a little sparkle for every mood and occasion.",
  },
};

export const isCategorySlug = (value: string): value is CategorySlug =>
  (CATEGORY_SLUGS as readonly string[]).includes(value);

export const categoryPath = (slug: CategorySlug) => `/collections/${slug}`;
