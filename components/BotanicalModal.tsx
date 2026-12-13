"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, Sparkles, MapPin, Calendar, Layers, Check, ShoppingBag, Leaf } from "lucide-react";
import { BotanicalProduct } from "@/data/botanicals";
import { useBotanicalCart } from "@/context/BotanicalCartContext";
import { useScrollLock } from "@/hooks/useScrollLock";

interface BotanicalModalProps {
  product: BotanicalProduct | null;
  onClose: () => void;
}

export default function BotanicalModal({
  product,
  onClose,
}: BotanicalModalProps) {
  const { addItem } = useBotanicalCart();
  const [imgError, setImgError] = useState(false);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  // Focus close button on open for keyboard accessibility
  useEffect(() => {
    if (product) {
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && product) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  // Lock body scroll and pause Lenis smoothly when open
  useScrollLock(Boolean(product));

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto p-3 sm:p-6 md:p-10 flex items-center justify-center overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="botanical-modal-title"
      data-lenis-prevent
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0D2218]/75 backdrop-blur-md transition-opacity touch-none"
        onClick={onClose}
        onTouchMove={(e) => e.preventDefault()}
      />

      {/* Modal Dialog */}
      <div
        data-lenis-prevent
        className="relative w-full max-w-4xl bg-[#F7F4EB] rounded-3xl shadow-2xl border border-[#C49A5A]/40 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200"
      >

        {/* Close Button */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#214B35] shadow-xs border border-[#DDD6C6] transition-all focus:outline-none focus:ring-2 focus:ring-[#C49A5A]"
          aria-label="Close botanical details"
        >
          <X className="w-5 h-5" />
        </button>

        <div
          data-lenis-prevent
          className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto overscroll-contain touch-pan-y"
        >

          {/* Image & Key Badges Column */}
          <div className="md:col-span-5 relative min-h-[260px] sm:min-h-[320px] md:min-h-full bg-[#F2EDE0] p-4 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#DDD6C6]">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white shadow-inner border border-[#C49A5A]/20 p-4 flex items-center justify-center">
              {!imgError ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center">
                  <Leaf className="w-12 h-12 text-[#C49A5A]/40 mb-2" />
                  <span className="font-serif text-sm font-semibold text-[#214B35]">
                    {product.name}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-2 bg-white/70 p-4 rounded-xl border border-[#DDD6C6]">
              <div className="flex items-center gap-2 text-xs text-[#214B35] font-semibold">
                <Sparkles className="w-4 h-4 text-[#C49A5A]" />
                <span>Purity Standard</span>
              </div>
              <p className="text-xs text-[#56645B] leading-relaxed">
                {product.purityGuarantee}
              </p>
            </div>
          </div>

          {/* Details Column */}
          <div className="md:col-span-7 p-4 sm:p-8 space-y-5 sm:space-y-6">

            {/* Header info */}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C49A5A]">
                <span>{product.sanskritName}</span>
                <span>&bull;</span>
                <span className="italic normal-case font-serif text-[#56645B]">{product.botanicalName}</span>
              </div>
              <h2 id="botanical-modal-title" className="font-serif text-3xl font-bold text-[#214B35] mt-1">
                {product.name}
              </h2>
              <p className="text-sm text-[#56645B] mt-1 font-serif italic">
                {product.tagline}
              </p>
            </div>

            {/* Botanical Specification Chips */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white border border-[#DDD6C6] flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#214B35] shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#56645B] block font-semibold">
                    Terroir
                  </span>
                  <span className="font-medium text-[#214B35]">{product.origin}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#DDD6C6] flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#214B35] shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#56645B] block font-semibold">
                    Harvest
                  </span>
                  <span className="font-medium text-[#214B35]">{product.harvestSeason}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#DDD6C6] flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#214B35] shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#56645B] block font-semibold">
                    Plant Part
                  </span>
                  <span className="font-medium text-[#214B35]">{product.plantPart}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#DDD6C6] flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#C49A5A] shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#56645B] block font-semibold">
                    Net Weight
                  </span>
                  <span className="font-medium text-[#214B35]">{product.netWeight}</span>
                </div>
              </div>
            </div>

            {/* Botanical Profile Narrative */}
            <div className="space-y-2">
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#214B35]">
                Botanical Heritage &amp; Traditional Context
              </h3>
              <p className="text-sm text-[#56645B] leading-relaxed">
                {product.botanicalProfile}
              </p>
            </div>

            {/* Tasting & Sensory Profile */}
            <div className="space-y-2">
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#214B35]">
                Sensory Character &amp; Notes
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-[#214B35]/8 text-[#214B35] border border-[#214B35]/15"
                  >
                    {note}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#56645B] italic pt-1">
                Appearance: {product.appearance}
              </p>
            </div>

            {/* Traditional Preparation Ritual */}
            <div className="p-4 rounded-2xl bg-[#214B35]/5 border border-[#214B35]/20 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#214B35]">
                <Check className="w-4 h-4 text-[#C49A5A]" />
                <span>Traditional Daily Preparation</span>
              </div>
              <p className="text-xs text-[#56645B] leading-relaxed">
                {product.traditionalPreparation}
              </p>
            </div>

            {/* Add to Box CTA */}
            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => {
                  addItem(product);
                  onClose();
                }}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 sm:py-4 px-4 sm:px-6 rounded-full bg-[#214B35] text-[#F7F4EB] text-xs font-semibold tracking-wider sm:tracking-widest uppercase hover:bg-[#153424] hover:shadow-lg transition-all text-center"
              >
                <ShoppingBag className="w-4 h-4 text-[#C49A5A] shrink-0" />
                <span>Add {product.name} to Botanical Box</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
