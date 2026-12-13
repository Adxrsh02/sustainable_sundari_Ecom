import type { Thumb as ThumbData } from "@/lib/types";

/** Small product image for client-rendered lists (cart, wishlist, search). 4:5 box, no shift. */
export function Thumb({
  thumb,
  sizes,
  className,
  alt = thumb.alt,
}: {
  thumb: ThumbData;
  sizes: string;
  className?: string;
  alt?: string;
}) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={thumb.avif} sizes={sizes} />
      <source type="image/webp" srcSet={thumb.webp} sizes={sizes} />
      <img
        src={thumb.src}
        srcSet={thumb.jpg}
        sizes={sizes}
        width={200}
        height={250}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="size-full bg-petal-mist object-cover"
      />
    </picture>
  );
}
