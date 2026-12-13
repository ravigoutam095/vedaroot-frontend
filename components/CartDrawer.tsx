"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { X, Trash2, Plus, Minus, Sparkles, ArrowRight, Leaf } from "lucide-react";
import { useBotanicalCart } from "@/context/BotanicalCartContext";
import { useScrollLock } from "@/hooks/useScrollLock";

function CartItemThumbnail({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);
  return (
    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-white shrink-0 border border-[#C49A5A]/20 p-1 flex items-center justify-center">
      {!error ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain p-0.5"
          onError={() => setError(true)}
        />
      ) : (
        <Leaf className="w-6 h-6 text-[#C49A5A]/50" />
      )}
    </div>
  );
}

export default function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
    totalGrams,
    subtotalINR,
  } = useBotanicalCart();

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus close button on open for keyboard accessibility
  useEffect(() => {
    if (isCartOpen) {
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isCartOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  // Lock body scroll and pause Lenis smoothly when open
  useScrollLock(isCartOpen);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      data-lenis-prevent
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0D2218]/60 backdrop-blur-sm transition-opacity touch-none"
        onClick={() => setIsCartOpen(false)}
        onTouchMove={(e) => e.preventDefault()}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10 h-full pointer-events-none">
        <div
          ref={drawerRef}
          data-lenis-prevent
          className="w-screen max-w-md bg-[#F7F4EB] text-[#1C221E] shadow-2xl flex flex-col h-full border-l border-[#C49A5A]/30 pointer-events-auto"
        >
          {/* Header */}
          <div className="p-4 sm:p-6 bg-[#214B35] text-[#F7F4EB] flex items-center justify-between border-b border-[#C49A5A]/30 shrink-0">
            <div className="flex items-center gap-2.5">
              <Leaf className="w-5 h-5 text-[#C49A5A]" />
              <div>
                <h2 id="cart-drawer-title" className="font-serif text-lg font-medium tracking-wide">
                  Your Botanical Reserve
                </h2>
                <p className="text-xs text-[#F7F4EB]/70 font-sans">
                  {items.length} {items.length === 1 ? "botanical selection" : "botanical selections"} • {totalGrams}g total
                </p>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 text-[#F7F4EB]/80 hover:text-[#F7F4EB] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C49A5A]"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div
            data-lenis-prevent
            className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-3.5 sm:space-y-4 overscroll-contain touch-pan-y"
          >
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#56645B]">
                <Leaf className="w-12 h-12 text-[#C49A5A]/40 mb-3" />
                <p className="font-serif text-lg text-[#214B35]">Your Botanical Box is Empty</p>
                <p className="text-xs mt-1 max-w-xs text-[#56645B]">
                  Explore our single-origin powders and botanical formulas to begin curating your daily wellness ritual.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#214B35] text-[#F7F4EB] text-xs font-semibold tracking-wider uppercase hover:bg-[#153424] transition-colors"
                >
                  Explore Botanicals
                </button>
              </div>
            ) : (
              items.map((item) => {
                const { product, quantity, selectedVariant } = item;
                const unitPrice = selectedVariant?.priceINR ?? product.priceINR ?? 399;
                const itemTotal = unitPrice * quantity;

                return (
                  <div
                    key={item.id}
                    className="p-3 sm:p-4 rounded-2xl bg-white border border-[#DDD6C6] flex gap-3 sm:gap-4 items-center shadow-xs"
                  >
                    <CartItemThumbnail src={product.image} alt={product.name} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <p className="text-[10px] font-sans tracking-wider uppercase text-[#C49A5A] font-semibold">
                            {product.botanicalName}
                          </p>
                          <h3 className="font-serif text-sm font-semibold text-[#214B35] truncate">
                            {product.name}
                          </h3>
                        </div>
                        <span className="font-serif text-xs font-bold text-[#214B35] shrink-0">
                          ₹{itemTotal}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#56645B] mt-0.5">
                        {selectedVariant?.name ? `Pack: ${selectedVariant.name}` : product.netWeight} • ₹{unitPrice} each
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-[#DDD6C6] rounded-full bg-[#F7F4EB]">
                          <button
                            onClick={() => updateQuantity(item.id, quantity - 1)}
                            className="p-1 hover:text-[#214B35] text-[#56645B] transition-colors cursor-pointer"
                            aria-label={`Decrease ${product.name} quantity`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-[#214B35]">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, Math.min(99, quantity + 1))}
                            className="p-1 hover:text-[#214B35] text-[#56645B] transition-colors cursor-pointer"
                            aria-label={`Increase ${product.name} quantity`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-xs text-[#56645B] hover:text-red-700 p-1 transition-colors cursor-pointer"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-4 sm:p-6 bg-[#F2EDE0] border-t border-[#DDD6C6] space-y-3.5 sm:space-y-4 shrink-0">
              <div className="space-y-1.5 text-xs text-[#56645B]">
                <div className="flex justify-between">
                  <span>Selected Botanicals</span>
                  <span className="font-medium text-[#214B35]">{items.length} Varieties</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Net Plant Powder</span>
                  <span className="font-medium text-[#214B35]">{totalGrams}g</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-[#DDD6C6]/60">
                  <div>
                    <span className="font-semibold text-[#214B35]">Subtotal (Mock)</span>
                    <span className="block text-[9px] text-[#A3793D]">Configurable mock pricing</span>
                  </div>
                  <span className="font-serif text-base font-bold text-[#214B35]">
                    ₹{subtotalINR}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#214B35]/5 border border-[#214B35]/15 text-[11px] text-[#214B35] leading-relaxed flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#C49A5A] shrink-0 mt-0.5" />
                <span>
                  Single-harvest allocations are prepared in limited batches. Seasonal availability is updated directly as harvests cure.
                </span>
              </div>

              <button
                onClick={() => {
                  alert(
                    "Thank you for exploring VedaRoot botanicals. This is an editorial frontend demonstration with local mock data."
                  );
                  setIsCartOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#214B35] text-[#F7F4EB] text-xs font-semibold tracking-widest uppercase hover:bg-[#153424] transition-all shadow-md group"
              >
                <span>Curate Botanical Reserve</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
