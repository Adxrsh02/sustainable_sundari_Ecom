#!/usr/bin/env node
/**
 * Image pipeline: images/ (source, committed) -> public/images/ (generated, committed).
 *
 * - Resizes by width only (no crop, aspect ratio kept, never upscales).
 * - Encodes AVIF q55 / WebP q75 / JPEG q80 (mozjpeg, progressive); metadata stripped.
 * - Filenames are kebab-case + content hash so /images/* can be cached `immutable` for a year.
 * - Writes lib/images.generated.ts (dimensions, dominant colour, srcsets) for <Picture>.
 * - Skips work when outputs for the current hash already exist; deletes stale outputs.
 *
 * Usage: pnpm optimize-images        (add --force to re-encode everything)
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "images");
const OUT = path.join(ROOT, "public", "images");
const MANIFEST = path.join(ROOT, "lib", "images.generated.ts");
const FORCE = process.argv.includes("--force");

const Q = {
  avif: { quality: 55, effort: 6 },
  webp: { quality: 75, effort: 5 },
  jpg: { quality: 80, mozjpeg: true, progressive: true },
};
const PHOTO_FORMATS = ["avif", "webp", "jpg"];

/** @type {Array<{key:string, src:string, dir:string, name:string, widths:number[], formats:string[]}>} */
const RESPONSIVE = [
  // Hero art direction: 4:3 desktop/tablet (>=768px) and 4:5 mobile (<768px) crops of each slide.
  ...[
    ["festive-edit", "festive", "festive-edit-saree-gemstone-necklace"],
    ["everyday-elegance", "daily", "everyday-elegance-layered-gold-chains"],
    ["gift-her-sparkle", "gifts", "gift-her-sparkle-jewellery-box"],
  ].flatMap(([key, file, name]) => [
    {
      key: `hero/${key}`,
      src: `hero/hero-${file}-desktop.png.png`,
      dir: "hero",
      name: `hero-${name}-desktop`,
      widths: [800, 1200, 1600, 2400],
      formats: PHOTO_FORMATS,
    },
    {
      key: `hero/${key}-mobile`,
      src: `hero/hero-${file}-mobile.png.png`,
      dir: "hero",
      name: `hero-${name}-mobile`,
      widths: [400, 800, 1080],
      formats: PHOTO_FORMATS,
    },
  ]),
  // Category photos (square). Chips render at 54 CSS px. "Shop by Collection" crops them to 3:4,
  // so they render as wide as the card is tall (up to 360 CSS px).
  ...[
    ["necklaces", "necklaces-gold-pink-heart-pendant"],
    ["earrings", "earrings-pearl-pink-drop"],
    ["bracelets", "bracelets-gold-bangle-chain"],
    ["rings", "rings-pink-stone-gold-band"],
    ["new-in", "new-in-jewellery-gift-set"],
  ].map(([c, name]) => ({
    key: `categories/${c}`,
    src: `categories/category-${c}.png.png`,
    dir: "categories",
    name: `category-${name}`,
    widths: [160, 320, 480, 720],
    formats: PHOTO_FORMATS,
  })),
  // Product photos (about 4:5), one folder per product. 200w serves cart/search thumbnails, 600w the home carousel on phones.
  ...[
    ["everheart-necklace", "Everheart Necklace"],
    ["aura-ear-stack", "Aura Ear Stack"],
    ["golden-kada-edit", "Golden Kada Edit"],
    ["pear-leaf-earrings", "Pear Leaf Earrings"],
    ["ocean-whisper-charm-necklace", "Ocean Whisper Charm Necklace"],
    ["golden-flutter-charm-ring", "Golden Flutter Charm Ring"],
    ["luna-drop-lariat-necklace", "Luna Drop Lariat Necklace"],
    ["aurora-glow-ring", "Aurora Glow Ring"],
  ].map(([slug, file]) => ({
    key: `products/${slug}`,
    src: `Items/${file}.avif`,
    dir: `products/${slug}`,
    name: slug,
    widths: [200, 400, 600, 800, 1200],
    formats: PHOTO_FORMATS,
  })),
  {
    key: "brand/logo",
    src: "Sustainable_Sundari_logo.jpg",
    dir: "brand",
    name: "sustainable-sundari-by-sayra-logo",
    widths: [400, 800],
    formats: ["webp", "jpg"],
  },
];

const LOGO_SRC = "Sustainable_Sundari_logo.jpg";

const hashOf = (buf, settings) =>
  createHash("sha256").update(buf).update(JSON.stringify(settings)).digest("hex").slice(0, 8);

