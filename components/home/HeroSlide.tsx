import Link from "next/link";
import type { CSSProperties } from "react";
import { Picture } from "@/components/ui/Picture";
import { cx } from "@/lib/cx";
import type { HeroSlideData } from "@/lib/site";

type Props = { slide: HeroSlideData; index: number; total: number };

const ctaBase =
  "inline-flex min-h-11 items-center justify-center rounded-full py-2.5 font-body text-label-lg transition-colors duration-200 ease-out lg:py-3 xl:px-7";
const ctaVariant = {
  primary: "bg-primary-magenta px-6 text-on-primary-magenta shadow-sm hover:bg-deep-berry",
  secondary:
    "border border-deep-berry bg-ivory-white px-5 text-deep-berry hover:bg-petal-mist lg:hover:bg-blush-pink/40",
};

/**
 * One hero slide, one DOM for both layouts:
 *  - < 768: full-width 4:5 crop, copy over a blush gradient bottom-left, full-width stacked buttons
 *  - 768-1023: 4:3 crop in a 4:3 frame, buttons side by side
 *  - >= lg: 12-col grid, copy 5 cols left, photo 7 cols right in a rounded card (Stitch desktop 1440)
 * Only the first slide carries the page <h1>.
 */
export function HeroSlide({ slide, index, total }: Props) {
  const Heading = index === 0 ? "h1" : "h2";
  const focus = { "--focus": slide.focus } as CSSProperties;

  return (
    <article
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${slide.name}`}
      data-slide={index}
      data-active={index === 0 ? "true" : "false"}
      inert={index !== 0}
      className="group/slide relative h-full w-full shrink-0 snap-start snap-always overflow-hidden lg:grid lg:grid-cols-12 lg:grid-rows-1 lg:items-stretch"
    >
      {/* Photo */}
      <div className="absolute inset-0 lg:relative lg:inset-auto lg:order-2 lg:col-span-7 lg:p-6 lg:pl-0">
        <div className="size-full overflow-hidden lg:rounded-xl lg:shadow-card">
          <Picture
            image={slide.image}
            mobileImage={slide.mobileImage}
            alt={slide.alt}
            sizes="(min-width: 1440px) 792px, (min-width: 1024px) 57vw, 100vw"
            priority={index === 0}
            pictureClassName="block size-full"
            className="size-full object-cover motion-safe:group-data-[active=true]/slide:animate-ken-burns lg:[object-position:var(--focus)]"
            style={focus}
          />
        </div>
      </div>

      {/* Soft blush-to-transparent gradient (below lg). Kept as low as the copy allows so the
          jewellery stays visible; slides with two stacked buttons need a taller fade. */}
      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-0 bg-linear-to-t from-petal-mist to-transparent lg:hidden",
          slide.ctas.length > 1
            ? "from-10% via-petal-mist/80 via-42% to-64%"
            : "from-15% via-petal-mist/80 via-30% to-48%",
        )}
      />

      {/* Copy */}
      <div className="absolute inset-x-0 bottom-0 px-5 pb-3 md:pb-6 lg:relative lg:inset-auto lg:order-1 lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:py-12 lg:pr-6 lg:pl-16 xl:pr-8">
        <div className="flex flex-col items-start gap-2 md:max-w-md lg:max-w-none lg:gap-4">
          <div className="inline-flex items-center gap-3">
            {slide.script ? (
              <>
                <span className="font-script text-script-accent leading-none text-primary-magenta">
                  {slide.script}
                </span>
                <span aria-hidden="true" className="hidden h-px w-10 bg-champagne-gold lg:block" />
                <span className="hidden font-body text-label-caps text-deep-berry uppercase lg:inline">
                  {slide.kicker}
                </span>
              </>
            ) : (
              <>
                <span className="font-body text-label-caps text-primary-magenta uppercase">
                  {slide.kicker}
                </span>
                <span aria-hidden="true" className="hidden h-px w-10 bg-champagne-gold lg:block" />
              </>
            )}
          </div>

          <Heading className="font-headline text-display-lg-mobile text-balance text-deep-berry lg:text-headline-lg xl:text-display-lg">
            {slide.title}
          </Heading>

          <p className="max-w-prose font-body text-body-md text-pretty text-ink-black lg:max-w-md lg:text-body-lg">
            {slide.body}
          </p>

          <div className="flex w-full flex-col gap-2.5 pt-1 md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-3 lg:pt-2 xl:gap-4">
            {slide.ctas.map((cta) => (
              <Link
                key={cta.label}
                href={cta.href}
                className={cx(ctaBase, ctaVariant[cta.variant])}
              >
                {cta.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
