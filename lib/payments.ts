// Server only. The one place a payment provider plugs in.
import type { PaymentMethod } from "./pricing";

export type PaymentResult =
  { kind: "cod" } | { kind: "demo-online" } | { kind: "razorpay"; razorpayOrderId: string };

/**
 * Demo: nothing is charged. For Razorpay, create the order here (server side) with the amount in
 * paise and the key secret from Worker secrets, then return { kind: "razorpay", razorpayOrderId }.
 */
export async function createPayment({
  method,
}: {
  orderId: string;
  amountPaise: number;
  method: PaymentMethod;
}): Promise<PaymentResult> {
  return method === "cod" ? { kind: "cod" } : { kind: "demo-online" };
}
