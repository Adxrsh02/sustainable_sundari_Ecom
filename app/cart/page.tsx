import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = {
  title: "Your Cart",
  alternates: { canonical: "/cart" },
  robots: { index: false },
};

export default function Page() {
  return (
    <div className="mx-auto min-h-[60vh] max-w-[1088px] px-4 pb-16">
      <PageHeading title="Your Cart" accent="almost yours" />
      <CartView />
    </div>
  );
}
