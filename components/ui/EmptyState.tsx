import Link from "next/link";
import type { ReactNode } from "react";
import { primaryButton } from "./buttonClass";

export function EmptyState({
  title,
  children,
  href = "/new-arrivals",
  cta = "Continue shopping",
  onNavigate,
}: {
  title: string;
  children?: ReactNode;
  href?: string;
  cta?: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
      <span aria-hidden="true" className="h-px w-10 bg-champagne-gold" />
      <p className="font-headline text-headline-md text-deep-berry">{title}</p>
      {children && <p className="max-w-sm font-body text-body-md text-muted-plum">{children}</p>}
      <Link href={href} onClick={onNavigate} className={`${primaryButton} mt-2`}>
        {cta}
      </Link>
    </div>
  );
}
