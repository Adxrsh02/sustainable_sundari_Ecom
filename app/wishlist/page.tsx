import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/PageHeading";
import { WishlistView } from "@/components/wishlist/WishlistView";

export const metadata: Metadata = {
  title: "Wishlist",
  alternates: { canonical: "/wishlist" },
  robots: { index: false },
};

export default function Page() {
  return (
    <div className="mx-auto min-h-[60vh] max-w-[1248px] px-4 pb-16 lg:px-6">
      <PageHeading title="Your Wishlist" accent="saved with love" />
      <WishlistView />
    </div>
  );
}
