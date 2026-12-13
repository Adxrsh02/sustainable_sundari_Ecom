import Link from "next/link";

/** Placeholder body for routes that exist so navigation works, until their real pages are built. */
export function ComingSoon({ title, blurb }: { title: string; blurb: string }) {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-[1440px] flex-col items-start justify-center gap-4 bg-petal-mist px-5 py-section lg:px-page-margin-desktop">
      <span className="font-script text-script-accent leading-none text-primary-magenta">
        coming soon
      </span>
      <h1 className="font-headline text-headline-lg-mobile text-deep-berry lg:text-headline-lg">
        {title}
      </h1>
      <p className="max-w-prose font-body text-body-lg text-ink-black">{blurb}</p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary-magenta px-6 py-2.5 font-body text-label-lg text-on-primary-magenta transition-colors duration-200 ease-out hover:bg-deep-berry"
      >
        Back to Home
      </Link>
    </section>
  );
}
