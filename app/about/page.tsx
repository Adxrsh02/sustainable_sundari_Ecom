import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sustainable Sundari by Sayra: jewellery that feels like YOU. Strong, real, beautiful.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <ComingSoon
      title="About"
      blurb="Sustainable Sundari by Sayra: jewellery that feels like YOU. Strong, real, beautiful."
    />
  );
}
