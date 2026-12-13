import type { Metadata } from "next";
import { BrandTagline } from "@/components/home/BrandTagline";
import { CategoryChips } from "@/components/home/CategoryChips";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { NewArrivals } from "@/components/home/NewArrivals";
import { ShopByCollection } from "@/components/home/ShopByCollection";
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
      <ShopByCollection />
      <NewArrivals />
      <BrandTagline />
    </>
  );
}
