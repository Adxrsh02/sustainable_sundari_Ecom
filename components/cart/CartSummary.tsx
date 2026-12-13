import Link from "next/link";
import { primaryButton } from "@/components/ui/buttonClass";
import { FREE_SHIPPING_MIN, formatINR, orderTotals } from "@/lib/pricing";
import type { CartLine } from "@/lib/store";

function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const left = Math.max(0, FREE_SHIPPING_MIN - subtotal);
  const message = left
    ? `Add ${formatINR(left)} more for free shipping`
    : "You've unlocked free shipping";
  return (
    <div className="flex flex-col gap-1.5">
      <p className="font-body text-label-lg text-deep-berry">{message}</p>
      <div
        role="progressbar"
        aria-label="Progress to free shipping"
        aria-valuemin={0}
        aria-valuemax={FREE_SHIPPING_MIN}
        aria-valuenow={Math.min(subtotal, FREE_SHIPPING_MIN)}
        aria-valuetext={message}
        className="h-1.5 overflow-hidden rounded-full bg-blush-pink"
      >
        <div
          className="h-full rounded-full bg-primary-magenta transition-[width] duration-500 ease-silk"
          style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_MIN) * 100)}%` }}
        />
      </div>
    </div>
  );
}

export function CartSummary({ lines, onNavigate }: { lines: CartLine[]; onNavigate?: () => void }) {
  const { subtotal, savings } = orderTotals(
    lines.map((l) => ({ price: l.product.price, mrp: l.product.mrp, qty: l.qty })),
  );
  return (
    <div className="flex flex-col gap-3">
      <FreeShippingBar subtotal={subtotal} />
      <div className="flex items-baseline justify-between font-body text-body-lg text-ink-black">
        <span>Subtotal</span>
        <span className="font-medium">{formatINR(subtotal)}</span>
      </div>
      {savings > 0 && (
        <p className="font-body text-label-lg text-primary-magenta">
          You save {formatINR(savings)}
        </p>
      )}
      <Link href="/checkout" onClick={onNavigate} className={`${primaryButton} w-full`}>
        Checkout
      </Link>
    </div>
  );
}
