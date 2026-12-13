import type { Metadata } from "next";
import CategoryListingView from "@/components/CategoryListingView";

export const metadata: Metadata = {
  title: "All Botanical Products — VedaRoot Botanicals",
  description:
    "Explore our complete catalog of single-origin Ayurvedic herbal powders, vegetarian capsules, wildcrafted resins, therapeutic hair oils, and botanical personal care.",
};

export default function AllProductsPage() {
  return <CategoryListingView categorySlug="" />;
}
