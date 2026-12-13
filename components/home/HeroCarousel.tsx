import { HERO_SLIDES } from "@/lib/site";
import { CarouselController } from "./CarouselController";
import { HeroSlide } from "./HeroSlide";

/** Server component: decorations + server-rendered slides; CarouselController adds behaviour. */
export function HeroCarousel() {
  return (
    <section
      aria-label="Featured collections"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden bg-petal-mist"
    >
      {/* Desktop: soft watercolour blush glow + faint botanical line-art */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 hidden size-[420px] rounded-full bg-blush-pink/30 blur-3xl lg:block"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        fill="none"
        className="pointer-events-none absolute bottom-4 left-6 z-10 hidden size-52 opacity-[0.08] lg:block"
      >
        <path
          d="M25 175C48 135 76 102 115 82M115 82C92 80 72 92 58 112M115 82C118 58 134 38 158 28M115 82L152 128"
          stroke="#C2187A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M72 132C88 136 106 130 120 116"
          stroke="#C9A46A"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      {/* Mobile: faint botanical line-art top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        fill="none"
        className="pointer-events-none absolute top-3 right-3 z-10 size-36 opacity-[0.08] lg:hidden"
      >
        <path
          d="M140 20C105 28 76 58 64 96M64 96C88 86 108 66 118 42M64 96C48 76 42 54 46 32M64 96L36 138"
          stroke="#C2187A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M98 62C115 62 132 52 142 38"
          stroke="#C9A46A"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      <CarouselController names={HERO_SLIDES.map((s) => s.name)}>
        {HERO_SLIDES.map((slide, i) => (
          <HeroSlide key={slide.id} slide={slide} index={i} total={HERO_SLIDES.length} />
        ))}
      </CarouselController>
    </section>
  );
}
