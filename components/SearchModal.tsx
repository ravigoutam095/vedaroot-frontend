"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X, Sparkles, ArrowRight, Leaf } from "lucide-react";
import { ALL_PRODUCTS, BotanicalProduct } from "@/data/botanicals";
import { useScrollLock } from "@/hooks/useScrollLock";

function SearchItemThumbnail({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);
  return (
    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white shrink-0 border border-[#C49A5A]/20 p-1 flex items-center justify-center">
      {!error ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="56px"
          className="object-contain p-0.5 group-hover:scale-105 transition-transform duration-300"
          onError={() => setError(true)}
        />
      ) : (
        <Leaf className="w-6 h-6 text-[#C49A5A]/50" />
      )}
    </div>
  );
}

const POPULAR_PRODUCT_IDS = [
  "moringa-powder",
  "tulsi-powder",
  "amla-powder",
  "neem-powder",
  "shilajit-resin",
  "brahmi-capsules",
];

interface CategoryOption {
  id: string;
  label: string;
  value: BotanicalProduct["category"] | null;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: "all", label: "All", value: null },
  { id: "powders", label: "Powders", value: "powders" },
  { id: "capsules", label: "Capsules", value: "capsules" },
  { id: "skincare", label: "Skin Care", value: "skincare" },
  { id: "haircare", label: "Hair Care", value: "haircare" },
  { id: "liquids", label: "Liquids", value: "liquids" },
  { id: "combos", label: "Combos", value: "combos" },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct?: (product: BotanicalProduct) => void;
}

