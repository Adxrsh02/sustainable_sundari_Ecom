import Link from "next/link";

/**
 * Live-text wordmark exactly as in Stitch (Great Vibes "Sustainable" + Playfair "Sundari" + gold diamond,
 * plus "by Sayra" on desktop). Zero image bytes and crisp at any DPR.
 */
export function Wordmark() {
  return (
    <Link
      href="/"
      className="flex shrink-0 flex-col items-center justify-center py-1 leading-none xl:flex-row xl:items-end xl:gap-2.5"
    >
      <span className="sr-only">Sustainable Sundari by Sayra Home</span>
      <span aria-hidden="true" className="flex flex-col items-center leading-none xl:items-start">
        <span className="-mb-1 font-script text-script-sm text-deep-berry">Sustainable</span>
        <span className="inline-flex items-center gap-1 xl:gap-1.5">
          <span className="font-headline text-headline-md tracking-tight text-primary-magenta">
            Sundari
          </span>
          <svg
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            className="size-2.5 shrink-0 xl:size-[11px]"
          >
            <path
              d="M6 0.5L11.5 6L6 11.5L0.5 6L6 0.5Z"
              stroke="#C9A46A"
              strokeWidth="1.2"
              fill="#FDF1F5"
            />
          </svg>
        </span>
      </span>
      <span
        aria-hidden="true"
        className="hidden pb-0.5 font-script text-script-sm text-subtle-rose xl:inline"
      >
        by Sayra
      </span>
    </Link>
  );
}
