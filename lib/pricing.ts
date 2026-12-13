export const FREE_SHIPPING_MIN = 499;
/** Demo fee, charged only below the free-shipping minimum (no current product is that cheap). */
export const SHIPPING_FEE = 49;
export const PREPAID_DISCOUNT = 50;
export const MAX_QTY = 10;

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatINR = (rupees: number) => inr.format(rupees);

export const discountPercent = (price: number, mrp: number) =>
  mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

export type PaymentMethod = "cod" | "online";

/** One calculation for the cart, the checkout summary and the server's re-pricing. */
export function orderTotals(
  lines: ReadonlyArray<{ price: number; mrp: number; qty: number }>,
  payment: PaymentMethod = "cod",
) {
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const savings = lines.reduce((sum, l) => sum + (l.mrp - l.price) * l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const prepaidDiscount = payment === "online" && subtotal > 0 ? PREPAID_DISCOUNT : 0;
  return {
    itemCount,
    subtotal,
    savings,
    shipping,
    prepaidDiscount,
    total: subtotal + shipping - prepaidDiscount,
  };
}