export default function SearchModal({
  isOpen,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    BotanicalProduct["category"] | null
  >(null);

  // Reset search state when modal is closed/reopened
  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setSelectedCategory(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll and pause Lenis smoothly when search modal is open
  useScrollLock(isOpen);

  const isQueryEmpty = query.trim() === "";

  const displayedProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    // When query is empty and no category is selected: show 6 popular products
    if (!q && selectedCategory === null) {
      return ALL_PRODUCTS.filter((p) => POPULAR_PRODUCT_IDS.includes(p.id));
    }

    return ALL_PRODUCTS.filter((p) => {
      if (selectedCategory !== null && p.category !== selectedCategory) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        p.name.toLowerCase().includes(q) ||
        p.botanicalName.toLowerCase().includes(q) ||
        p.sanskritName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.tastingNotes.some((n) => n.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleCategoryClick = (
    categoryValue: BotanicalProduct["category"] | null
  ) => {
    if (selectedCategory === categoryValue || categoryValue === null) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryValue);
    }
  };

  const handleClearQuery = () => {
    setQuery("");
  };

  const handleResetAll = () => {
    setQuery("");
    setSelectedCategory(null);
  };

  const selectedCategoryOption = CATEGORY_OPTIONS.find(
    (c) => c.value === selectedCategory
  );

  const headerLabel = useMemo(() => {
    if (isQueryEmpty) {
      if (selectedCategory === null) {
        return `Popular Botanicals (${displayedProducts.length})`;
      }
      return `${selectedCategoryOption?.label || "Category"} (${displayedProducts.length})`;
    }
    return `${displayedProducts.length} ${
      displayedProducts.length === 1 ? "Result" : "Results"
    }${selectedCategory ? ` in ${selectedCategoryOption?.label}` : ""}`;
  }, [
    isQueryEmpty,
    selectedCategory,
    selectedCategoryOption,
    displayedProducts.length,
  ]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 p-3 sm:p-6 md:p-10 flex justify-center items-start sm:items-center overflow-hidden overscroll-none"
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
    >
      <div
        className="fixed inset-0 bg-[#0D2218]/70 backdrop-blur-sm transition-opacity touch-none"
        onClick={onClose}
        onTouchMove={(e) => e.preventDefault()}
      />

      <div
        data-lenis-prevent
        className="relative w-full max-w-2xl bg-[#F7F4EB] rounded-3xl shadow-2xl border border-[#C49A5A]/40 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[88vh] sm:max-h-[85vh] mt-4 sm:mt-0"
      >
        {/* Search Input Bar */}
        <div className="p-3.5 sm:p-5 border-b border-[#DDD6C6] bg-white flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Search className="w-5 h-5 text-[#C49A5A] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search botanicals by name, Sanskrit term, or origin..."
            className="flex-1 bg-transparent text-[#1C221E] placeholder-[#56645B]/60 text-sm sm:text-base font-sans outline-none"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={handleClearQuery}
              className="p-1 rounded-full text-[#56645B] hover:text-[#214B35] hover:bg-[#214B35]/5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#C49A5A]"
              aria-label="Clear search query"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <div className="h-4 w-[1px] bg-[#DDD6C6] mx-0.5" />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#56645B] hover:text-[#214B35] hover:bg-[#214B35]/5 transition-colors focus:outline-none focus:ring-2 focus:ring-[#C49A5A]"
            aria-label="Close search"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Chips Bar */}
        <div className="px-3.5 sm:px-5 py-2.5 bg-[#FAF7F0] border-b border-[#DDD6C6] shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
            {CATEGORY_OPTIONS.map((cat) => {
              const isSelected =
                cat.value === selectedCategory ||
                (cat.value === null && selectedCategory === null);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.value)}
                  className={`text-xs px-3 py-1 rounded-full border transition-all duration-200 shrink-0 cursor-pointer whitespace-nowrap select-none ${
                    isSelected
                      ? "bg-[#214B35] text-[#F7F4EB] border-[#214B35] font-semibold shadow-xs"
                      : "bg-white/80 hover:bg-white text-[#56645B] hover:text-[#214B35] border-[#DDD6C6] hover:border-[#C49A5A]/50 font-medium"
                  }`}
                  aria-pressed={isSelected}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results / Suggestions panel (independently scrollable) */}
        <div
          data-lenis-prevent
          className="p-3.5 sm:p-5 flex-1 min-h-0 overflow-y-auto space-y-3 overscroll-contain touch-pan-y"
        >
          <div className="flex items-center justify-between px-1">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C49A5A]">
              {headerLabel}
            </p>
            {isQueryEmpty && selectedCategory === null && (
              <span className="text-[10px] text-[#56645B]/80 uppercase tracking-wider font-medium">
                Popular Picks
              </span>
            )}
          </div>

          <div className="grid gap-2.5 sm:gap-3">
            {displayedProducts.map((product) => (
              <div
                key={product.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (onSelectProduct) {
                    onSelectProduct(product);
                  }
                  onClose();
                  router.push(`/products/${product.id}`);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (onSelectProduct) {
                      onSelectProduct(product);
                    }
                    onClose();
                    router.push(`/products/${product.id}`);
                  }
                }}
                className="group p-2.5 sm:p-3.5 rounded-2xl bg-white/70 hover:bg-white border border-[#DDD6C6] hover:border-[#C49A5A]/50 focus:outline-none focus:ring-2 focus:ring-[#C49A5A] transition-all cursor-pointer flex items-center gap-3 sm:gap-4"
              >
                <SearchItemThumbnail src={product.image} alt={product.name} />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-1 sm:gap-2">
                    <span className="font-serif text-sm sm:text-base font-bold text-[#214B35] group-hover:text-[#C49A5A] transition-colors truncate">
                      {product.name}
                    </span>
                    <span className="text-[11px] sm:text-xs italic text-[#56645B] font-serif truncate">
                      ({product.botanicalName})
                    </span>
                  </div>
                  <p className="text-xs text-[#56645B] truncate mt-0.5">
                    {product.tagline}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-[#214B35]/70">
                    <span className="bg-[#214B35]/5 px-2 py-0.5 rounded-full capitalize font-medium">
                      {product.category}
                    </span>
                    <span className="bg-[#214B35]/5 px-2 py-0.5 rounded-full">
                      {product.origin}
                    </span>
                    <span className="bg-[#C49A5A]/10 px-2 py-0.5 rounded-full text-[#A3793D] font-medium">
                      {product.netWeight}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#C49A5A] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0" />
              </div>
            ))}

            {displayedProducts.length === 0 && (
              <div className="text-center py-10 px-4 text-[#56645B]">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#C49A5A]/10 border border-[#C49A5A]/25 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-[#C49A5A]" />
                </div>
                <p className="font-serif text-base font-semibold text-[#214B35]">
                  No botanicals found
                </p>
                <p className="text-xs mt-1 text-[#56645B] max-w-sm mx-auto">
                  {query ? (
                    <>
                      No matches for &ldquo;
                      <span className="text-[#1C221E] font-medium">{query}</span>
                      &rdquo;
                      {selectedCategory
                        ? ` in ${selectedCategoryOption?.label}`
                        : ""}
                      .
                    </>
                  ) : (
                    `No items found in ${selectedCategoryOption?.label}.`
                  )}
                </p>
                <p className="text-xs text-[#56645B]/70 mt-1">
                  Try checking the spelling, selecting another category, or resetting filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#214B35] bg-white border border-[#DDD6C6] hover:border-[#C49A5A] rounded-full hover:bg-[#F2EDE0] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 text-[#C49A5A]" />
                  <span>Reset Filters</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

