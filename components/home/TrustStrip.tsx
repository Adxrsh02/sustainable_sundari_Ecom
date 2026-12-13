import { Fragment } from "react";
import {
  AutorenewIcon,
  LocalShippingIcon,
  PaymentsIcon,
  VerifiedUserIcon,
} from "@/components/icons";
import { TRUST_ITEMS, type TrustIconName } from "@/lib/site";

const ICONS: Record<TrustIconName, typeof LocalShippingIcon> = {
  shipping: LocalShippingIcon,
  returns: AutorenewIcon,
  skin: VerifiedUserIcon,
  cod: PaymentsIcon,
};

/** Mobile: horizontal scroll row with gold hairline separators. Desktop: 4-column grid. */
export function TrustStrip() {
  return (
    <section
      aria-label="Brand promises"
      className="border-y border-rose-hairline bg-petal-mist py-4 lg:py-5"
    >
      <ul className="no-scrollbar flex items-center gap-4 overflow-x-auto px-4 lg:mx-auto lg:grid lg:max-w-[1440px] lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-12">
        {TRUST_ITEMS.map(({ icon, label }, i) => {
          const Icon = ICONS[icon];
          const last = i === TRUST_ITEMS.length - 1;
          return (
            <Fragment key={label}>
              {i > 0 && (
                <li
                  aria-hidden="true"
                  className="h-4 w-px shrink-0 bg-champagne-gold/50 lg:hidden"
                />
              )}
              <li
                className={
                  last
                    ? "flex shrink-0 items-center gap-2.5 lg:justify-center xl:gap-3"
                    : "flex shrink-0 items-center gap-2.5 pr-2 lg:justify-center lg:border-r lg:border-champagne-gold/40 lg:pr-4 xl:gap-3"
                }
              >
                <Icon className="size-5 shrink-0 text-primary-magenta xl:size-[22px]" />
                <span className="font-body text-label-md whitespace-nowrap text-ink-black xl:text-label-lg">
                  {label}
                </span>
              </li>
            </Fragment>
          );
        })}
      </ul>
    </section>
  );
}
