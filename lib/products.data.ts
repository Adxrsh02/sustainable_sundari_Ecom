// Demo catalogue: the stand-in for the D1 `products` table. UI code must go through lib/products.ts.
import type { CategorySlug, Product, ProductDetail } from "./types";

type Row = {
  slug: string;
  name: string;
  category: CategorySlug;
  alt: string;
  description: string;
  details: [label: string, value: string][];
  perfectFor: string[];
  tags: string[];
  createdAt: string;
};

/** Demo pricing: the same for every product. */
const PRICE = 599;
const MRP = 2499;

const ROWS: Row[] = [
  {
    slug: "everheart-necklace",
    name: "The Everheart Necklace",
    category: "necklaces",
    alt: "Fine gold-tone chain with a stone-studded heart pendant on ivory satin",
    description:
      "A timeless expression of love and elegance. The Everheart Necklace features a beautifully sculpted heart-shaped pendant, delicately embellished with sparkling stones and paired with a fine gold-tone chain. Its graceful design adds a subtle touch of glamour, making it perfect for everyday styling, special occasions, or thoughtful gifting.",
    details: [
      ["Design", "Heart-shaped stone-studded pendant"],
      ["Finish", "Gold-tone"],
      ["Style", "Minimal, elegant and feminine"],
    ],
    perfectFor: ["Everyday wear", "date nights", "gifting"],
    tags: ["heart", "pendant", "chain", "love", "stones", "gift", "gold"],
    createdAt: "2026-12-08T10:00:00Z",
  },
  {
    slug: "aura-ear-stack",
    name: "The Aura Ear Stack",
    category: "earrings",
    alt: "Ear wearing a gold-tone ear cuff and a crystal ear climber, with gold rings on the hand beside it",
    description:
      "Make a statement with effortless elegance. The Aura Ear Stack brings together contemporary gold-tone ear cuffs and a delicate stone-embellished ear climber. Its combination of sculptural shapes, polished finishes and sparkling accents creates a bold yet sophisticated look.\n\nPerfect for elevating everyday outfits or adding a distinctive touch to your occasion wear.",
    details: [
      ["Style", "Contemporary ear stack"],
      ["Finish", "Gold-tone"],
      ["Embellishment", "Clear stone detailing"],
      ["Look", "Modern, bold and elegant"],
    ],
    perfectFor: ["Everyday styling", "special occasions"],
    tags: ["ear cuff", "climber", "stack", "studs", "stones", "gold"],
    createdAt: "2026-12-07T10:00:00Z",
  },
  {
    slug: "golden-kada-edit",
    name: "The Golden Kada Edit",
    category: "bracelets",
    alt: "Seven assorted gold-tone bangles with engraved, textured and stone details on an ivory roll",
    description:
      "Elevate your everyday style with The Golden Kada Edit, a curated collection of beautifully detailed gold-tone bangles. Featuring a mix of geometric patterns, delicate textures, stone accents and contemporary designs, each piece brings its own character while creating a perfectly balanced stacked look.\n\nDesigned to complement both traditional outfits and modern everyday wear.",
    details: [
      ["Style", "Multi-design kada and bangle collection"],
      ["Finish", "Gold-tone"],
      ["Detailing", "Engraved patterns, textured surfaces and stone accents"],
      ["Look", "Contemporary ethnic elegance"],
    ],
    perfectFor: ["Festive occasions", "everyday wear", "stacking"],
    tags: ["kada", "bangle", "bracelet", "ethnic", "festive", "stack", "gold"],
    createdAt: "2026-12-06T10:00:00Z",
  },
  {
    slug: "pear-leaf-earrings",
    name: "The Pear Leaf Earrings",
    category: "earrings",
    alt: "Pair of gold-tone pear-shaped drop earrings with green leaf accents and clear stones",
    description:
      "Inspired by the delicate beauty of nature, these elegant drop earrings feature a pear-shaped silhouette with a luminous centre, complemented by intricate green leaf accents and sparkling stone details. The gold-tone finish adds warmth and sophistication, creating a distinctive design that feels both graceful and contemporary.\n\nPerfect for adding a subtle statement to everyday outfits or dressing up for special occasions.",
    details: [
      ["Design", "Pear-shaped drop earrings"],
      ["Finish", "Gold-tone"],
      ["Detailing", "Green enamel leaves and clear stone accents"],
      ["Style", "Nature-inspired contemporary elegance"],
    ],
    perfectFor: ["Brunches", "celebrations", "everyday styling"],
    tags: ["drop", "leaf", "nature", "green", "enamel", "gold"],
    createdAt: "2026-12-05T10:00:00Z",
  },
  {
    slug: "ocean-whisper-charm-necklace",
    name: "Ocean Whisper Charm Necklace",
    category: "necklaces",
    alt: "Gold-tone necklace hung with seashell, starfish, pearl and dolphin charms on an ivory bust",
    description:
      "Inspired by the beauty of the ocean, this charming necklace features a delicate gold-tone chain adorned with an assortment of playful sea-inspired charms, including seashells, pearls, and ocean-themed accents. Each detail adds a touch of personality, creating a beautiful balance between elegance and coastal charm.\n\nA distinctive accessory for those who love jewellery with a little character.",
    details: [
      ["Design", "Ocean-inspired charm necklace"],
      ["Finish", "Gold-tone"],
      ["Detailing", "Seashell charms, pearl accents and colourful elements"],
      ["Style", "Playful, elegant and contemporary"],
    ],
    perfectFor: ["Vacations", "casual outings", "everyday styling"],
    tags: ["ocean", "sea", "shell", "pearl", "charm", "beach", "gold"],
    createdAt: "2026-12-04T10:00:00Z",
  },
  {
    slug: "golden-flutter-charm-ring",
    name: "The Golden Flutter Charm Ring",
    category: "rings",
    alt: "Open gold-tone ring with a clear stone on one end and a hummingbird on the other",
    description:
      "A beautiful blend of delicate craftsmanship and statement design. The Golden Flutter Charm Ring features an elegant open-ended silhouette, with a sparkling gemstone on one end and a finely detailed hummingbird motif on the other. Its radiant gold-tone finish and intricate stone embellishments make it a distinctive addition to any jewellery collection.\n\nDesigned for those who love unique accessories with a touch of elegance.",
    details: [
      ["Design", "Open-ended hummingbird statement ring"],
      ["Finish", "Gold-tone"],
      ["Embellishment", "Clear sparkling stones"],
      ["Style", "Artistic, elegant and contemporary"],
    ],
    perfectFor: ["Everyday styling", "gifting", "special occasions"],
    tags: ["hummingbird", "bird", "open ring", "adjustable", "statement", "gold"],
    createdAt: "2026-12-03T10:00:00Z",
  },
  {
    slug: "luna-drop-lariat-necklace",
    name: "The Luna Drop Lariat Necklace",
    category: "necklaces",
    alt: "Fine gold-tone lariat necklace with spaced crystals and a long vertical drop on an ivory bust",
    description:
      "Delicate, radiant and effortlessly sophisticated. The Luna Drop Lariat Necklace features a fine gold-tone chain adorned with beautifully spaced crystal accents and polished gold details, flowing into an elegant vertical drop pendant. Its graceful silhouette creates a subtle statement, adding a refined sparkle to any look.\n\nPerfect for layering or wearing as a standalone piece.",
    details: [
      ["Design", "Drop-style lariat necklace"],
      ["Finish", "Gold-tone"],
      ["Embellishment", "Clear crystal accents"],
      ["Style", "Minimal, delicate and elegant"],
    ],
    perfectFor: ["Everyday wear", "evening outings", "gifting"],
    tags: ["lariat", "drop", "crystal", "chain", "layering", "gold"],
    createdAt: "2026-12-02T10:00:00Z",
  },
  {
    slug: "aurora-glow-ring",
    name: "The Aurora Glow Ring",
    category: "rings",
    alt: "Gold-tone ring with a large oval clear stone and small stones along the band, on ivory velvet",
    description:
      "A timeless statement of elegance, the Aurora Glow Ring features a brilliant oval-cut centre stone set in a radiant gold-tone band, complemented by delicate sparkling accents along the sides. Its refined silhouette and luminous finish make it a beautiful choice for adding understated glamour to any occasion.",
    details: [
      ["Design", "Oval solitaire statement ring"],
      ["Finish", "Gold-tone"],
      ["Embellishment", "Clear centre stone with side crystal accents"],
      ["Style", "Minimal, elegant and sophisticated"],
    ],
    perfectFor: ["Everyday wear", "celebrations", "gifting"],
    tags: ["solitaire", "oval", "crystal", "stone", "gold"],
    createdAt: "2026-12-01T10:00:00Z",
  },
];

/** First sentence of the description. */
const firstSentence = (text: string) => text.slice(0, text.indexOf(". ") + 1) || text;

export const PRODUCT_ROWS: readonly Product[] = ROWS.map(({ alt, details, ...row }) => ({
  ...row,
  id: `prd_${row.slug.replaceAll("-", "_")}`,
  price: PRICE,
  mrp: MRP,
  shortDescription: firstSentence(row.description),
  details: details.map(([label, value]): ProductDetail => ({ label, value })),
  images: [{ key: `products/${row.slug}` as Product["images"][number]["key"], alt }],
  isNewArrival: true,
  isBestSeller: false,
  inStock: true,
}));
