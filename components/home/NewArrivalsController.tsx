"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { cx } from "@/lib/cx";

type Props = {
  tabs: ReadonlyArray<{ value: string; label: string }>;
  /** Cards are server-rendered; this only filters and scrolls them. */
  items: ReadonlyArray<{ id: string; category: string; card: ReactNode }>;
};

export function NewArrivalsController({ tabs, items }: Props) {
  const [active, setActive] = useState("all");
  const [filtered, setFiltered] = useState(false); // animate only after the first tab change
  const [edges, setEdges] = useState({ overflow: false, start: true, end: false });
  const trackRef = useRef<HTMLUListElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const visible = items.filter((item) => active === "all" || item.category === active);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const max = track.scrollWidth - track.clientWidth;
      setEdges({
        overflow: max > 1,
        start: track.scrollLeft <= 1,
        end: track.scrollLeft >= max - 1,
      });
    };
    const observer = new ResizeObserver(measure); // also fires once on observe
    observer.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, [active]);

  const select = (value: string) => {
    setActive(value);
    setFiltered(true);
    trackRef.current?.scrollTo({ left: 0 });
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : event.key === "ArrowLeft"
          ? (index + last) % tabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    select(tabs[next].value);
    tabRefs.current[next]?.focus();
  };

  const page = (direction: 1 | -1) =>
    trackRef.current?.scrollBy({
      left: direction * trackRef.current.clientWidth,
      behavior: "smooth",
    });

  const arrow =
    "absolute top-[35%] z-10 hidden size-11 items-center justify-center rounded-full border border-blush-pink bg-ivory-white text-primary-magenta shadow-card disabled:opacity-40 lg:inline-flex";

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="Filter new arrivals by category"
        className="mb-6 no-scrollbar flex gap-2 overflow-x-auto px-4 py-1 md:justify-center lg:mb-8"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.value}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`new-tab-${tab.value}`}
            aria-selected={active === tab.value}
            aria-controls="new-arrivals-panel"
            tabIndex={active === tab.value ? 0 : -1}
            onClick={() => select(tab.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cx(
              "min-h-11 shrink-0 rounded-full border px-5 font-body text-label-lg transition-colors duration-200",
              active === tab.value
                ? "border-primary-magenta bg-primary-magenta text-on-primary-magenta"
                : "border-blush-border bg-ivory-white text-ink-black hover:border-primary-magenta hover:text-primary-magenta",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="new-arrivals-panel"
        aria-labelledby={`new-tab-${active}`}
        className="relative lg:px-6"
      >
        <ul
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-1 md:gap-5 lg:scroll-px-0 lg:gap-6 lg:px-0"
        >
          {visible.map((item) => (
            <li
              // A new key per filter restarts the fade.
              key={`${active}-${item.id}`}
              className={cx(
                "w-[62%] shrink-0 snap-start md:w-[38%] lg:w-[calc((100%-4.5rem)/4)]",
                filtered && "motion-safe:animate-fade-up",
              )}
            >
              {item.card}
            </li>
          ))}
        </ul>
        {visible.length === 0 && (
          <p className="py-10 text-center font-body text-body-md text-muted-plum">
            New pieces are on the way.
          </p>
        )}
        {edges.overflow && (
          <>
            <button
              type="button"
              aria-label="Previous products"
              disabled={edges.start}
              onClick={() => page(-1)}
              className={cx(arrow, "left-1")}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              aria-label="Next products"
              disabled={edges.end}
              onClick={() => page(1)}
              className={cx(arrow, "right-1")}
            >
              <ChevronRightIcon />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
