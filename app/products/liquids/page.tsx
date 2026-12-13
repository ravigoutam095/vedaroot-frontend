import type { Metadata } from "next";
import CategoryListingView from "@/components/CategoryListingView";

export const metadata: Metadata = {
  title: "Liquid Herbal Products — Concentrated Drops & Juices | VedaRoot",
  description:
    "Hydro-extracted sacred Pancha Tulsi drops, wildcrafted Amla juice, and Giloy fresh swaras for daily ritual drops and tonics.",
};

export default function LiquidsCategoryPage() {
  return <CategoryListingView categorySlug="liquids" />;
}
