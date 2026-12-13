export interface CategoryDefinition {
  id: string;
  slug: string;
  name: string;
  navLabel: string;
  href: string;
  headline: string;
  description: string;
  badge: string;
}

export const PRODUCT_CATEGORIES: CategoryDefinition[] = [
  {
    id: "all",
    slug: "",
    name: "All Botanical Products",
    navLabel: "All Products",
    href: "/products",
    headline: "Complete Single-Origin Botanical Repertoire",
    description:
      "Explore our complete harvest of stone-ground Ayurvedic foliage powders, vegetarian capsules, wildcrafted resins, therapeutic cold-pressed oils, and pure botanical facial waters.",
    badge: "100% Whole Herb Formulations",
  },
  {
    id: "powders",
    slug: "powders",
    name: "Herbal Powders",
    navLabel: "Herbal Powders",
    href: "/products/powders",
    headline: "Single-Origin Shade-Dried Herbal Powders",
    description:
      "Harvested by hand from native Indian biomes during seasonal peak potency. Ambient shade-dried below 38°C and stone micro-milled without artificial carriers, binders, or anti-caking additives.",
    badge: "Stone Micro-Milled Foliage",
  },
  {
    id: "capsules",
    slug: "capsules",
    name: "Botanical Capsules & Resins",
    navLabel: "Capsules",
    href: "/products/capsules",
    headline: "Whole-Herb Powders & Purified Himalayan Resins",
    description:
      "Pure micronized herbs encased in 100% vegetarian plant-cellulose capsules with zero magnesium stearate, alongside high-altitude Surya Tapi purified Himalayan Shilajit resin.",
    badge: "100% Plant-Cellulose Casing",
  },
  {
    id: "skincare",
    slug: "skincare",
    name: "Skin & Personal Care",
    navLabel: "Skin & Personal Care",
    href: "/products/skincare",
    headline: "Pure Botanical Topical & Facial Preparations",
    description:
      "Cold-stabilized inner-fillet aloe vera gel, heritage copper-distilled Kannauj Damask rose water, and purifying neem facial cleansers formulated for mindful daily care.",
    badge: "Zero Artificial Fragrances",
  },
  {
    id: "haircare",
    slug: "haircare",
    name: "Botanical Hair Care",
    navLabel: "Hair Care",
    href: "/products/haircare",
    headline: "Traditional Herbal Hair & Scalp Nourishment",
    description:
      "Decoctions of wild Amla, Bhringraj, and pure cold-pressed oils crafted in accordance with classical Keshya traditions. Free from mineral oils, parabens, and silicones.",
    badge: "Classical Taila Decoctions",
  },
  {
    id: "liquids",
    slug: "liquids",
    name: "Liquid Herbal Products",
    navLabel: "Liquid Herbal Products",
    href: "/products/liquids",
    headline: "Concentrated Botanical Drops & Wild Herbal Juices",
    description:
      "Hydro-extracted sacred Tulsi varieties and wild fruit juices designed for versatile daily droplet infusions, herbal teas, and morning vitality tonics.",
    badge: "Pure Botanical Extraction",
  },
  {
    id: "combos",
    slug: "combos",
    name: "Shilajit & Synergistic Combos",
    navLabel: "Shilajit & Combos",
    href: "/products/combos",
    headline: "Himalayan Shilajit & Harmonized Botanical Duos",
    description:
      "Purified high-altitude mineral resins and curated multi-herb daily ritual pairings designed to harmonize vitality, immunity, and restorative balance.",
    badge: "Harmonized Botanical Sets",
  },
];

export function getCategoryBySlug(slug: string): CategoryDefinition {
  const match = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  return match || PRODUCT_CATEGORIES[0];
}
