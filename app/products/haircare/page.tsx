import type { Metadata } from "next";
import CategoryListingView from "@/components/CategoryListingView";

export const metadata: Metadata = {
  title: "Botanical Hair Care — Traditional Taila & Cleansers | VedaRoot",
  description:
    "Decocted wild Amla hair oil, Bhringraj scalp elixirs, and Shikakai herbal cleansers. Free from mineral oils, parabens, and synthetic silicones.",
};

export default function HaircareCategoryPage() {
  return <CategoryListingView categorySlug="haircare" />;
}
