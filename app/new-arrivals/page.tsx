import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The newest pieces from Sustainable Sundari by Sayra.",
  alternates: { canonical: "/new-arrivals" },
};

export default function Page() {
  return (
    <ComingSoon title="New Arrivals" blurb="The newest pieces from Sustainable Sundari by Sayra." />
  );
}
