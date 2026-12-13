import type { Metadata } from "next";
import CategoryListingView from "@/components/CategoryListingView";

export const metadata: Metadata = {
  title: "Botanical Capsules & Resins — VedaRoot Botanicals",
  description:
    "Pure plant-cellulose vegetarian capsules of Brahmi and high-altitude purified Himalayan Shilajit resin. 100% vegetarian, zero magnesium stearate or binders.",
};

export default function CapsulesCategoryPage() {
  return <CategoryListingView categorySlug="capsules" />;
}
