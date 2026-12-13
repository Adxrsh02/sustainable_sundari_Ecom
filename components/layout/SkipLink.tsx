export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only z-[60] rounded-full bg-deep-berry px-5 py-3 font-body text-label-lg text-on-deep-berry focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
    >
      Skip to content
    </a>
  );
}
