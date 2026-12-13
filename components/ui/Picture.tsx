import type { CSSProperties } from "react";
import { preload } from "react-dom";
import {
  images,
  type ImageKey,
  type ImageSource,
  type ResponsiveImage,
} from "@/lib/images.generated";

/** Viewport split for art direction: below this width the `mobileImage` crop is used. */
const MOBILE_MEDIA = "(max-width: 767px)";
const DESKTOP_MEDIA = "(min-width: 768px)";

type PictureProps = {
  image: ImageKey;
  /** Optional different crop for <768px (art direction). */
  mobileImage?: ImageKey;
  alt: string;
  /** The `sizes` attribute: how wide the image renders at each breakpoint. */
  sizes: string;
  /** `sizes` for the mobile crop. */
  mobileSizes?: string;
  /** LCP image: eager + fetchpriority=high + <link rel=preload> in <head>. */
  priority?: boolean;
  /** Above the fold but not the LCP: load eagerly without raising priority or preloading. */
  eager?: boolean;
  className?: string;
  pictureClassName?: string;
  style?: CSSProperties;
};

const srcSet = (list: readonly ImageSource[]) => list.map((s) => `${s.src} ${s.w}w`).join(", ");

function preloadImage(img: ResponsiveImage, sizes: string, media?: string) {
  const list = img.avif;
  if (!list) return;
  preload(list.at(-1)!.src, {
    as: "image",
    imageSrcSet: srcSet(list),
    imageSizes: sizes,
    type: "image/avif",
    fetchPriority: "high",
    media,
  });
}

/** `<source>` elements for one crop, best format first. width/height reserve the right ratio. */
function sources(img: ResponsiveImage, sizes: string, media: string | undefined, skipJpg: boolean) {
  const formats = [
    ["image/avif", img.avif],
    ["image/webp", img.webp],
    ...(skipJpg ? [] : [["image/jpeg", img.jpg] as const]),
  ] as const;
  return formats.map(
    ([type, list]) =>
      list && (
        <source
          key={`${media}-${type}`}
          media={media}
          type={type}
          srcSet={srcSet(list)}
          sizes={sizes}
          width={img.width}
          height={img.height}
        />
      ),
  );
}

/**
 * Server component. Renders pre-built AVIF/WebP/JPEG from scripts/optimize-images.mjs.
 * Used instead of next/image because Next's optimizer does not run on Cloudflare Workers.
 * Always emits intrinsic width/height so the browser reserves space (no CLS).
 */
export function Picture({
  image,
  mobileImage,
  alt,
  sizes,
  mobileSizes = "100vw",
  priority = false,
  eager = false,
  className,
  pictureClassName,
  style,
}: PictureProps) {
  const img: ResponsiveImage = images[image];
  const mobile: ResponsiveImage | undefined = mobileImage ? images[mobileImage] : undefined;
  const fallbackList = img.jpg ?? img.webp!;
  const fallback = fallbackList.at(-1)!;

  if (priority) {
    if (mobile) preloadImage(mobile, mobileSizes, MOBILE_MEDIA);
    preloadImage(img, sizes, mobile ? DESKTOP_MEDIA : undefined);
  }

  return (
    <picture className={pictureClassName}>
      {mobile && sources(mobile, mobileSizes, MOBILE_MEDIA, false)}
      {/* The <img> itself is the desktop JPEG (or WebP) fallback. */}
      {sources({ ...img, webp: img.jpg ? img.webp : undefined }, sizes, undefined, true)}
      <img
        src={fallback.src}
        srcSet={srcSet(fallbackList)}
        sizes={sizes}
        width={img.width}
        height={img.height}
        alt={alt}
        loading={priority || eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : eager ? "low" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={className}
        style={{ backgroundColor: img.dominant, ...style }}
      />
    </picture>
  );
}
