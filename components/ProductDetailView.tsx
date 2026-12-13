"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ShoppingBag,
  Sparkles,
  Droplets,
  Leaf,
  Plus,
  Minus,
  CheckCircle2,
} from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import { useBotanicalCart } from "@/context/BotanicalCartContext";
import { BotanicalProduct, ALL_PRODUCTS } from "@/data/botanicals";

interface ProductDetailViewProps {
  product: BotanicalProduct;
}

function DetailContent({ product }: { product: BotanicalProduct }) {
  const { addItem } = useBotanicalCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [imageSrc, setImageSrc] = useState(product.detailImage || product.image);
  const [hasImageError, setHasImageError] = useState(false);

  const handleImageError = () => {
    if (imageSrc === product.detailImage && product.image) {
      setImageSrc(product.image);
    } else {
      setHasImageError(true);
    }
  };

  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id
  );

  const selectedVariant =
    product.variants?.find((v) => v.id === selectedVariantId) ||
    product.variants?.[0];

  const currentPrice = selectedVariant?.priceINR ?? product.priceINR;

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const relatedProducts = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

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
              <Link href="/products" className="hover:text-[#214B35] transition-colors">
                Products
              </Link>
              <span>/</span>
              <Link
                href={`/products/${product.category}`}
                className="hover:text-[#214B35] transition-colors capitalize"
              >
                {product.category}
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#214B35] truncate max-w-[200px] sm:max-w-none">
                {product.name}
              </span>
            </div>
          </div>
        </div>

        {/* Main Product Showcase Section */}
        <section className="py-5 sm:py-7 lg:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

              {/* Left Column: Product Visuals & Packaging */}
              <div className="lg:col-span-5 space-y-3.5">
                <div className="relative aspect-square w-full max-w-[340px] sm:max-w-[420px] mx-auto lg:mx-0 rounded-2xl overflow-hidden bg-white border border-[#DDD6C6] shadow-xs p-3 sm:p-4 flex items-center justify-center">
                  {!hasImageError ? (
                    <Image
                      src={imageSrc}
                      alt={product.name}
                      fill
                      priority
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 420px"
                      className="object-contain p-2"
                      onError={handleImageError}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                      <Leaf className="w-14 h-14 text-[#C49A5A]/40 mb-2" />
                      <span className="font-serif text-base font-semibold text-[#214B35]">
                        {product.name}
                      </span>
                      <span className="text-xs text-[#56645B] mt-1 italic font-serif">
                        {product.botanicalName}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-full bg-[#214B35]/8 border border-[#214B35]/15 text-[#214B35] text-[10px] font-sans uppercase font-bold tracking-wider">
                      {selectedVariant?.name || product.netWeight}
                    </span>
                  </div>
                </div>

                {/* Quality & Integrity Guarantee Card */}
                <div className="p-3 sm:p-3.5 rounded-xl bg-white/70 border border-[#DDD6C6] space-y-1.5 max-w-[340px] sm:max-w-[420px] mx-auto lg:mx-0">
                  <div className="flex items-center gap-1.5 text-xs text-[#214B35] font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-[#C49A5A]" />
                    <span className="uppercase tracking-wider text-[11px]">Single-Harvest Botanical Integrity</span>
                  </div>
                  <p className="text-[11px] text-[#56645B] leading-relaxed font-sans">
                    {product.purityGuarantee}
                  </p>
                  <div className="pt-1.5 flex items-center gap-3 text-[10px] text-[#214B35] font-medium border-t border-[#DDD6C6]/60">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#C49A5A]" />
                      Stone Micro-Milled
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#C49A5A]" />
                      Shade-Dried &lt;38°C
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Complete Product Monograph & Purchasing */}
              <div className="lg:col-span-7 space-y-4">
                {/* Header Taxonomy */}
                <div className="space-y-1 border-b border-[#DDD6C6]/80 pb-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-widest text-[#C49A5A]">
                    <span>{product.sanskritName}</span>
                    <span>&bull;</span>
                    <span className="italic font-serif normal-case text-[#56645B]">
                      {product.botanicalName}
                    </span>
                  </div>

                  <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#214B35]">
                    {product.name}
                  </h1>

                  <p className="font-serif text-sm sm:text-base text-[#56645B] italic pt-0.5">
                    {product.tagline}
                  </p>
                </div>

                {/* Pricing & Add to Cart Controls */}
                <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#C49A5A]/30 shadow-xs space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#214B35]">
                        ₹{currentPrice}
                      </span>
                      <span className="text-xs text-[#56645B] font-sans">
                        / {selectedVariant?.name || product.netWeight}
                      </span>
                    </div>

                    {product.isConfigurableMockPrice && (
                      <span
                        className="text-[9px] font-sans font-semibold text-[#A3793D] uppercase tracking-wider bg-[#C49A5A]/12 px-2 py-0.5 rounded border border-[#C49A5A]/25"
                        title="Configurable mock catalog data for prototype demonstration"
                      >
                        Configurable Mock Pricing
                      </span>
                    )}
                  </div>

                  {/* Pack Size Variants Picker */}
                  {product.variants && product.variants.length > 0 && (
                    <div className="space-y-1.5 pt-1 border-t border-[#DDD6C6]/60">
                      <label className="text-[11px] font-sans uppercase tracking-wider text-[#56645B] font-semibold block">
                        Select Pack Size / Variant:
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {product.variants.map((v) => {
                          const isSelected = selectedVariant?.id === v.id;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => setSelectedVariantId(v.id)}
                              className={`px-3 py-1 rounded-lg text-xs font-sans font-semibold tracking-wide border transition-all cursor-pointer ${isSelected
                                  ? "bg-[#214B35] text-[#F7F4EB] border-[#214B35] shadow-xs"
                                  : "bg-[#F7F4EB] text-[#214B35] border-[#DDD6C6] hover:border-[#C49A5A]"
                                }`}
                            >
                              <span>{v.name}</span>
                              <span className="ml-1 opacity-80 font-normal">
                                (₹{v.priceINR})
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {product.isConfigurableMockPrice && (
                    <p className="text-[10px] text-[#56645B]/80 font-sans leading-relaxed">
                      * Indicative mock catalog estimate. Product prices are configurable mock data for the frontend prototype and do not reflect verified live retail store pricing.
                    </p>
                  )}

                  {/* Quantity and Add to Cart Buttons */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                    {/* Quantity Picker */}
                    <div className="inline-flex items-center justify-between border border-[#DDD6C6] rounded-lg bg-[#F7F4EB] px-2 py-1 sm:w-32">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="p-1 rounded hover:bg-white text-[#56645B] hover:text-[#214B35] transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-semibold text-xs sm:text-sm text-[#214B35] px-2 font-sans">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                        className="p-1 rounded hover:bg-white text-[#56645B] hover:text-[#214B35] transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Add to Box CTA */}
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 sm:px-5 rounded-lg text-[11px] sm:text-xs font-sans font-bold uppercase tracking-wider sm:tracking-widest transition-all cursor-pointer shadow-sm text-center ${isAdded
                          ? "bg-[#2D6548] text-[#F7F4EB]"
                          : "bg-[#214B35] text-[#F7F4EB] hover:bg-[#153424] hover:shadow-md"
                        }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#C49A5A]" />
                          <span>Added to Botanical Box</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5 text-[#C49A5A]" />
                          <span>Add to Botanical Box &bull; ₹{currentPrice * quantity}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Botanical Origin & Harvest Specifications */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-white border border-[#DDD6C6] space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-[#56645B] block font-semibold">
                      Origin Terroir
                    </span>
                    <span className="font-medium text-[#214B35] text-xs block truncate">
                      {product.origin}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white border border-[#DDD6C6] space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-[#56645B] block font-semibold">
                      Harvest Period
                    </span>
                    <span className="font-medium text-[#214B35] text-xs block">
                      {product.harvestSeason}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white border border-[#DDD6C6] space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-[#56645B] block font-semibold">
                      Plant Anatomy
                    </span>
                    <span className="font-medium text-[#214B35] text-xs block truncate">
                      {product.plantPart}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white border border-[#DDD6C6] space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-[#56645B] block font-semibold">
                      Batch Identifier
                    </span>
                    <span className="font-medium text-[#214B35] text-xs block">
                      {product.batchNo}
                    </span>
                  </div>
                </div>

                {/* Botanical Heritage Narrative */}
                <div className="space-y-1.5 pt-1">
                  <h2 className="font-serif text-sm sm:text-base font-semibold uppercase tracking-wider text-[#214B35] flex items-center gap-1.5">
                    <Leaf className="w-3.5 h-3.5 text-[#C49A5A]" />
                    <span>Botanical Heritage &amp; Traditional Monograph</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#56645B] leading-relaxed font-sans">
                    {product.botanicalProfile}
                  </p>
                </div>

                {/* Tasting & Sensory Profile */}
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#214B35]">
                    Sensory Notes &amp; Physical Appearance
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {product.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#214B35]/8 text-[#214B35] border border-[#214B35]/15"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#56645B] italic pt-0.5">
                    Sensory Nuance: {product.sensoryNotes} &bull; Appearance: {product.appearance}
                  </p>
                </div>

                {/* Traditional Daily Preparation Ritual */}
                <div className="p-3 rounded-xl bg-[#214B35]/5 border border-[#214B35]/20 flex items-start gap-2.5">
                  <Droplets className="w-4 h-4 text-[#C49A5A] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#214B35] font-bold block">
                      Traditional Daily Preparation
                    </span>
                    <p className="text-xs text-[#56645B] mt-0.5 leading-relaxed font-sans">
                      {product.traditionalPreparation}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Related Botanicals Grid */}
        <section className="py-8 sm:py-10 bg-[#F2EDE0] border-t border-[#DDD6C6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 gap-3">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#C49A5A] font-semibold font-sans">
                  Curated Repertory
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#214B35] font-normal">
                  Explore Complementary Botanicals
                </h3>
              </div>
              <Link
                href="/#botanicals"
                className="inline-flex items-center gap-1.5 text-xs font-sans font-bold tracking-wider uppercase text-[#214B35] hover:text-[#C49A5A] transition-colors"
              >
                <span>View Full Catalog</span>
                <span>&rarr;</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  return <DetailContent product={product} />;
}
