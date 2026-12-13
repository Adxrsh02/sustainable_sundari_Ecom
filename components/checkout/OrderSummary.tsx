import { Thumb } from "@/components/product/Thumb";
import { formatINR, orderTotals, type PaymentMethod } from "@/lib/pricing";
import type { CartLine } from "@/lib/store";

export function OrderSummary({ lines, payment }: { lines: CartLine[]; payment: PaymentMethod }) {
  const totals = orderTotals(
    lines.map((l) => ({ price: l.product.price, mrp: l.product.mrp, qty: l.qty })),
    payment,
  );
  const row = "flex justify-between gap-3 font-body text-body-md";

  return (
    <div className="rounded-lg border border-blush-pink bg-petal-mist p-4">
      <h2 className="font-headline text-headline-md text-deep-berry">Order Summary</h2>
      <ul className="divide-y divide-rose-hairline">
        {lines.map(({ product, qty }) => (
          <li key={product.slug} className="flex items-center gap-3 py-3">
            <Thumb
              thumb={product.thumb}
              sizes="56px"
              alt=""
              className="block aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-sm"
            />
            <div className="min-w-0 flex-1 font-body">
              <p className="text-body-md text-ink-black">{product.name}</p>
              <p className="text-label-md text-subtle-rose">Qty {qty}</p>
            </div>
            <p className="font-body text-body-md font-medium">{formatINR(product.price * qty)}</p>
          </li>
        ))}
      </ul>
      <dl className="flex flex-col gap-2 border-t border-blush-border pt-3">
        <div className={row}>
          <dt>Subtotal</dt>
          <dd>{formatINR(totals.subtotal)}</dd>
        </div>
        <div className={row}>
          <dt>Shipping</dt>
          <dd>{totals.shipping ? formatINR(totals.shipping) : "Free"}</dd>
        </div>
        {totals.prepaidDiscount > 0 && (
          <div className={`${row} text-primary-magenta`}>
            <dt>Prepaid discount</dt>
            <dd>−{formatINR(totals.prepaidDiscount)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-3 font-body text-body-lg font-medium text-deep-berry">
          <dt>Total</dt>
          <dd>{formatINR(totals.total)}</dd>
        </div>
      </dl>
      {totals.savings > 0 && (
        <p className="pt-2 font-body text-label-lg text-primary-magenta">
          You save {formatINR(totals.savings + totals.prepaidDiscount)}
        </p>
      )}
    </div>
  );
}
