import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { cx } from "@/lib/cx";
import { COLLECTIONS, type Category } from "@/lib/site";

/** The square photo covers a 3:4 card, so it renders as wide as the card is tall. */
const IMAGE_SIZES = "(min-width: 1248px) 360px, calc((100vw - 120px) / 3)";

/** Faint leaf line-art for two opposite corners. */
function Botanical({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      strokeLinecap="round"
      className={cx("pointer-events-none absolute size-56 opacity-[0.06]", className)}
    >
      <path
        d="M20 180C42 130 78 92 128 68M128 68C100 66 78 80 62 104M128 68C132 42 148 22 174 12M128 68L164 118"
        className="stroke-primary-magenta"
        strokeWidth="1.2"
      />
      <path d="M74 126C92 132 112 126 128 110" className="stroke-champagne-gold" strokeWidth="1" />
    </svg>
  );
}

function CollectionCard({ href, label, image, alt, styles }: Category) {
  const count = styles ? `${styles} styles` : null;

  return (
    <Link
      href={href}
      className="group relative block aspect-[3/4] overflow-hidden rounded-lg border border-blush-pink bg-blush-pink shadow-[0_10px_28px_rgba(194,24,122,0.08)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(142,26,92,0.14)] focus-visible:outline-offset-4"
    >
      <Picture
        image={image}
        alt={alt}
        sizes={IMAGE_SIZES}
        pictureClassName="block size-full"
        className="size-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-105"
      />
      {count && (
        <span className="absolute top-4 left-4 z-10 inline-flex items-center rounded-full bg-ivory-white px-3 py-1 font-body text-label-md text-primary-magenta shadow-xs">
          {count}
        </span>
      )}
      <span
        aria-hidden="true"
        className="absolute top-4 right-4 z-10 flex size-8 items-center justify-center rounded-full bg-ivory-white/90 text-champagne-gold opacity-0 shadow-xs transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
      </span>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1 bg-linear-to-t/srgb from-ivory-white via-ivory-white/85 to-transparent px-6 pt-16 pb-6">
        <h3 className="font-headline text-headline-md text-deep-berry">{label}</h3>
        <span className="collection-explore font-body text-label-lg text-primary-magenta">
          Explore →
        </span>
      </div>
    </Link>
  );
}

/** Desktop-only category cards; smaller screens use <CategoryChips /> instead. */
export function ShopByCollection() {
  return (
    <section
      aria-labelledby="collections-heading"
      className="relative hidden overflow-hidden bg-ivory-white py-24 lg:block"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-[360px] w-[640px] -translate-x-1/2 rounded-full bg-blush-pink/25 blur-3xl"
      />
      <Botanical className="top-6 left-6" />
      <Botanical className="right-6 bottom-6 rotate-180" />

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center gap-12 px-6">
        <div className="flex max-w-xl flex-col items-center gap-2.5 text-center">
          <div className="inline-flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-champagne-gold" />
            <p className="font-body text-label-caps text-primary-magenta uppercase">
              Curated for you
            </p>
            <span aria-hidden="true" className="h-px w-10 bg-champagne-gold" />
          </div>
          <h2
            id="collections-heading"
            className="font-headline text-headline-lg text-balance text-deep-berry"
          >
            Shop by Collection
          </h2>
          <span className="-mt-1 font-script text-script-accent leading-none text-primary-magenta">
            find your sparkle
          </span>
          <p className="pt-1 font-body text-body-lg text-pretty text-ink-black/70">
            Handpicked jewellery for every mood, from everyday elegance to festive glow.
          </p>
        </div>

        <ul className="grid w-full grid-cols-4 gap-6">
          {COLLECTIONS.map((category) => (
            <li key={category.href}>
              <CollectionCard {...category} />
            </li>
          ))}
        </ul>

        <div className="pt-2">
          <Link
            href="/collections"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary-magenta bg-ivory-white px-8 py-3 font-body text-label-lg text-primary-magenta transition-colors duration-200 ease-out hover:bg-primary-magenta hover:text-on-primary-magenta focus-visible:outline-deep-berry"
          >
            View All Collections
          </Link>
        </div>
      </div>
    </section>
  );
}