function encode(pipeline, format) {
  if (format === "avif") return pipeline.avif(Q.avif);
  if (format === "webp") return pipeline.webp(Q.webp);
  if (format === "jpg") return pipeline.jpeg(Q.jpg);
  if (format === "png") return pipeline.png({ compressionLevel: 9, palette: false });
  throw new Error(`Unknown format ${format}`);
}

const toHex = ({ r, g, b }) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");

const expected = new Set();
const manifest = {};
let encoded = 0;

for (const item of RESPONSIVE) {
  const input = await readFile(path.join(SRC, item.src));
  const base = sharp(input).rotate(); // honour EXIF orientation
  const meta = await base.metadata();
  const srcW = meta.autoOrient?.width ?? meta.width;
  const srcH = meta.autoOrient?.height ?? meta.height;
  const { dominant } = await sharp(input).rotate().stats();

  const hash = hashOf(input, { w: item.widths, f: item.formats, Q });
  // Never upscale: drop widths above the source; keep the source width if every target is larger.
  let widths = item.widths.filter((w) => w <= srcW);
  if (widths.length === 0 || (widths.at(-1) < srcW && item.widths.some((w) => w > srcW))) {
    widths = [...widths, srcW];
  }

  const dir = path.join(OUT, item.dir);
  await mkdir(dir, { recursive: true });
  const entry = {
    width: widths.at(-1),
    height: Math.round((srcH / srcW) * widths.at(-1)),
    dominant: toHex(dominant),
  };

  for (const format of item.formats) {
    entry[format] = [];
    for (const w of widths) {
      const file = `${item.name}.${hash}-${w}w.${format}`;
      const abs = path.join(dir, file);
      expected.add(abs);
      entry[format].push({ src: `/images/${item.dir}/${file}`, w });
      if (!FORCE && existsSync(abs)) continue;
      await encode(
        sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).toColorspace("srgb"),
        format,
      ).toFile(abs);
      encoded++;
    }
  }
  manifest[item.key] = entry;
}

// Open Graph image (1200x630): logo contained on white (the logo's own background), JPEG.
{
  const input = await readFile(path.join(SRC, LOGO_SRC));
  const hash = hashOf(input, { og: [1200, 630], Q: Q.jpg });
  const file = `sustainable-sundari-by-sayra-og.${hash}.jpg`;
  const abs = path.join(OUT, "brand", file);
  expected.add(abs);
  if (FORCE || !existsSync(abs)) {
    await sharp(input)
      .rotate()
      .resize({ width: 1200, height: 630, fit: "contain", background: "#ffffff" })
      .jpeg(Q.jpg)
      .toFile(abs);
    encoded++;
  }
  manifest["brand/og"] = { width: 1200, height: 630, src: `/images/brand/${file}` };

  // App icons (Next file conventions). Square logo, so a plain resize keeps the full artwork.
  await sharp(input)
    .rotate()
    .resize(192, 192)
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(path.join(ROOT, "app", "icon.png"));
  await sharp(input)
    .rotate()
    .resize(180, 180)
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(path.join(ROOT, "app", "apple-icon.png"));
}

// Remove stale generated files.
let removed = 0;
for (const entry of await readdir(OUT, { withFileTypes: true, recursive: true })) {
  const abs = path.join(entry.parentPath, entry.name);
  if (entry.isFile() && entry.parentPath !== OUT && !expected.has(abs)) {
    await rm(abs);
    removed++;
  }
}

const ts = `// AUTO-GENERATED by scripts/optimize-images.mjs. Do not edit by hand; run \`pnpm optimize-images\`.
export type ImageSource = { readonly src: string; readonly w: number };
export type ResponsiveImage = {
  readonly width: number;
  readonly height: number;
  readonly dominant: string;
  readonly avif?: readonly ImageSource[];
  readonly webp?: readonly ImageSource[];
  readonly jpg?: readonly ImageSource[];
  readonly png?: readonly ImageSource[];
};

export const images = ${JSON.stringify(
  Object.fromEntries(Object.entries(manifest).filter(([k]) => k !== "brand/og")),
  null,
  2,
)} as const satisfies Record<string, ResponsiveImage>;

export type ImageKey = keyof typeof images;

export const ogImage = ${JSON.stringify(manifest["brand/og"], null, 2)} as const;
`;
await writeFile(MANIFEST, ts);

console.log(
  `images: ${encoded} encoded, ${removed} stale removed, ${Object.keys(manifest).length} sources -> lib/images.generated.ts`,
);
