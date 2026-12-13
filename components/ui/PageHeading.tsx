export function PageHeading({ title, accent }: { title: string; accent: string }) {
  return (
    <div className="flex flex-col items-center gap-1 pt-8 pb-6 text-center lg:pt-12">
      <h1 className="font-headline text-headline-lg-mobile text-deep-berry lg:text-headline-lg">
        {title}
      </h1>
      <p className="font-script text-script-accent leading-none text-primary-magenta">{accent}</p>
      <span aria-hidden="true" className="mt-2 h-px w-10 bg-champagne-gold" />
    </div>
  );
}
