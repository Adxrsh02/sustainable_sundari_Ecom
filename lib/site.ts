import type { ImageKey } from "./images.generated";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);
export const SITE_NAME = "Sustainable Sundari by Sayra";
export const TAGLINE = "Jewellery that feels like YOU";
export const SITE_DESCRIPTION =
  "Affordable-luxury Indian jewellery for the modern woman. Skin-safe, anti-tarnish necklaces, earrings, bracelets and rings. Free shipping above ₹499, COD across India.";

export type NavItem = { href: string; label: string };

export const NAV: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/necklaces", label: "Necklaces" },
  { href: "/earrings", label: "Earrings" },
  { href: "/bracelets", label: "Bracelets" },
  { href: "/rings", label: "Rings" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/about", label: "About" },
];

export const ANNOUNCEMENTS = [
  "FREE SHIPPING ON ORDERS ABOVE ₹499",
  "FESTIVE EDIT IS LIVE ✨",
  "COD AVAILABLE ACROSS INDIA",
] as const;

/** Placeholder counts until cart/wishlist state exists (values match Stitch). */
export const PLACEHOLDER_COUNTS = { wishlist: 2, cart: 1 } as const;

export type Category = {
  href: string;
  label: string;
  image: ImageKey;
  alt: string;
  highlight?: boolean;
  /** Number of styles in the category. Leave unset until real data exists. */
  styles?: number;
};

/** Used by the mobile chips row and, via COLLECTIONS, by "Shop by Collection". */
export const CATEGORIES: readonly Category[] = [
  {
    href: "/necklaces",
    label: "Necklaces",
    image: "categories/necklaces",
    alt: "Gold necklace with pink heart pendant",
  },
  {
    href: "/earrings",
    label: "Earrings",
    image: "categories/earrings",
    alt: "Gold drop earrings with pearls and pink teardrop stones",
  },
  {
    href: "/bracelets",
    label: "Bracelets",
    image: "categories/bracelets",
    alt: "Gold bangle and dainty chain bracelet with pink stones",
  },
  {
    href: "/rings",
    label: "Rings",
    image: "categories/rings",
    alt: "Gold ring with an oval pink stone beside a plain gold band",
  },
  {
    href: "/new-arrivals",
    label: "New In",
    image: "categories/new-in",
    alt: "Magenta jewellery box with stud earrings, a gold pendant chain and a ring",
    highlight: true,
  },
];

/** Product categories shown as cards ("New In" is an edit, not a collection). */
export const COLLECTIONS = CATEGORIES.filter((category) => category.href !== "/new-arrivals");

export type HeroCta = { href: string; label: string; variant: "primary" | "secondary" };

export type HeroSlideData = {
  id: string;
  /** Used for dots / slide group labels. */
  name: string;
  /** Mobile: script "new" (slide 1) or uppercase kicker; desktop shows both for slide 1. */
  script?: string;
  kicker: string;
  title: string;
  body: string;
  ctas: readonly HeroCta[];
  /** 4:3 photo for >=768px. */
  image: ImageKey;
  /** 4:5 photo for <768px (art direction). */
  mobileImage: ImageKey;
  /** One description that is true for both crops. */
  alt: string;
  /** object-position inside the desktop (>=lg) card, whose ratio differs slightly from 4:3. */
  focus: string;
};

// Temporary CTA targets until collection pages exist.
export const HERO_SLIDES: readonly HeroSlideData[] = [
  {
    id: "festive-edit",
    name: "The Festive Edit",
    script: "new",
    kicker: "The Festive Edit",
    title: "Shine in Every Celebration",
    body: "Handpicked festive jewellery that feels like you.",
    ctas: [
      { href: "/new-arrivals", label: "Shop Festive", variant: "primary" },
      { href: "/necklaces", label: "Explore Collection", variant: "secondary" },
    ],
    image: "hero/festive-edit",
    mobileImage: "hero/festive-edit-mobile",
    alt: "Woman in a blush pink embroidered saree wearing a multicolour gemstone necklace and drop earrings, with festive lights behind her",
    focus: "50% 20%",
  },
  {
    id: "everyday-elegance",
    name: "Everyday Elegance",
    kicker: "Everyday Elegance",
    title: "Strong. Real. Beautiful.",
    body: "Lightweight daily-wear pieces under ₹999.",
    ctas: [{ href: "/earrings", label: "Shop Daily Wear", variant: "primary" }],
    image: "hero/everyday-elegance",
    mobileImage: "hero/everyday-elegance-mobile",
    alt: "Smiling woman in a white linen shirt wearing layered gold pendant chains and small gold hoops beside a sunlit window",
    focus: "50% 25%",
  },
  {
    id: "gift-her-sparkle",
    name: "Gift Her Sparkle",
    kicker: "Gift Her Sparkle",
    title: "Gifts She'll Treasure",
    body: "Skin-safe, anti-tarnish, beautifully packed.",
    ctas: [{ href: "/new-arrivals", label: "Shop Gifts", variant: "primary" }],
    image: "hero/gift-her-sparkle",
    mobileImage: "hero/gift-her-sparkle-mobile",
    alt: "Magenta velvet jewellery box with earrings, a gold bangle and a ring, beside a gold heart pendant, a ribbon-tied gift and rose petals on blush satin",
    focus: "50% 50%",
  },
];

export type TrustIconName = "shipping" | "returns" | "skin" | "cod";

export const TRUST_ITEMS: readonly { icon: TrustIconName; label: string }[] = [
  { icon: "shipping", label: "Free Shipping above ₹499" },
  { icon: "returns", label: "7-Day Easy Returns" },
  { icon: "skin", label: "Skin-Safe & Anti-Tarnish" },
  { icon: "cod", label: "Cash on Delivery" },
];
