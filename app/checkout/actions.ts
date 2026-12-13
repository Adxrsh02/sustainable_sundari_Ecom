"use server";

import { priceItems, type OrderItem } from "@/lib/order";
import { createPayment } from "@/lib/payments";
import { orderTotals, type PaymentMethod } from "@/lib/pricing";
import { validateCheckout, type CheckoutErrors, type CheckoutValues } from "@/lib/validation";

export type PlaceOrderResult =
  { ok: true; url: string } | { ok: false; errors?: CheckoutErrors; message?: string };

/** Demo: validates and re-prices on the server. No order is stored and no money is taken. */
export async function placeOrder(input: {
  values: CheckoutValues;
  payment: PaymentMethod;
  items: OrderItem[];
}): Promise<PlaceOrderResult> {
  // Server actions accept direct requests, so treat the whole input as untrusted.
  const errors = validateCheckout(input?.values ?? ({} as CheckoutValues));
  if (Object.keys(errors).length) return { ok: false, errors };

  const payment: PaymentMethod = input.payment === "online" ? "online" : "cod";
  const items = Array.isArray(input.items) ? input.items.slice(0, 50) : [];
  const lines = await priceItems(items);
  if (!lines) {
    return {
      ok: false,
      message: "Something in your cart is no longer available. Please review it.",
    };
  }

  const { total } = orderTotals(
    lines.map((l) => ({ price: l.product.price, mrp: l.product.mrp, qty: l.qty })),
    payment,
  );
  const orderId = `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  await createPayment({ orderId, amountPaise: total * 100, method: payment });

  // The confirmation page re-prices from these; no personal details go in the URL.
  const query = new URLSearchParams({
    order: orderId,
    pay: payment,
    items: lines.map((l) => `${l.product.slug}:${l.qty}`).join(","),
  });
  return { ok: true, url: `/checkout/confirmation?${query}` };
}
