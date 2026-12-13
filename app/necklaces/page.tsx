import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Necklaces",
  description: "Skin-safe, anti-tarnish necklaces for festive evenings and everyday wear.",
  alternates: { canonical: "/necklaces" },
};

export default function Page() {
  return (
    <ComingSoon
      title="Necklaces"
      blurb="Skin-safe, anti-tarnish necklaces for festive evenings and everyday wear."
    />
  );
}
