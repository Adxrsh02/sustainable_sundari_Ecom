"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "@/components/icons";
import { cx } from "@/lib/cx";

const AUTOPLAY_MS = 5000;
const WRAP_FADE_MS = 200;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );

type Props = { names: readonly string[]; children: ReactNode };

/**
 * The only client part of the hero. Slides are server-rendered children inside a CSS scroll-snap track,
 * so swipe is native. This adds: autoplay (5s, right-to-left), pause on hover / focus / touch / hidden tab,
 * dots, arrows (desktop), ←/→ keys, a pause button (WCAG 2.2.2), and prefers-reduced-motion support.
 * Any manual navigation stops autoplay for good.
 */
export function CarouselController({ names, children }: Props) {
  const total = names.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const userScrolling = useRef(false);
  const reduced = useReducedMotion();

  const autoplay = playing && !reduced;
  const held = hovered || focused || touching || tabHidden;

  const slides = useCallback(
    () => Array.from(trackRef.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? []),
    [],
  );

  // Which slide is in view, whatever moved it (autoplay, swipe, keys, resize).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setActive(Number((e.target as HTMLElement).dataset.slide));
          if (userScrolling.current) setPlaying(false);
        }
      },
      { root: track, threshold: 0.6 },
    );
    slides().forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [slides]);

  // Reflect active slide on the server-rendered slides: Ken Burns + keep off-screen CTAs out of tab order.
  useEffect(() => {
    slides().forEach((s, i) => {
      s.dataset.active = String(i === active);
      s.inert = i !== active;
    });
  }, [active, slides]);

  // Detect user-driven scrolling (swipe / trackpad) so it counts as manual navigation.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let touchActive = false;
    let wheelAt = 0;
    const onTouchStart = () => (touchActive = true);
    const onTouchEnd = () => (touchActive = false);
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) wheelAt = performance.now();
    };
    // Only scrolls that happen during a touch / horizontal wheel count as user navigation (taps don't).
    const onScroll = () => {
      if (touchActive || performance.now() - wheelAt < 200) userScrolling.current = true;
    };
    const onScrollEnd = () => (userScrolling.current = false);
    track.addEventListener("touchstart", onTouchStart, { passive: true });
    track.addEventListener("touchend", onTouchEnd, { passive: true });
    track.addEventListener("touchcancel", onTouchEnd, { passive: true });
    track.addEventListener("wheel", onWheel, { passive: true });
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("scrollend", onScrollEnd);
    return () => {
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchend", onTouchEnd);
      track.removeEventListener("touchcancel", onTouchEnd);
      track.removeEventListener("wheel", onWheel);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", onScrollEnd);
    };
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // After the page has loaded, fetch the remaining slide images so autoplay never reveals a blank slide.
  useEffect(() => {
    const warm = () => {
      const run = () =>
        trackRef.current
          ?.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')
          .forEach((img) => (img.loading = "eager"));
      if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 4000 });
      else window.setTimeout(run, 2000);
    };
    if (document.readyState === "complete") warm();
    else window.addEventListener("load", warm, { once: true });
    return () => window.removeEventListener("load", warm);
  }, []);

  const go = useCallback(
    (target: number, opts: { auto?: boolean } = {}) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (target + total) % total;
      const wrapping = opts.auto && next === 0 && active === total - 1;
      if (wrapping && !reduced) {
        // Fade + instant jump so the motion never runs backwards.
        track.style.transition = `opacity ${WRAP_FADE_MS}ms ease-out`;
        track.style.opacity = "0";
        window.setTimeout(() => {
          track.scrollTo({ left: 0, behavior: "instant" });
          track.style.opacity = "1";
        }, WRAP_FADE_MS);
        return;
      }
      track.scrollTo({
        left: next * track.clientWidth,
        behavior: reduced ? "instant" : "smooth",
      });
    },
    [active, total, reduced],
  );

  const manual = (target: number) => {
    setPlaying(false);
    go(target);
  };

  // Autoplay: one timer per slide, restarted whenever the active slide changes.
  useEffect(() => {
    if (!autoplay || held) return;
    const t = window.setTimeout(() => go(active + 1, { auto: true }), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [autoplay, held, active, go]);

  return (
    <div
      className="relative mx-auto w-full max-w-[1440px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => setTouching(false)}
      onTouchCancel={() => setTouching(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          manual(active + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          manual(active - 1);
        }
      }}
    >
      {/* Visible only on keyboard focus: lets users stop the slideshow without changing the design. */}
      {!reduced && (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="sr-only z-30 inline-flex items-center gap-2 rounded-full bg-ivory-white px-4 py-2 font-body text-label-md text-deep-berry shadow-sm focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
          {playing ? "Pause slideshow" : "Play slideshow"}
        </button>
      )}

      <div
        ref={trackRef}
        aria-live={autoplay && !held ? "off" : "polite"}
        className="no-scrollbar flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain md:aspect-[4/3] lg:aspect-[16/7]"
      >
        {children}
      </div>

      {/* Pill progress dots (each has a 44px-tall hit area): below the photo on mobile/tablet, overlaid on desktop */}
      <div
        role="group"
        aria-label="Choose slide"
        className="relative z-20 flex items-center px-3 lg:absolute lg:bottom-3.5 lg:left-14 lg:px-0"
      >
        {names.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-label={`Slide ${i + 1}: ${name}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => manual(i)}
            className="group inline-flex h-11 items-center px-2"
          >
            <span
              className={cx(
                "block h-2 rounded-full transition-all duration-200",
                i === active
                  ? "w-7 bg-primary-magenta lg:w-8"
                  : "w-2 bg-blush-border lg:group-hover:bg-deep-berry",
              )}
            />
          </button>
        ))}
      </div>

      {/* Desktop-only thin circular arrows */}
      <div className="absolute right-12 bottom-7 z-20 hidden items-center gap-3 lg:flex">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => manual(active - 1)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-rose-hairline bg-ivory-white text-deep-berry shadow-sm transition-colors duration-200 ease-out hover:border-primary-magenta hover:bg-petal-mist"
        >
          <ChevronLeftIcon />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => manual(active + 1)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-rose-hairline bg-ivory-white text-deep-berry shadow-sm transition-colors duration-200 ease-out hover:border-primary-magenta hover:bg-petal-mist"
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
}
