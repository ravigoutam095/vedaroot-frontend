import type { Metadata } from "next";
import CategoryListingView from "@/components/CategoryListingView";

export const metadata: Metadata = {
  title: "Shilajit & Synergistic Combos — VedaRoot Botanicals",
  description:
    "Purified Himalayan Shilajit resin and curated multi-herb daily ritual pairings designed to harmonize vitality, immunity, and restorative balance.",
};

export default function CombosCategoryPage() {
  return <CategoryListingView categorySlug="combos" />;
}
