"use client";

import { useRef, useState, type ReactNode } from "react";
import { CloseIcon, ZoomIcon } from "@/components/icons";
import { useModalDialog } from "@/components/ui/useModalDialog";
import { cx } from "@/lib/cx";

type Props = {
  /** Server-rendered main images, in order. */
  slides: ReactNode[];
  /** Small versions for the thumbnail rail (desktop). */
  thumbs: ReactNode[];
  /** Large files for the zoom view. */
  zoom: ReadonlyArray<{ src: string; alt: string }>;
};

/** Swipe track with dots (mobile), thumbnail rail (desktop), tap to zoom. */
export function Gallery({ slides, thumbs, zoom }: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState<number | null>(null);
  const [magnified, setMagnified] = useState(false);
  const dialog = useModalDialog(zoomed !== null, () => setZoomed(null));
  const many = slides.length > 1;

  const show = (index: number) => {
    const track = trackRef.current;
    track?.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="lg:flex lg:gap-4">
      {many && (
        <div className="hidden w-20 shrink-0 flex-col gap-3 lg:flex">
          {thumbs.map((thumb, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show image ${i + 1}`}
              aria-current={current === i}
              onClick={() => show(i)}
              className={cx(
                "aspect-[4/5] overflow-hidden rounded-sm border-2",
                current === i ? "border-primary-magenta" : "border-blush-pink",
              )}
            >
              {thumb}
            </button>
          ))}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <ul
          ref={trackRef}
          onScroll={(e) => {
            const track = e.currentTarget;
            setCurrent(Math.round(track.scrollLeft / track.clientWidth));
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-lg border border-blush-pink bg-petal-mist"
        >
          {slides.map((slide, i) => (
            <li key={i} className="relative aspect-[4/5] w-full shrink-0 snap-center">
              {slide}
              <button
                type="button"
                aria-label={`Zoom image ${i + 1}`}
                aria-haspopup="dialog"
                onClick={() => {
                  setMagnified(false);
                  setZoomed(i);
                }}
                className="absolute inset-0 cursor-zoom-in focus-visible:-outline-offset-4"
              >
                <span className="absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-full bg-ivory-white/90 text-primary-magenta shadow-xs">
                  <ZoomIcon size={22} />
                </span>
              </button>
            </li>
          ))}
        </ul>

        {many && (
          <div className="flex justify-center lg:hidden">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show image ${i + 1}`}
                aria-current={current === i}
                onClick={() => show(i)}
                className="inline-flex h-11 w-8 items-center justify-center"
              >
                <span
                  className={cx(
                    "h-2 rounded-full transition-all duration-200",
                    current === i ? "w-6 bg-primary-magenta" : "w-2 bg-blush-border",
                  )}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <dialog
        {...dialog}
        aria-label="Zoomed product image"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink-black/95 p-0"
      >
        {zoomed !== null && (
          <>
            <button
              type="button"
              aria-label="Close zoomed image"
              onClick={() => setZoomed(null)}
              className="fixed top-3 right-3 z-10 inline-flex size-11 items-center justify-center rounded-full bg-ivory-white text-ink-black"
            >
              <CloseIcon />
            </button>
            {/* Magnified: the image is twice the screen and pans by scrolling. */}
            <div data-lenis-prevent className="size-full overflow-auto">
              <button
                type="button"
                aria-label={magnified ? "Zoom out" : "Zoom in"}
                aria-pressed={magnified}
                onClick={() => setMagnified((m) => !m)}
                className={cx(
                  "flex items-center justify-center",
                  magnified ? "w-[200%] cursor-zoom-out" : "size-full cursor-zoom-in",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- prebuilt, fetched only on zoom */}
                <img
                  src={zoom[zoomed].src}
                  alt={zoom[zoomed].alt}
                  className={magnified ? "w-full" : "max-h-full max-w-full object-contain"}
                />
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
