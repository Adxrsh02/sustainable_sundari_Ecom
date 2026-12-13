import { cx } from "@/lib/cx";
import { discountPercent } from "@/lib/pricing";

export function DiscountPill({
  price,
  mrp,
  className,
}: {
  price: number;
  mrp: number;
  className?: string;
}) {
  const percent = discountPercent(price, mrp);
  if (!percent) return null;
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full bg-deep-berry px-2.5 py-1 font-body text-label-md text-on-deep-berry",
        className,
      )}
    >
      {percent}% OFF
    </span>
  );
}
