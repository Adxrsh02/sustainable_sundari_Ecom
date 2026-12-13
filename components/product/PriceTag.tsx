import { cx } from "@/lib/cx";
import { formatINR } from "@/lib/pricing";

export function PriceTag({
  price,
  mrp,
  className,
  size = "md",
}: {
  price: number;
  mrp: number;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <p className={cx("flex flex-wrap items-baseline gap-x-2 font-body", className)}>
      <span className="sr-only">Price</span>
      <span
        className={cx(
          "font-medium text-primary-magenta",
          size === "lg" ? "text-headline-md" : "text-body-lg",
        )}
      >
        {formatINR(price)}
      </span>
      <span className="sr-only">, MRP</span>
      <s className={cx("text-subtle-rose", size === "lg" ? "text-body-lg" : "text-body-md")}>
        {formatINR(mrp)}
      </s>
    </p>
  );
}
