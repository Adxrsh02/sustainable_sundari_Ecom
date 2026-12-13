import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { cx } from "@/lib/cx";
import { CATEGORIES } from "@/lib/site";

/** Chips fully visible on a 360px screen load eagerly; the rest stay lazy. */
const ABOVE_FOLD = 4;

/** Mobile/tablet round category chips (Stitch shows them only below the desktop layout). */
export function CategoryChips() {
  return (
    <section
      aria-label="Jewellery categories"
      className="border-b border-rose-hairline bg-ivory-white py-2.5 lg:hidden"
    >
      {/* py-1 gives the focus ring and hover scale room inside the scroll container. */}
      <ul className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 items-center gap-4 overflow-x-auto px-4 py-1">
        {CATEGORIES.map((category, i) => (
          <li key={category.href} className="shrink-0 snap-start">
            <Link href={category.href} className="group flex flex-col items-center gap-1.5">
              <span className="block size-16 overflow-hidden rounded-full border border-champagne-gold/50 bg-blush-pink p-1 transition-transform duration-200 group-hover:scale-105">
                <Picture
                  image={category.image}
                  alt={category.alt}
                  sizes="54px"
                  eager={i < ABOVE_FOLD}
                  pictureClassName="block size-full"
                  className="size-full rounded-full object-cover"
                />
              </span>
              <span
                className={cx(
                  "font-body text-label-md",
                  category.highlight ? "text-deep-berry" : "text-ink-black",
                )}
              >
                {category.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
