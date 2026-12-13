"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/**
 * Lenis smooth scrolling for mouse/trackpad users only.
 * - Not loaded at all for prefers-reduced-motion or coarse pointers (touch scrolls natively anyway),
 *   so mobile downloads zero Lenis JS.
 * - Loaded after idle so it never competes with LCP.
 * - Listens for `lenis:stop` / `lenis:start` (used by the mobile menu).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    let lenis: Lenis | undefined;
    let cancelled = false;

    const init = () => {
      import("lenis").then(({ default: LenisCtor }) => {
        if (cancelled) return;
        lenis = new LenisCtor({
          lerp: 0.1,
          autoRaf: true,
          gestureOrientation: "vertical", // horizontal scrollers (carousel, chips) stay native
          anchors: { offset: -88 }, // sticky header height + breathing room
          stopInertiaOnNavigate: true,
        });
      });
    };

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(init, { timeout: 3000 })
      : window.setTimeout(init, 1500);

    const stop = () => lenis?.stop();
    const start = () => lenis?.start();
    window.addEventListener("lenis:stop", stop);
    window.addEventListener("lenis:start", start);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      window.removeEventListener("lenis:stop", stop);
      window.removeEventListener("lenis:start", start);
      lenis?.destroy();
    };
  }, []);

  return null;
}
