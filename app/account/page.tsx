import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

const BLURB = "Sign in, track orders and save your details. Accounts are on the way.";

export const metadata: Metadata = {
  title: "My Account",
  description: BLURB,
  alternates: { canonical: "/account" },
  robots: { index: false },
};

export default function Page() {
  return <ComingSoon title="My Account" blurb={BLURB} />;
}
