"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Leaf, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FEATURED_PRODUCTS, ALL_PRODUCTS, BotanicalProduct } from "@/data/botanicals";
import ProductCard from "./ProductCard";

interface FeaturedProductsProps {
  onOpenModal?: (product: BotanicalProduct) => void;
}

const CATEGORIES = [
  { id: "featured", label: "The Four Revered" },
  { id: "powders", label: "Herbal Powders" },
  { id: "capsules", label: "Capsules & Resins" },
  { id: "care", label: "Botanical Care" },
  { id: "all", label: "All Botanicals" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

export default function FeaturedProducts({ }: FeaturedProductsProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("featured");

  const filteredProducts = React.useMemo(() => {
    switch (activeCategory) {
      case "featured":
        return FEATURED_PRODUCTS;
      case "powders":
        return ALL_PRODUCTS.filter((p) => p.category === "powders");
      case "capsules":
        return ALL_PRODUCTS.filter((p) => p.category === "capsules");
      case "care":
        return ALL_PRODUCTS.filter(
          (p) => p.category === "skincare" || p.category === "haircare" || p.category === "liquids"
        );
      case "all":
      default:
        return ALL_PRODUCTS;
    }
  }, [activeCategory]);

  return (
    <section
      id="botanicals"
      className="py-16 lg:py-24 bg-[#F7F4EB] border-t border-[#DDD6C6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#214B35]/8 border border-[#214B35]/15 text-[#214B35] text-xs font-sans font-semibold tracking-wider uppercase">
            <Leaf className="w-3.5 h-3.5 text-[#C49A5A]" />
            <span>Foundational Herbal Repertoire</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#214B35] font-normal tracking-tight">
            The Revered Botanicals
          </h2>

          <p className="font-serif text-base sm:text-lg text-[#214B35]/80 italic">
            Single-origin shade-dried foliage and wild sun-ripened fruit powders.
          </p>

          <p className="text-xs sm:text-sm text-[#56645B] font-sans leading-relaxed max-w-2xl mx-auto">
            Each botanical is harvested from its native Indian biome during peak seasonal potency. Stone-ground in cold chambers without artificial carriers, preserving nature&apos;s complete phytochemical spectrum.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex items-center sm:justify-center justify-start mb-10 overflow-x-auto pb-2 px-1 scrollbar-none max-w-full">
          <div className="inline-flex p-1.5 rounded-full bg-white/80 border border-[#DDD6C6] shadow-2xs gap-1 sm:gap-1.5 shrink-0">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-sans font-semibold tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${isActive
                      ? "bg-[#214B35] text-[#F7F4EB] shadow-xs"
                      : "text-[#56645B] hover:text-[#214B35] hover:bg-[#214B35]/5"
                    }`}
                  aria-pressed={isActive}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid with Balanced Responsive Breakpoints */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={idx < 4}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View Full Catalog Link */}
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex max-w-full items-center justify-center text-center gap-2 px-4 sm:px-6 py-3 rounded-full bg-white border border-[#DDD6C6] hover:border-[#C49A5A] text-[#214B35] hover:text-[#C49A5A] text-xs font-sans font-bold tracking-wider uppercase transition-all shadow-2xs group"
          >
            <span className="truncate">Explore All {ALL_PRODUCTS.length} Botanicals in Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C49A5A] group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>
        </div>

        {/* Botanical Purity Callout Bar with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 rounded-3xl bg-[#214B35] text-[#F7F4EB] p-5 sm:p-8 lg:p-10 border border-[#C49A5A]/30 shadow-xl relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-[#C49A5A]/15 to-transparent pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C49A5A] font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Single-Ingredient Botanical Integrity</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium">
                Pure Plant Matter. No Extraction Solvents. No Silicon Dioxide.
              </h3>
              <p className="text-sm text-[#F7F4EB]/80 leading-relaxed font-sans max-w-2xl">
                Every jar of VedaRoot contains strictly 100% whole shade-dried botanical powder. We never add flow agents, synthetic stabilizers, or anti-caking compounds. What you taste is pure earth and leaf.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="#quality"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C49A5A] text-[#153424] text-xs font-sans font-bold tracking-widest uppercase hover:bg-[#D9B377] transition-all shadow-md group"
              >
                <span>Read Quality Protocol</span>
                <Leaf className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
