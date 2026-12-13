import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

const DESCRIPTION = "Necklaces, earrings, bracelets and rings, gathered in one place.";

export const metadata: Metadata = {
  title: "Collections",
  description: DESCRIPTION,
  alternates: { canonical: "/collections" },
};

export default function Page() {
  return <ComingSoon title="All Collections" blurb={DESCRIPTION} />;
}
