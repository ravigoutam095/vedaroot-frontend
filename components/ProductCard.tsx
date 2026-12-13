"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { BotanicalProduct, ProductVariant } from "@/data/botanicals";
import { useBotanicalCart } from "@/context/BotanicalCartContext";

interface ProductCardProps {
  product: BotanicalProduct;
  priority?: boolean;
}

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  const { addItem } = useBotanicalCart();
  const [isJustAdded, setIsJustAdded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id
  );

  const selectedVariant: ProductVariant | undefined =
    product.variants?.find((v) => v.id === selectedVariantId) ||
    product.variants?.[0];

  const currentPrice = selectedVariant?.priceINR ?? product.priceINR;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, selectedVariant);
    setIsJustAdded(true);
    setTimeout(() => {
      setIsJustAdded(false);
    }, 1800);
  };

  return (
    <motion.article
      whileHover={{ y: -5, transition: { duration: 0.25, ease: "easeOut" } }}
      className="group relative flex flex-col justify-between rounded-2xl bg-white border border-[#DDD6C6] p-3 sm:p-3.5 shadow-xs hover:shadow-xl hover:border-[#C49A5A]/60 transition-all duration-300"
    >
      {/* 1. Product Image at Top */}
      <Link
        href={`/products/${product.id}`}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#FAF7F0] border border-[#DDD6C6]/50 p-2 sm:p-3 flex items-center justify-center transition-colors group-hover:bg-[#F5EFE3]/50"
      >
        {!imageError ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-3 text-center">
            <Leaf className="w-8 h-8 text-[#C49A5A]/50 mb-1" />
            <span className="font-serif text-[11px] font-semibold text-[#214B35] line-clamp-1">
              {product.name}
            </span>
          </div>
        )}
        {/* Screen reader title for accessibility & SEO without adding visible card height */}
        <span className="sr-only">{product.name}</span>
      </Link>

      {/* 2. Directly Below Image: ONLY Price & Compact Action Buttons */}
      <div className="pt-3 flex flex-col justify-between gap-2.5">
        {/* Price Row in INR (₹) + Variant Selector if Available */}
        <div className="flex items-center justify-between gap-1.5 min-h-[26px]">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-lg sm:text-xl font-bold text-[#214B35] tracking-tight">
              ₹{currentPrice}
            </span>
            {product.isConfigurableMockPrice && !product.variants && (
              <span
                className="text-[9px] font-sans font-semibold text-[#A3793D] uppercase tracking-wider bg-[#C49A5A]/12 px-1.5 py-0.5 rounded border border-[#C49A5A]/20"
                title="Configurable mock catalog pricing"
              >
                Mock
              </span>
            )}
          </div>

          {/* Pack-size variant selector (if available) - compact, no height added */}
          {product.variants && product.variants.length > 0 ? (
            <div className="flex items-center">
              <label htmlFor={`variant-${product.id}`} className="sr-only">
                Select pack size
              </label>
              <select
                id={`variant-${product.id}`}
                value={selectedVariantId}
                onChange={(e) => setSelectedVariantId(e.target.value)}
                className="text-[10px] font-sans font-bold py-1 px-1.5 rounded-md border border-[#DDD6C6] bg-[#F7F4EB] text-[#214B35] hover:border-[#C49A5A] focus:outline-none focus:ring-1 focus:ring-[#C49A5A] cursor-pointer"
              >
                {product.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <span className="text-[10px] text-[#56645B]/80 font-sans font-medium">
              {product.netWeight}
            </span>
          )}
        </div>

        {/* Action Buttons Row */}
        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.id}`}
            className="w-full flex items-center justify-center py-2 px-2 rounded-lg border border-[#214B35]/35 text-[#214B35] text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider hover:bg-[#214B35]/8 hover:border-[#214B35] transition-all text-center leading-none"
          >
            VIEW DETAILS
          </Link>

          <button
            type="button"
            onClick={handleAdd}
            className={`w-full flex items-center justify-center gap-1 py-2 px-2 rounded-lg text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider transition-all cursor-pointer leading-none ${isJustAdded
                ? "bg-[#2D6548] text-[#F7F4EB] shadow-xs"
                : "bg-[#214B35] text-[#F7F4EB] hover:bg-[#153424] hover:shadow-xs active:scale-[0.98]"
              }`}
            aria-label={`Add ${product.name} to cart`}
          >
            {isJustAdded ? (
              <>
                <Check className="w-3 h-3 text-[#C49A5A] stroke-[2.5]" />
                <span>ADDED</span>
              </>
            ) : (
              <span>ADD TO CART</span>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
