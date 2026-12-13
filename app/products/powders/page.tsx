import type { Metadata } from "next";
import CategoryListingView from "@/components/CategoryListingView";

export const metadata: Metadata = {
  title: "Herbal Powders — Single-Origin Shade-Dried | VedaRoot Botanicals",
  description:
    "Explore pure single-origin Ayurvedic leaf and fruit powders: Moringa, Tulsi, Amla, Neem, Brahmi, Giloy, and Triphala. Cold stone micro-milled with zero carriers.",
};

export default function PowdersCategoryPage() {
  return <CategoryListingView categorySlug="powders" />;
}
