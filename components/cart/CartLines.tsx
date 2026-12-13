import Link from "next/link";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { PriceTag } from "@/components/product/PriceTag";
import { Thumb } from "@/components/product/Thumb";
import { MAX_QTY } from "@/lib/pricing";
import { removeFromCart, setQty, type CartLine } from "@/lib/store";

const stepper =
  "inline-flex size-11 items-center justify-center rounded-full text-ink-black hover:bg-petal-mist disabled:opacity-40";

export function CartLines({ lines, onNavigate }: { lines: CartLine[]; onNavigate?: () => void }) {
  return (
    <ul className="divide-y divide-rose-hairline">
      {lines.map(({ product, qty }) => (
        <li key={product.slug} className="flex gap-3 py-4">
          <Link
            href={`/products/${product.slug}`}
            onClick={onNavigate}
            tabIndex={-1}
            aria-hidden="true"
            className="w-20 shrink-0"
          >
            <Thumb
              thumb={product.thumb}
              sizes="80px"
              alt=""
              className="block aspect-[4/5] overflow-hidden rounded-sm border border-blush-pink"
            />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Link
              href={`/products/${product.slug}`}
              onClick={onNavigate}
              className="flex min-h-11 items-center font-headline text-body-lg text-ink-black hover:text-primary-magenta"
            >
              {product.name}
            </Link>
            <PriceTag price={product.price} mrp={product.mrp} />
            <div className="flex items-center justify-between gap-2">
              <div
                role="group"
                aria-label={`Quantity of ${product.name}`}
                className="inline-flex items-center rounded-full border border-blush-border"
              >
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${product.name}`}
                  disabled={qty <= 1}
                  onClick={() => setQty(product.slug, qty - 1)}
                  className={stepper}
                >
                  <MinusIcon size={18} />
                </button>
                <span className="min-w-6 text-center font-body text-body-lg tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${product.name}`}
                  disabled={qty >= MAX_QTY}
                  onClick={() => setQty(product.slug, qty + 1)}
                  className={stepper}
                >
                  <PlusIcon size={18} />
                </button>
              </div>
              <button
                type="button"
                aria-label={`Remove ${product.name}`}
                onClick={() => removeFromCart(product.slug)}
                className={`${stepper} text-subtle-rose hover:text-primary-magenta`}
              >
                <TrashIcon size={20} />
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
