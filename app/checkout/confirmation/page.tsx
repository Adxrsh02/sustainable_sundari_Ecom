import type { Metadata } from "next";
import Link from "next/link";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { primaryButton } from "@/components/ui/buttonClass";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeading } from "@/components/ui/PageHeading";
import { priceItems } from "@/lib/order";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false },
};

const one = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

export default async function Page({ searchParams }: PageProps<"/checkout/confirmation">) {
  const params = await searchParams;
  const orderId = one(params.order);
  const payment = one(params.pay) === "online" ? "online" : "cod";
  const items = one(params.items)
    .split(",")
    .slice(0, 50)
    .map((pair) => {
      const [slug = "", qty] = pair.split(":");
      return { slug, qty: Number(qty) };
    });
  const lines = /^DEMO-[0-9A-F]{8}$/.test(orderId) ? await priceItems(items) : null;

  if (!lines) {
    return (
      <div className="min-h-[60vh]">
        <PageHeading title="Order Confirmation" accent="hmm" />
        <EmptyState title="We couldn't find that order">
          Demo orders are not stored. Start again from your cart.
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-[34rem] flex-col gap-5 px-4 pb-16 text-center">
      <PageHeading title="Thank You" accent="sparkle on the way" />
      <div className="rounded-lg border border-champagne-gold/60 bg-ivory-white p-4">
        <p className="font-headline text-headline-md text-deep-berry">Demo: payments coming soon</p>
        <p className="mt-2 font-body text-body-md text-muted-plum">
          This was a practice checkout. No money was taken and nothing will be shipped.
        </p>
        <p className="mt-2 font-body text-label-lg text-ink-black">
          Reference {orderId} · {payment === "online" ? "Online payment" : "Cash on Delivery"}
        </p>
      </div>
      <div className="text-left">
        <OrderSummary lines={lines} payment={payment} />
      </div>
      <Link href="/new-arrivals" className={primaryButton}>
        Continue shopping
      </Link>
    </div>
  );
}
