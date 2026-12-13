"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { NavLinks } from "./NavLinks";
import { iconButtonClass } from "./iconButtonClass";

/**
 * Hamburger + Stitch's slide-down nav panel (below the header row).
 * Accessible: aria-expanded/controls, focus trap, Esc closes and restores focus,
 * closes on outside click and on route change, makes <main> inert and pauses Lenis while open.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const panelId = useId();
  const pathname = usePathname();

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  // Close on route change (React pattern: adjust state while rendering, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (main) main.inert = open;
    window.dispatchEvent(new Event(open ? "lenis:stop" : "lenis:start"));
    if (!open) return;

    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = [
        buttonRef.current,
        ...Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? []),
      ].filter((el): el is HTMLElement => el !== null);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement as HTMLElement | null;
      const inside = current !== null && focusables.includes(current);
      if (e.shiftKey && (current === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) close(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      if (main) main.inert = false;
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={`${iconButtonClass} inline-flex shrink-0 xl:hidden`}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <nav
        ref={panelRef}
        id={panelId}
        aria-label="Mobile navigation"
        hidden={!open}
        data-lenis-prevent
        className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-t border-b border-rose-hairline bg-ivory-white px-4 py-4 shadow-header xl:hidden"
      >
        <NavLinks variant="drawer" onNavigate={() => setOpen(false)} />
      </nav>
    </>
  );
}
