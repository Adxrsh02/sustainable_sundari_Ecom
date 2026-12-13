import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Rings",
  description: "Rings with a little sparkle for every mood and occasion.",
  alternates: { canonical: "/rings" },
};

export default function Page() {
  return (
    <ComingSoon title="Rings" blurb="Rings with a little sparkle for every mood and occasion." />
  );
}
