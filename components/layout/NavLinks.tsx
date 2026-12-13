"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";
import { NAV } from "@/lib/site";

type NavLinksProps = {
  variant: "desktop" | "drawer";
  onNavigate?: () => void;
};

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function NavLinks({ variant, onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  if (variant === "desktop") {
    return NAV.map((item) => {
      const active = isActive(pathname, item.href);
      return (
        <Link
          key={item.href}
          href={item.href}
          aria-current={active ? "page" : undefined}
          className={cx(
            "group py-3 font-body text-label-lg transition-colors duration-200",
            active ? "text-primary-magenta" : "text-ink-black hover:text-primary-magenta",
          )}
        >
          {/* Underline lives on the inner span so the padded hit area doesn't move it. */}
          <span className="nav-link" data-active={active || undefined}>
            {item.label}
          </span>
        </Link>
      );
    });
  }

  return NAV.map((item) => {
    const active = isActive(pathname, item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cx(
          "flex min-h-11 items-center rounded-sm px-3 py-2.5 font-body text-label-lg",
          active
            ? "bg-petal-mist text-primary-magenta"
            : "text-ink-black hover:bg-petal-mist hover:text-deep-berry",
        )}
      >
        {item.label}
      </Link>
    );
  });
}
