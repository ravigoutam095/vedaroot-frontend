"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowLeft,
  Leaf,
  Sparkles,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import { getProductsByCategory } from "@/data/botanicals";
import { PRODUCT_CATEGORIES, getCategoryBySlug } from "@/data/categories";

interface CategoryListingViewProps {
  categorySlug: string;
}

type PriceFilter = "all" | "under-350" | "350-500" | "above-500";
type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

export default function CategoryListingView({
  categorySlug,
}: CategoryListingViewProps) {
  const category = getCategoryBySlug(categorySlug);
  const allCategoryProducts = useMemo(
    () => getProductsByCategory(category.slug),
    [category.slug]
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...allCategoryProducts];

    // Search filter by product name
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    // Price range filter
    if (priceFilter === "under-350") {
      result = result.filter((p) => p.priceINR < 350);
    } else if (priceFilter === "350-500") {
      result = result.filter((p) => p.priceINR >= 350 && p.priceINR <= 500);
    } else if (priceFilter === "above-500") {
      result = result.filter((p) => p.priceINR > 500);
    }

    // Sorting
    if (sortOption === "price-asc") {
      result.sort((a, b) => a.priceINR - b.priceINR);
    } else if (sortOption === "price-desc") {
      result.sort((a, b) => b.priceINR - a.priceINR);
    } else if (sortOption === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [allCategoryProducts, searchQuery, priceFilter, sortOption]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    priceFilter !== "all" ||
    sortOption !== "featured";

  const handleResetFilters = () => {
    setSearchQuery("");
    setPriceFilter("all");
    setSortOption("featured");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EB] text-[#1C221E] selection:bg-[#214B35] selection:text-[#F7F4EB]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb Navigation */}
        <div className="bg-[#F2EDE0] border-b border-[#DDD6C6] py-2 sm:py-2.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs font-sans text-[#56645B]">
              <Link
                href="/"
                className="hover:text-[#214B35] transition-colors flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#C49A5A]" />
                <span>Home</span>
              </Link>
              <span>/</span>
              <Link
                href="/products"
                className={`transition-colors ${category.slug === ""
                    ? "font-semibold text-[#214B35]"
                    : "hover:text-[#214B35]"
                  }`}
              >
                Products
              </Link>
              {category.slug !== "" && (
                <>
                  <span>/</span>
                  <span className="font-semibold text-[#214B35]">
                    {category.navLabel}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Category Header Hero */}
        <section className="py-6 sm:py-8 bg-gradient-to-b from-[#F2EDE0] to-[#F7F4EB] border-b border-[#DDD6C6]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#214B35]/8 border border-[#214B35]/15 text-[#214B35] text-xs font-sans font-semibold tracking-wider uppercase">
                <Leaf className="w-3.5 h-3.5 text-[#C49A5A]" />
                <span>{category.badge}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#214B35] tracking-tight">
                {category.name}
              </h1>

              <p className="font-serif text-sm sm:text-base text-[#214B35]/80 italic">
                {category.headline}
              </p>

              <p className="text-xs sm:text-sm text-[#56645B] font-sans leading-relaxed pt-0.5">
                {category.description}
              </p>
            </div>

            {/* Quick Category Navigation Pills */}
            <div className="mt-4 sm:mt-5 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {PRODUCT_CATEGORIES.map((cat) => {
                const isSelected =
                  cat.slug === category.slug ||
                  (cat.slug === "" && category.slug === "all");
                return (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-sans font-semibold whitespace-nowrap transition-all ${isSelected
                        ? "bg-[#214B35] text-[#F7F4EB] shadow-xs"
                        : "bg-white/80 text-[#56645B] hover:text-[#214B35] hover:bg-white border border-[#DDD6C6]"
                      }`}
                  >
                    {cat.navLabel}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Filter, Sort, and Search Bar */}
        <section className="py-4 sm:py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#DDD6C6] shadow-2xs space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
                {/* Search by Product Name */}
                <div className="md:col-span-5 relative">
                  <label htmlFor="product-search" className="sr-only">
                    Search by product name
                  </label>
                  <Search className="w-4 h-4 text-[#C49A5A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="product-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${category.navLabel.toLowerCase()}...`}
                    className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#F7F4EB] border border-[#DDD6C6] text-xs sm:text-sm text-[#1C221E] placeholder-[#56645B]/60 focus:outline-none focus:border-[#C49A5A] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#56645B] hover:text-[#214B35]"
                      aria-label="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Price Range Filter */}
                <div className="md:col-span-4 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#C49A5A] shrink-0" />
                  <label htmlFor="price-filter" className="sr-only">
                    Filter by price range
                  </label>
                  <select
                    id="price-filter"
                    value={priceFilter}
                    onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                    className="flex-1 min-w-0 py-2.5 px-3 rounded-xl bg-[#F7F4EB] border border-[#DDD6C6] text-xs sm:text-sm text-[#214B35] font-sans font-medium focus:outline-none focus:border-[#C49A5A] cursor-pointer"
                  >
                    <option value="all">All Prices</option>
                    <option value="under-350">Under ₹350</option>
                    <option value="350-500">₹350 – ₹500</option>
                    <option value="above-500">Above ₹500</option>
                  </select>
                </div>

                {/* Sorting Dropdown */}
                <div className="md:col-span-3 flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-[#C49A5A] shrink-0" />
                  <label htmlFor="sort-select" className="sr-only">
                    Sort products
                  </label>
                  <select
                    id="sort-select"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="flex-1 min-w-0 py-2.5 px-3 rounded-xl bg-[#F7F4EB] border border-[#DDD6C6] text-xs sm:text-sm text-[#214B35] font-sans font-medium focus:outline-none focus:border-[#C49A5A] cursor-pointer"
                  >
                    <option value="featured">Featured Order</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Bar & Result Count */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DDD6C6]/60 text-xs">
                <div className="flex items-center gap-2 text-[#56645B]">
                  <span className="font-semibold text-[#214B35]">
                    {filteredProducts.length}
                  </span>
                  <span>
                    {filteredProducts.length === 1
                      ? "botanical available"
                      : "botanicals available"}
                  </span>
                  {hasActiveFilters && (
                    <span className="text-[11px] text-[#A3793D] italic">
                      (filtered from {allCategoryProducts.length})
                    </span>
                  )}
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold text-[#214B35] hover:text-[#C49A5A] bg-[#214B35]/5 hover:bg-[#214B35]/10 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3 text-[#C49A5A]" />
                    <span>Reset All Filters</span>
                  </button>
                )}
              </div>
            </div>

            {/* Product Grid */}
            <div className="mt-8">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                  {filteredProducts.map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      priority={idx < 4}
                    />
                  ))}
                </div>
              ) : (
                /* Empty State */
                <div className="py-16 px-6 text-center rounded-3xl bg-white border border-[#DDD6C6] max-w-xl mx-auto space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#214B35]/8 text-[#C49A5A] flex items-center justify-center mx-auto">
                    <Leaf className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-bold text-[#214B35]">
                      No Botanicals Found
                    </h3>
                    <p className="text-xs sm:text-sm text-[#56645B] max-w-sm mx-auto font-sans leading-relaxed">
                      No products matched your current search query or price range.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#214B35] text-[#F7F4EB] text-xs font-sans font-semibold uppercase tracking-wider hover:bg-[#153424] transition-all cursor-pointer shadow-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#C49A5A]" />
                    <span>Reset All Filters</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Botanical Quality Standard Strip */}
        <section className="py-10 bg-[#F2EDE0] border-t border-[#DDD6C6] mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#C49A5A] shrink-0" />
              <p className="text-xs text-[#214B35] font-sans font-medium">
                All VedaRoot botanicals are single-origin, low-temp shade-dried &lt;38°C, and 100% free from flow agents and artificial carriers.
              </p>
            </div>
            <Link
              href="/#quality"
              className="text-xs font-sans font-bold tracking-wider uppercase text-[#214B35] hover:text-[#C49A5A] transition-colors whitespace-nowrap"
            >
              Read Quality Protocol &rarr;
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
