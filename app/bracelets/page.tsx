import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Bracelets",
  description: "Bracelets and kadas that layer beautifully, made to be worn every day.",
  alternates: { canonical: "/bracelets" },
};

export default function Page() {
  return (
    <ComingSoon
      title="Bracelets"
      blurb="Bracelets and kadas that layer beautifully, made to be worn every day."
    />
  );
}
