import Link from "next/link";

export function CollectionBanner({
  kicker,
  title,
  accent,
  blurb,
  count,
}: {
  kicker: string;
  title: string;
  accent: string;
  blurb?: string;
  count?: number;
}) {
  return (
    <div className="relative overflow-hidden border-b border-rose-hairline bg-petal-mist">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-blush-pink/40 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-[1248px] flex-col items-center gap-2 px-4 py-8 text-center lg:py-12">
        <nav aria-label="Breadcrumb" className="font-body text-label-md text-muted-plum">
          <Link href="/" className="inline-flex min-h-11 items-center hover:text-primary-magenta">
            Home
          </Link>
          <span aria-hidden="true" className="px-2">
            /
          </span>
          <span aria-current="page">{title}</span>
        </nav>
        <div className="inline-flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-champagne-gold" />
          <p className="font-body text-label-caps text-primary-magenta uppercase">{kicker}</p>
          <span aria-hidden="true" className="h-px w-10 bg-champagne-gold" />
        </div>
        <h1 className="font-headline text-headline-lg-mobile text-balance text-deep-berry lg:text-headline-lg">
          {title}
        </h1>
        <p className="font-script text-script-accent leading-none text-primary-magenta">{accent}</p>
        {blurb && (
          <p className="max-w-xl font-body text-body-md text-pretty text-muted-plum lg:text-body-lg">
            {blurb}
          </p>
        )}
        {count !== undefined && (
          <p className="font-body text-label-md text-subtle-rose">
            {count} {count === 1 ? "piece" : "pieces"}
          </p>
        )}
      </div>
    </div>
  );
}
