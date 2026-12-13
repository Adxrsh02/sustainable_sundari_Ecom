import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = {
  title: "Checkout",
  alternates: { canonical: "/checkout" },
  robots: { index: false },
};

export default function Page() {
  return (
    <div className="mx-auto min-h-[60vh] max-w-[1088px] px-4 pb-16">
      <PageHeading title="Checkout" accent="one last step" />
      <CheckoutForm />
    </div>
  );
}
