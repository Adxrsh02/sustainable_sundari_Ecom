import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Earrings",
  description: "Lightweight earrings, from dainty huggies to statement jhumkas.",
  alternates: { canonical: "/earrings" },
};

export default function Page() {
  return (
    <ComingSoon
      title="Earrings"
      blurb="Lightweight earrings, from dainty huggies to statement jhumkas."
    />
  );
}
