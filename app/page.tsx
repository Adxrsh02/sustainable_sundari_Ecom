import type { Metadata } from "next";
import { BrandTagline } from "@/components/home/BrandTagline";
import { CategoryChips } from "@/components/home/CategoryChips";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { TrustStrip } from "@/components/home/TrustStrip";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <CategoryChips />
      <HeroCarousel />
      <TrustStrip />
      <BrandTagline />
    </>
  );
}
