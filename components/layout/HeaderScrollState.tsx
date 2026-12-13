"use client";

import { useEffect } from "react";

/** Sets data-scrolled on the header once the page scrolls past 8px (IntersectionObserver, no scroll listener). */
export function HeaderScrollState() {
  useEffect(() => {
    const sentinel = document.getElementById("scroll-sentinel");
    const header = document.getElementById("site-header");
    if (!sentinel || !header) return;
    const io = new IntersectionObserver(([entry]) => {
      header.dataset.scrolled = String(!entry.isIntersecting);
    });
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);
  return null;
}
