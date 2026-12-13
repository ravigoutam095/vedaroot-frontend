import type { Metadata } from "next";
import CategoryListingView from "@/components/CategoryListingView";

export const metadata: Metadata = {
  title: "Skin & Personal Care — Pure Botanical Formulations | VedaRoot",
  description:
    "Inner-fillet aloe vera gel, Kannauj steam-distilled Damask rose water, and clarifying neem botanical cleansers. Zero synthetic fragrances or artificial dyes.",
};

export default function SkincareCategoryPage() {
  return <CategoryListingView categorySlug="skincare" />;
}
