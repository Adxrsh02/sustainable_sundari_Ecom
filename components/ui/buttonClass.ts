/** Pill buttons. Callers add width/layout classes. */
const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 font-body text-label-lg transition-colors duration-200 ease-out disabled:pointer-events-none disabled:opacity-50";

export const primaryButton = `${base} bg-primary-magenta text-on-primary-magenta hover:bg-deep-berry focus-visible:outline-deep-berry`;
export const outlineButton = `${base} border border-primary-magenta bg-ivory-white text-primary-magenta hover:bg-primary-magenta hover:text-on-primary-magenta focus-visible:outline-deep-berry`;
